import { test } from 'node:test';
import assert from 'node:assert/strict';
import { estadoInicial, aplicar, ErrorJuego, FORMATO, segundosRestantes, buscarPersonas, resumenVoto } from '../js/logica/estado.js';
import { ASISTENTES_EJEMPLO } from '../js/contenido/asistentes-ejemplo.js';
import { PREGUNTAS, RECURSOS } from '../js/contenido/encuesta.js';
import { LIEBERT } from '../js/contenido/cartas.js';
import { ctx } from './helpers.js';

const lanza = (fn, codigo) => assert.throws(fn, (err) => err instanceof ErrorJuego && err.codigo === codigo);
function sesion(fase) {
  const c = ctx(); let e = estadoInicial(ASISTENTES_EJEMPLO);
  const run = (n, a, cc = c) => (e = aplicar(e, n, a, cc));
  if (fase) run('cambiarFase', { fase });
  return { run, get e() { return e; } };
}
const nuevo = { id: 'n-abc123', nombre: 'Rosa Elena Quintero', institucion: 'Universidad de Prueba', pais: 'México', ciudad: 'Puebla', correo: 'rosa.quintero@prueba.mx' };

test('formato 4', () => assert.equal(FORMATO, 4));

test('Liebert: cada carta abre su propia revista y no muestra métricas', () => {
  for (const l of LIEBERT) {
    assert.match(l.url, /^https:\/\/journals\.sagepub\.com\/loi\/[A-Z]{3}$/, l.codigo);
    assert.deepEqual(Object.keys(l).sort(), ['area', 'codigo', 'descripcion', 'titulo', 'url']);
  }
  assert.equal(new Set(LIEBERT.map(l => l.url)).size, 30);
  assert.ok(!LIEBERT.some(l => /Health Equity/.test(l.titulo)));
  assert.equal(LIEBERT.filter(l => /Tissue Engineering/.test(l.titulo)).length, 1);
});

test('buscarPersonas: desde 3 letras, sin tildes, máximo 5, por palabras', () => {
  const e = estadoInicial(ASISTENTES_EJEMPLO);
  assert.deepEqual(buscarPersonas(e, 'an'), []);
  assert.deepEqual(buscarPersonas(e, 'luc').map(a => a.nombre), ['Lucía Fernández']);
  assert.deepEqual(buscarPersonas(e, 'LUCIA fern').map(a => a.nombre), ['Lucía Fernández']);
  assert.ok(buscarPersonas(e, 'ana').every(a => /ana/i.test(a.nombre.normalize('NFD').replace(/[̀-ͯ]/g, ''))));
  assert.ok(buscarPersonas(e, 'uni').length <= 5);
  assert.deepEqual(buscarPersonas(e, 'xyzq'), []);
});

test('registrar: crea a la persona ya ingresada y marcada como registro en el evento', () => {
  const s = sesion();
  s.run('registrar', nuevo);
  const a = s.e.asistentes['n-abc123'];
  assert.equal(a.nombre, 'Rosa Elena Quintero');
  assert.equal(a.registro, 'evento');
  assert.ok(a.ingreso);
  assert.equal(a.reinicios, 0);
  assert.equal(a.equipo, null);
});

test('registrar: valida campos', () => {
  const s = sesion();
  lanza(() => s.run('registrar', { ...nuevo, nombre: ' Ro ' }), 'nombre');
  lanza(() => s.run('registrar', { ...nuevo, institucion: '' }), 'institucion');
  lanza(() => s.run('registrar', { ...nuevo, pais: ' ' }), 'pais');
  lanza(() => s.run('registrar', { ...nuevo, ciudad: ' ' }), 'ciudad');
  lanza(() => s.run('registrar', { ...nuevo, correo: 'rosa@' }), 'correo');
  lanza(() => s.run('registrar', { ...nuevo, id: 'p01' }), 'id');
});

test('registrar: evita duplicados por correo o por nombre', () => {
  const s = sesion();
  const correo = ASISTENTES_EJEMPLO[0].correo.toUpperCase();
  lanza(() => s.run('registrar', { ...nuevo, correo }), 'duplicado');
  lanza(() => s.run('registrar', { ...nuevo, nombre: 'lucia  fernandez' }), 'duplicado');
});

function conEquipos() {
  const s = sesion('ronda1');
  s.run('unirseReto', { asistente: 'p01', reto: 'R01' });
  s.run('unirseReto', { asistente: 'p02', reto: 'R03' });
  s.run('unirseReto', { asistente: 'p03', reto: 'R05' });
  s.run('cambiarFase', { fase: 'cuentanos' });
  return s;
}

test('votar: solo con la votación abierta', () => {
  const s = conEquipos();
  assert.equal(s.e.votacion, 'cerrada');
  lanza(() => s.run('votar', { asistente: 'p01', equipo: 'R03' }), 'votacion-cerrada');
  s.run('cambiarVotacion', { estado: 'abierta' });
  s.run('votar', { asistente: 'p01', equipo: 'R03' });
  assert.equal(s.e.votos.p01, 'R03');
  s.run('cambiarVotacion', { estado: 'resultado' });
  lanza(() => s.run('votar', { asistente: 'p02', equipo: 'R01' }), 'votacion-cerrada');
});

test('votar: no al propio equipo, sí cambiar el voto, solo equipos activos', () => {
  const s = conEquipos();
  s.run('cambiarVotacion', { estado: 'abierta' });
  lanza(() => s.run('votar', { asistente: 'p01', equipo: 'R01' }), 'propio');
  lanza(() => s.run('votar', { asistente: 'p01', equipo: 'R09' }), 'equipo-no-existe');
  s.run('votar', { asistente: 'p01', equipo: 'R03' });
  s.run('votar', { asistente: 'p01', equipo: 'R05' });
  assert.equal(s.e.votos.p01, 'R05');
  s.run('votar', { asistente: 'p04', equipo: 'R05' }); // sin equipo también vota
  lanza(() => s.run('cambiarVotacion', { estado: 'otra' }), 'votacion');
});

test('resumenVoto: ranking con empates en orden de reto', () => {
  const s = conEquipos();
  s.run('cambiarVotacion', { estado: 'abierta' });
  s.run('votar', { asistente: 'p01', equipo: 'R05' });
  s.run('votar', { asistente: 'p02', equipo: 'R05' });
  s.run('votar', { asistente: 'p03', equipo: 'R01' });
  const r = resumenVoto(s.e);
  assert.deepEqual(r.map(x => [x.equipo, x.votos]), [['R05', 2], ['R01', 1], ['R03', 0]]);
});

test('temporizador: iniciar, pausar, reanudar, sumar y detener', () => {
  const s = sesion();
  const en = (iso) => ({ ...ctx(), ahora: () => iso });
  s.run('temporizador', { accion: 'iniciar', segundos: 300 }, en('2026-12-01T23:00:00.000Z'));
  assert.equal(segundosRestantes(s.e.temporizador, Date.parse('2026-12-01T23:01:00Z')), 240);
  s.run('temporizador', { accion: 'pausar' }, en('2026-12-01T23:02:00.000Z'));
  assert.equal(s.e.temporizador.restante, 180);
  assert.equal(segundosRestantes(s.e.temporizador, Date.parse('2026-12-01T23:10:00Z')), 180);
  s.run('temporizador', { accion: 'sumar', segundos: 60 }, en('2026-12-01T23:03:00.000Z'));
  assert.equal(s.e.temporizador.restante, 240);
  s.run('temporizador', { accion: 'reanudar' }, en('2026-12-01T23:05:00.000Z'));
  assert.equal(segundosRestantes(s.e.temporizador, Date.parse('2026-12-01T23:05:30Z')), 210);
  assert.equal(segundosRestantes(s.e.temporizador, Date.parse('2026-12-01T23:20:00Z')), 0);
  s.run('temporizador', { accion: 'detener' });
  assert.equal(s.e.temporizador, null);
  assert.equal(segundosRestantes(null, Date.now()), null);
  lanza(() => s.run('temporizador', { accion: 'iniciar', segundos: 5 }), 'temporizador');
});

test('encuesta: palabra al salir y recursos de interés', () => {
  assert.equal(PREGUNTAS.find(p => p.id === 'p6').tipo, 'multiple');
  assert.ok(RECURSOS.length >= 8 && RECURSOS.some(r => r.id === 'liebert'));
  assert.ok(!PREGUNTAS.some(p => /cómo describirías a Sage hoy/.test(p.texto)));
  const s = sesion('cierre');
  s.run('guardarEncuesta', { asistente: 'p01', respuestas: { p1: 'Aliado', p6: ['liebert', 'methods', 'inventado'] } });
  assert.deepEqual(s.e.encuesta.p01.p6, ['liebert', 'methods']);
});
