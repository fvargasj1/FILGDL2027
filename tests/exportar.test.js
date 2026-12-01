import { test } from 'node:test';
import assert from 'node:assert/strict';
import { estadoInicial, aplicar } from '../js/logica/estado.js';
import { filasExport, datosResumen, construirLibro } from '../js/exportar.js';
import ExcelJS from 'exceljs';
import { ASISTENTES_EJEMPLO } from '../js/contenido/asistentes-ejemplo.js';
import { PREGUNTAS } from '../js/contenido/encuesta.js';
import { CATALOGO } from '../js/contenido/experiencia.js';
import { ctx } from './helpers.js';

function armar() {
  const c = ctx(5); let e = estadoInicial(ASISTENTES_EJEMPLO);
  const r = (n, a) => (e = aplicar(e, n, a, c));
  r('ingresar', { asistente: 'p01' }); r('ingresar', { asistente: 'p02' });
  r('guardarPalabra', { asistente: 'p01', texto: 'Aliado' });
  r('cambiarFase', { fase: 'experiencia' });
  const todos = Object.fromEntries(CATALOGO.map(x => [x.id, 'conoce']));
  r('guardarExperiencia', { asistente: 'p01', terminar: true, respuestas: { recursos: { ...todos, journals: 'tiene' }, nps: 9, dims: { contenido: 5, soporte: 3 },
    mejora: 'Bajar el precio de renovación', canales: ['correo'], participo: 'reciente', utilForm: 4, formatos: ['webinar'], deseo: ['liebert', 'data'], frase: 'tuviera más contenido en español' } });
  r('guardarExperiencia', { asistente: 'p02', respuestas: { recursos: { liebert: 'nuevo' }, nps: 5, deseo: ['liebert'] } });
  r('cambiarFase', { fase: 'ronda1' });
  r('unirseReto', { asistente: 'p01', reto: 'R01' });
  r('unirseReto', { asistente: 'p02', reto: 'R01' });
  r('responderReto', { asistente: 'p01', pasa: 'si', comentario: 'En enfermería sobre todo' });
  r('cambiarFase', { fase: 'ronda2' });
  r('jugarCarta', { asistente: 'p02', carta: 'L20' });
  r('marcarClave', { jugada: e.jugadas[0].id });
  r('guardarMotivo', { equipo: 'R01', texto: 'Abre la puerta a salud digital' });
  r('unirseReto', { asistente: 'p03', reto: 'R05' });
  r('cambiarFase', { fase: 'cuentanos' });
  r('cambiarVotacion', { estado: 'abierta' });
  r('votar', { asistente: 'p01', equipo: 'R05' });
  r('votar', { asistente: 'p03', equipo: 'R01' });
  r('registrar', { id: 'n-nueva1', nombre: 'Rosa Quintero', institucion: 'U. Nueva', pais: 'México', ciudad: 'Puebla', correo: 'rosa@nueva.mx' });
  r('cambiarFase', { fase: 'cierre' });
  r('guardarEncuesta', { asistente: 'p01', respuestas: { p1: 'Confiable', p4: 4, p6: ['liebert', 'methods'], contacto: true } });
  r('guardarEncuesta', { asistente: 'p02', respuestas: { p1: 'confiable', p5: 5, p6: ['liebert'] } });
  return e;
}

test('filasExport: hojas de detalle con encabezados en español', () => {
  const h = filasExport(armar());
  assert.deepEqual(Object.keys(h), ['Asistentes', 'Palabras', 'Experiencia Sage', 'Equipos', 'Retos por persona', 'Cartas jugadas', 'Voto del salón', 'Encuesta']);
  const x = h['Experiencia Sage'].find(r => r.Nombre === 'Ana María Restrepo');
  assert.equal(x['Terminó'], 'Sí');
  assert.equal(x['Sage Journals'], 'Lo tenemos');
  assert.equal(x['Mary Ann Liebert'], 'Lo conozco');
  assert.equal(x['Recomendaría Sage (0 a 10)'], 9);
  assert.equal(x['Contenido (1 a 5)'], 5);
  assert.equal(x['Sin presupuesto: 1º'], 'Mary Ann Liebert');
  assert.equal(x['Sin presupuesto: 3º'], '');
  assert.equal(x['Formato preferido'], 'Webinar en vivo');
  assert.equal(h['Experiencia Sage'].find(r => r.Nombre === 'Carlos Mendoza')['Terminó'], 'No');
  assert.equal(h.Asistentes.length, 19);
  assert.deepEqual(Object.keys(h.Asistentes[0]), ['Nombre', 'Institución', 'Cargo', 'País', 'Ciudad', 'Correo', 'Registro', 'Ingresó', 'Equipo']);
  assert.equal(h.Asistentes.find(a => a.Nombre === 'Rosa Quintero').Registro, 'En el evento');
  assert.deepEqual(h.Palabras.find(p => p.Nombre === 'Ana María Restrepo'), { Nombre: 'Ana María Restrepo', 'Institución': 'Universidad del Valle Norte', 'Al llegar': 'Aliado', 'Al salir': 'Confiable' });
  const eq = h.Equipos.find(x => x['Código reto'] === 'R01');
  assert.equal(eq.Integrantes, 'Ana María Restrepo, Carlos Mendoza');
  assert.equal(eq['Carta clave'], 'L20 Telemedicine and e-Health');
  assert.equal(eq['Votos recibidos'], 1);
  assert.equal(h['Retos por persona'][0]['¿Pasa en su institución?'], 'Sí, nos pasa');
  assert.equal(h['Cartas jugadas'][0].Tipo, 'Revista Liebert');
  assert.deepEqual(h['Voto del salón'].map(v => v['Votó por']), ['Knowledge', 'Campus']);
  const p01 = h.Encuesta.find(r => r.Nombre === 'Ana María Restrepo');
  assert.equal(p01[PREGUNTAS[3].texto], 4);
  assert.equal(p01[PREGUNTAS[5].texto], 'Mary Ann Liebert, Sage Research Methods');
  assert.equal(p01['Palabras al llegar'], 'Aliado');
  assert.equal(p01['Quiere contacto'], 'Sí');
});

test('nombres de hoja de Excel válidos (máx. 31 caracteres, sin / ? *)', () => {
  for (const k of ['Resumen', ...Object.keys(filasExport(armar()))]) { assert.ok(k.length <= 31); assert.doesNotMatch(k, /[\\/?*[\]:]/); }
});

test('datosResumen: cifras, voto, recursos y palabras', () => {
  const d = datosResumen(armar());
  assert.equal(d.kpis[0].valor, 3); // p01 y p02 ingresaron, Rosa al registrarse
  assert.equal(d.kpis[1].valor, 1); // completaron la experiencia
  assert.equal(d.kpis[2].valor, '0'); // 1 promotor y 1 detractor
  assert.equal(d.kpis[3].valor, 2); // equipos
  assert.equal(d.kpis[6].valor, 2); // encuestas de cierre
  assert.equal(d.kpis[7].valor, 1); // contacto
  assert.equal(d.kpis[8].valor, 4); // utilidad del asistente
  assert.equal(d.catalogo[0].id, 'liebert');
  assert.deepEqual([d.catalogo[0].puntos, d.catalogo[0].brecha, d.catalogo[0].cierre], [6, 2, 2]);
  assert.equal(d.frases.find(f => f.campo === 'mejora').tema, 'precio');
  assert.deepEqual(d.voto, [{ equipo: 'Campus', votos: 1 }, { equipo: 'Knowledge', votos: 1 }]);
  assert.deepEqual(d.recursos.map(r => [r.id, r.n]), [['liebert', 2], ['methods', 1]]);
  assert.deepEqual(d.salir, [{ texto: 'Confiable', n: 2 }]);
  assert.equal(d.contactos[0].nombre, 'Ana María Restrepo');
});

test('construirLibro: Resumen primero y se puede guardar', async () => {
  const libro = construirLibro(armar(), ExcelJS);
  assert.deepEqual(libro.worksheets.map(w => w.name), ['Resumen', 'Asistentes', 'Palabras', 'Experiencia Sage', 'Equipos', 'Retos por persona', 'Cartas jugadas', 'Voto del salón', 'Encuesta']);
  const buf = await libro.xlsx.writeBuffer();
  const otro = new ExcelJS.Workbook(); await otro.xlsx.load(buf);
  assert.match(String(otro.getWorksheet('Resumen').getCell('B2').value), /Cartas sobre la mesa/);
  const vacio = construirLibro(estadoInicial(ASISTENTES_EJEMPLO), ExcelJS);
  await vacio.xlsx.writeBuffer();
});
