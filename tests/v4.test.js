import { test } from 'node:test';
import assert from 'node:assert/strict';
import { estadoInicial, aplicar, ErrorJuego, FASES } from '../js/logica/estado.js';
import { ASISTENTES_EJEMPLO } from '../js/contenido/asistentes-ejemplo.js';
import { CATALOGO, MAX_FRASES, TEMAS } from '../js/contenido/experiencia.js';
import { RECURSOS } from '../js/contenido/encuesta.js';
import { resumenRecursos, rankingDeseo, resumenNps, promediosDims, frasesAbiertas, temaDe, avanceExperiencia, conteoOpciones, faltanRecursos } from '../js/logica/experiencia.js';
import { CANALES } from '../js/contenido/experiencia.js';
import { ctx } from './helpers.js';

const lanza = (fn, codigo) => assert.throws(fn, (err) => err instanceof ErrorJuego && err.codigo === codigo);
function sesion(fase = 'experiencia') {
  const c = ctx(); let e = estadoInicial(ASISTENTES_EJEMPLO);
  const run = (n, a) => (e = aplicar(e, n, a, c));
  run('cambiarFase', { fase });
  return { run, get e() { return e; } };
}
const todos = (estado = 'tiene') => Object.fromEntries(CATALOGO.map(r => [r.id, estado]));

test('la experiencia va justo después de la apertura y antes del juego', () => {
  assert.equal(FASES.indexOf('experiencia'), FASES.indexOf('apertura') + 1);
  assert.equal(FASES.indexOf('ronda1'), FASES.indexOf('experiencia') + 1);
});

test('catálogo: 12 recursos con ids únicos; logos solo de los que existen en assets', () => {
  assert.equal(CATALOGO.length, 12);
  assert.equal(new Set(CATALOGO.map(r => r.id)).size, 12);
  const conLogo = CATALOGO.filter(r => r.logo).map(r => r.logo).sort();
  assert.deepEqual(conLogo, ['books', 'business', 'campus', 'journals', 'liebert', 'methods', 'skills', 'video']);
});

test('p6 del cierre usa el mismo catálogo, más el asistente', () => {
  assert.deepEqual(RECURSOS.map(r => r.id), ['asistente', ...CATALOGO.map(r => r.id)]);
});

test('guardarExperiencia: guarda por partes y limpia valores inválidos', () => {
  const s = sesion();
  s.run('guardarExperiencia', { asistente: 'p01', respuestas: { recursos: { journals: 'tiene', inventado: 'tiene', liebert: 'quizas' }, nps: 11 } });
  assert.deepEqual(s.e.experiencia.p01, { recursos: { journals: 'tiene' } });
  s.run('guardarExperiencia', { asistente: 'p01', respuestas: { nps: 8, dims: { contenido: 5, soporte: 0, plataforma: 3 }, valora: '  La   calidad  ' } });
  assert.deepEqual(s.e.experiencia.p01, { recursos: { journals: 'tiene' }, nps: 8, dims: { contenido: 5, plataforma: 3 }, valora: 'La calidad' });
  s.run('guardarExperiencia', { asistente: 'p01', respuestas: { canales: ['correo', 'correo', 'paloma'], valora: '' } });
  assert.deepEqual(s.e.experiencia.p01.canales, ['correo']);
  assert.ok(!('valora' in s.e.experiencia.p01));
  assert.equal(s.e.experiencia.p01.terminado, undefined);
});

test('guardarExperiencia: el NPS acepta 0', () => {
  const s = sesion();
  s.run('guardarExperiencia', { asistente: 'p01', respuestas: { nps: 0 } });
  assert.equal(s.e.experiencia.p01.nps, 0);
});

test('deseo: máximo 3, en el orden elegido, solo recursos del catálogo', () => {
  const s = sesion();
  s.run('guardarExperiencia', { asistente: 'p01', respuestas: { deseo: ['data', 'liebert', 'nada', 'video', 'campus'] } });
  assert.deepEqual(s.e.experiencia.p01.deseo, ['data', 'liebert', 'video']);
});

test('quien no ha participado en capacitaciones no califica su utilidad', () => {
  const s = sesion();
  s.run('guardarExperiencia', { asistente: 'p01', respuestas: { participo: 'no', utilForm: 4 } });
  assert.equal(s.e.experiencia.p01.utilForm, undefined);
});

test('terminar exige todos los recursos marcados', () => {
  const s = sesion();
  s.run('guardarExperiencia', { asistente: 'p01', respuestas: { recursos: { journals: 'tiene' } } });
  assert.equal(faltanRecursos(s.e.experiencia.p01), 11);
  lanza(() => s.run('guardarExperiencia', { asistente: 'p01', respuestas: {}, terminar: true }), 'recursos');
  s.run('guardarExperiencia', { asistente: 'p01', respuestas: { recursos: todos() }, terminar: true });
  assert.equal(s.e.experiencia.p01.terminado, '2026-12-01T22:30:00Z');
});

test('persona desconocida no guarda', () => {
  lanza(() => sesion().run('guardarExperiencia', { asistente: 'nadie', respuestas: {} }), 'asistente-no-existe');
});

test('unirse a un reto sigue permitido durante la experiencia', () => {
  const s = sesion();
  s.run('unirseReto', { asistente: 'p01', reto: 'R01' });
  assert.equal(s.e.asistentes.p01.equipo, 'R01');
});

test('resumenRecursos: tienen, conocen, nuevo, puntos de deseo, brecha y cierre', () => {
  const s = sesion();
  s.run('guardarExperiencia', { asistente: 'p01', respuestas: { recursos: { ...todos('nuevo'), data: 'tiene' }, deseo: ['data', 'liebert'] } });
  s.run('guardarExperiencia', { asistente: 'p02', respuestas: { recursos: { ...todos('conoce') }, deseo: ['liebert', 'data', 'video'] } });
  s.run('guardarEncuesta', { asistente: 'p01', respuestas: { p6: ['liebert', 'asistente'] } });
  const r = Object.fromEntries(resumenRecursos(s.e).map(x => [x.id, x]));
  assert.equal(r.data.tiene, 1); assert.equal(r.data.conoce, 1);
  assert.equal(r.liebert.nuevo, 1); assert.equal(r.liebert.conoce, 1);
  assert.equal(r.liebert.puntos, 2 + 3); assert.equal(r.data.puntos, 3 + 2); assert.equal(r.video.puntos, 1);
  assert.equal(r.liebert.brecha, 2); assert.equal(r.data.brecha, 1);
  assert.equal(r.liebert.cierre, 1);
  assert.deepEqual(rankingDeseo(s.e).map(x => x.id), ['liebert', 'data', 'video']); // empate en puntos: gana quien tiene más primeros lugares... ambos 1; luego eligieron
});

test('NPS: promotores menos detractores', () => {
  const s = sesion();
  [10, 9, 8, 6, 3].forEach((n, i) => s.run('guardarExperiencia', { asistente: ASISTENTES_EJEMPLO[i].id, respuestas: { nps: n } }));
  const r = resumenNps(s.e);
  assert.deepEqual([r.n, r.promotores, r.pasivos, r.detractores, r.nps], [5, 2, 1, 2, 0]);
  assert.equal(resumenNps(sesion().e).nps, null);
});

test('promedios por aspecto y conteo de opciones', () => {
  const s = sesion();
  s.run('guardarExperiencia', { asistente: 'p01', respuestas: { dims: { contenido: 5, soporte: 2 }, canales: ['correo', 'eventos'] } });
  s.run('guardarExperiencia', { asistente: 'p02', respuestas: { dims: { contenido: 4 }, canales: ['correo'] } });
  const d = Object.fromEntries(promediosDims(s.e).map(x => [x.id, x]));
  assert.equal(d.contenido.prom, 4.5); assert.equal(d.soporte.n, 1); assert.equal(d.comercial.prom, null);
  const c = conteoOpciones(s.e, 'canales', CANALES);
  assert.deepEqual(c.slice(0, 2).map(x => [x.id, x.n]), [['correo', 2], ['eventos', 1]]);
  assert.equal(c.length, Object.keys(CANALES).length);
});

test('temas de las respuestas abiertas (sin tildes, por raíz)', () => {
  assert.equal(temaDe('El PRECIO es muy alto').id, 'precio');
  assert.equal(temaDe('Más capacitación para estudiantes').id, 'formacion');
  assert.equal(temaDe('La plataforma es lenta al buscar').id, 'plataforma');
  assert.equal(temaDe('Nos encanta').id, 'otros');
  assert.ok(TEMAS.every(t => t.claves.every(k => k === k.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase())));
});

test('proyectarFrase: alterna, valida que exista y tiene tope', () => {
  const s = sesion();
  for (const [i, a] of ASISTENTES_EJEMPLO.slice(0, MAX_FRASES + 1).entries())
    s.run('guardarExperiencia', { asistente: a.id, respuestas: { mejora: `Mejorar el soporte ${i}` } });
  const fr = frasesAbiertas(s.e);
  assert.equal(fr.length, MAX_FRASES + 1);
  assert.equal(fr[0].tema, 'soporte');
  s.run('proyectarFrase', { clave: fr[0].clave });
  assert.deepEqual(s.e.frases, [fr[0].clave]);
  s.run('proyectarFrase', { clave: fr[0].clave });
  assert.deepEqual(s.e.frases, []);
  lanza(() => s.run('proyectarFrase', { clave: 'p01|nombre' }), 'frase');
  for (const f of fr.slice(0, MAX_FRASES)) s.run('proyectarFrase', { clave: f.clave });
  lanza(() => s.run('proyectarFrase', { clave: fr[MAX_FRASES].clave }), 'frases-llenas');
});

test('vistaExperiencia: solo vistas conocidas', () => {
  const s = sesion();
  s.run('vistaExperiencia', { vista: 'deseo' });
  assert.equal(s.e.vistaExperiencia, 'deseo');
  lanza(() => s.run('vistaExperiencia', { vista: 'otra' }), 'vista');
});

test('avance: terminaron y quiénes faltan entre los que ingresaron', () => {
  const s = sesion();
  s.run('ingresar', { asistente: 'p01' }); s.run('ingresar', { asistente: 'p02' });
  s.run('guardarExperiencia', { asistente: 'p01', respuestas: { recursos: todos() }, terminar: true });
  const a = avanceExperiencia(s.e);
  assert.deepEqual([a.terminaron, a.dentro], [1, 2]);
  assert.deepEqual(a.pendientes.map(p => p.id), ['p02']);
});
