import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ASISTENTES } from '../js/contenido/asistentes.js';
import { estadoInicial, aplicar, buscarPersonas } from '../js/logica/estado.js';
import { ctx } from './helpers.js';

test('lista real: 12 invitados, ids, nombres y correos únicos, correos válidos o vacíos', () => {
  assert.equal(ASISTENTES.length, 12);
  for (const k of ['id', 'nombre', 'correo']) {
    const v = ASISTENTES.map(a => a[k].toLowerCase()).filter(Boolean);
    assert.equal(new Set(v).size, v.length, `${k} repetido`);
  }
  for (const a of ASISTENTES) {
    assert.ok(a.nombre.trim().split(/\s+/).length >= 2, a.nombre);
    assert.ok(a.institucion && a.pais, a.nombre);
    assert.ok(a.correo === '' || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(a.correo), a.correo);
  }
});

test('lista real: se encuentran por nombre y se puede registrar alguien sin correo previo en la lista', () => {
  let e = estadoInicial(ASISTENTES);
  assert.deepEqual(buscarPersonas(e, 'pen').map(a => a.nombre), ['Jorge Alejandro Peña']);
  assert.deepEqual(buscarPersonas(e, 'vero').map(a => a.nombre), ['Verónica Soria']);
  e = aplicar(e, 'registrar', { id: 'n-nuevo1', nombre: 'Ana Prueba', institucion: 'UDEM', pais: 'México', ciudad: 'Monterrey', correo: 'ana@udem.edu.mx' }, ctx());
  assert.equal(Object.keys(e.asistentes).length, 13);
});
