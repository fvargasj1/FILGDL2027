import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ASISTENTES } from '../js/contenido/asistentes.js';
import { estadoInicial, aplicar, ErrorJuego } from '../js/logica/estado.js';
import { resumenMapa, proyectar } from '../js/logica/mapa.js';
import { MAPA } from '../js/contenido/mapa-america.js';
import { CIUDADES, buscarCiudad } from '../js/contenido/geografia.js';
import { ctx } from './helpers.js';

const reg = (e, extra) => aplicar(e, 'registrar', { id: 'n-nuevo-' + Math.random().toString(36).slice(2, 8), nombre: 'Ana Prueba', institucion: 'U', pais: 'Perú', ciudad: 'Lima', correo: `a${Math.random().toString(36).slice(2, 6)}@x.edu`, ...extra }, ctx());

test('todas las ciudades caen dentro del mapa', () => {
  for (const c of CIUDADES) {
    const [x, y] = proyectar(c.lon, c.lat);
    assert.ok(x > 0 && x < MAPA.ancho && y > 0 && y < MAPA.alto, c.nombre);
  }
});

test('cada invitado de la lista tiene país y ciudad que el mapa reconoce', () => {
  for (const a of ASISTENTES) assert.ok(buscarCiudad(a.ciudad, a.pais), `${a.nombre}: ${a.ciudad}, ${a.pais}`);
});

test('sin nadie dentro, el mapa muestra a los invitados; con gente dentro, solo a quienes entraron', () => {
  let e = estadoInicial(ASISTENTES);
  let m = resumenMapa(e);
  assert.equal(m.soloInvitados, true);
  assert.deepEqual(m.paises.map(p => [p.nombre, p.n]), [['México', 7], ['Colombia', 4], ['Chile', 1]]);
  assert.equal(m.ciudades, 8);
  e = aplicar(e, 'ingresar', { asistente: 'p01' }, ctx());
  e = aplicar(e, 'ingresar', { asistente: 'p09' }, ctx());
  m = resumenMapa(e);
  assert.equal(m.personas, 2);
  assert.deepEqual(m.puntos.map(p => [p.ciudad, p.n]), [['Monterrey', 2]]);
});

test('ciudad escrita sin tildes o con sigla se reconoce; una ciudad desconocida va al centro del país', () => {
  let e = estadoInicial(ASISTENTES);
  e = reg(e, { pais: 'mexico', ciudad: 'cdmx', nombre: 'Uno Prueba' });
  e = reg(e, { pais: 'Colombia', ciudad: 'Chía', nombre: 'Dos Prueba' });
  const m = resumenMapa(e);
  assert.equal(m.puntos.find(p => p.ciudad === 'Ciudad de México').n, 1);
  const chia = m.puntos.find(p => p.ciudad === 'Chía');
  assert.equal(chia.aprox, true);
  assert.equal(m.sinUbicar, 0);
});

test('registrar exige ciudad y guarda cargo', () => {
  const e = estadoInicial(ASISTENTES);
  assert.throws(() => reg(e, { ciudad: '' }), (x) => x instanceof ErrorJuego && x.codigo === 'ciudad');
  const e2 = reg(e, { cargo: '  Jefa de biblioteca ' });
  const nuevo = Object.values(e2.asistentes).find(a => a.registro === 'evento');
  assert.equal(nuevo.cargo, 'Jefa de biblioteca');
  assert.equal(nuevo.ciudad, 'Lima');
});

test('soloDentro: sin nadie dentro no hay puntos', () => {
  assert.equal(resumenMapa(estadoInicial(ASISTENTES), { soloDentro: true }).puntos.length, 0);
});

test('palabras: hasta 5 por persona, sin repetir, y se puede quitar una', () => {
  let e = estadoInicial(ASISTENTES);
  for (const w of ['Confianza', 'Calidad', 'Rigor', 'Aliado', 'Cercanía']) e = aplicar(e, 'guardarPalabra', { asistente: 'p01', texto: w }, ctx());
  assert.equal(e.palabras.p01.length, 5);
  assert.throws(() => aplicar(e, 'guardarPalabra', { asistente: 'p01', texto: 'Otra' }, ctx()), (x) => x.codigo === 'max-palabras');
  assert.throws(() => aplicar(e, 'guardarPalabra', { asistente: 'p01', texto: 'calidad' }, ctx()), (x) => x.codigo === 'repetida');
  e = aplicar(e, 'borrarPalabra', { asistente: 'p01', indice: 1 }, ctx());
  assert.deepEqual(e.palabras.p01, ['Confianza', 'Rigor', 'Aliado', 'Cercanía']);
});
