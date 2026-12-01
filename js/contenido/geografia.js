// Países y ciudades de América para el registro (sugerencias) y el mapa del proyector.
// id = código numérico ISO 3166 (el mismo del mapa). centro = [lon, lat] para quien escribe una ciudad que no está aquí.
export const PAISES = [
  { nombre: 'México', id: '484', centro: [-102.5, 23.6] },
  { nombre: 'Colombia', id: '170', centro: [-74.3, 4.6] },
  { nombre: 'Chile', id: '152', centro: [-71.0, -33.0] },
  { nombre: 'Perú', id: '604', centro: [-75.0, -9.2] },
  { nombre: 'Ecuador', id: '218', centro: [-78.5, -1.5] },
  { nombre: 'Argentina', id: '032', centro: [-64.0, -34.0] },
  { nombre: 'Venezuela', id: '862', centro: [-66.6, 7.5] },
  { nombre: 'Bolivia', id: '068', centro: [-64.7, -16.5] },
  { nombre: 'Paraguay', id: '600', centro: [-58.4, -23.4] },
  { nombre: 'Uruguay', id: '858', centro: [-56.0, -32.8] },
  { nombre: 'Brasil', id: '076', centro: [-51.9, -14.2] },
  { nombre: 'Costa Rica', id: '188', centro: [-84.0, 9.9] },
  { nombre: 'Panamá', id: '591', centro: [-80.1, 8.5] },
  { nombre: 'Guatemala', id: '320', centro: [-90.4, 15.5] },
  { nombre: 'El Salvador', id: '222', centro: [-88.9, 13.8] },
  { nombre: 'Honduras', id: '340', centro: [-86.6, 14.8] },
  { nombre: 'Nicaragua', id: '558', centro: [-85.2, 12.9] },
  { nombre: 'República Dominicana', id: '214', centro: [-70.2, 18.7] },
  { nombre: 'Puerto Rico', id: '630', centro: [-66.5, 18.2] },
  { nombre: 'Cuba', id: '192', centro: [-79.5, 21.7] },
];

// [ciudad, país, lon, lat]
const C = [
  ['Ciudad de México', 'México', -99.13, 19.43], ['Monterrey', 'México', -100.32, 25.69], ['Guadalajara', 'México', -103.35, 20.67],
  ['San Luis Potosí', 'México', -100.98, 22.15], ['Puebla', 'México', -98.21, 19.04], ['Querétaro', 'México', -100.39, 20.59],
  ['Mérida', 'México', -89.62, 20.97], ['Tijuana', 'México', -117.04, 32.51], ['León', 'México', -101.68, 21.12],
  ['Toluca', 'México', -99.66, 19.28], ['Morelia', 'México', -101.19, 19.70], ['Veracruz', 'México', -96.13, 19.17],
  ['Xalapa', 'México', -96.92, 19.54], ['Chihuahua', 'México', -106.07, 28.63], ['Hermosillo', 'México', -110.96, 29.07],
  ['Oaxaca', 'México', -96.72, 17.07], ['Saltillo', 'México', -101.0, 25.42], ['Aguascalientes', 'México', -102.29, 21.88],
  ['Cuernavaca', 'México', -99.23, 18.92], ['Culiacán', 'México', -107.39, 24.80], ['Tampico', 'México', -97.86, 22.25],
  ['Mexicali', 'México', -115.45, 32.62], ['Torreón', 'México', -103.41, 25.54], ['Villahermosa', 'México', -92.93, 17.99],
  ['Tuxtla Gutiérrez', 'México', -93.12, 16.75], ['Pachuca', 'México', -98.73, 20.10], ['Zacatecas', 'México', -102.58, 22.77],
  ['Colima', 'México', -103.72, 19.24], ['Durango', 'México', -104.66, 24.02], ['Cancún', 'México', -86.85, 21.16],
  ['Bogotá', 'Colombia', -74.07, 4.71], ['Medellín', 'Colombia', -75.58, 6.24], ['Cali', 'Colombia', -76.53, 3.45],
  ['Barranquilla', 'Colombia', -74.80, 10.97], ['Cartagena', 'Colombia', -75.48, 10.39], ['Manizales', 'Colombia', -75.52, 5.07],
  ['Bucaramanga', 'Colombia', -73.12, 7.12], ['Pereira', 'Colombia', -75.69, 4.81], ['Cúcuta', 'Colombia', -72.50, 7.89],
  ['Ibagué', 'Colombia', -75.23, 4.44], ['Santa Marta', 'Colombia', -74.20, 11.24], ['Pasto', 'Colombia', -77.28, 1.21],
  ['Tunja', 'Colombia', -73.36, 5.54], ['Armenia', 'Colombia', -75.68, 4.53], ['Popayán', 'Colombia', -76.61, 2.44],
  ['Villavicencio', 'Colombia', -73.63, 4.14], ['Montería', 'Colombia', -75.88, 8.75], ['Neiva', 'Colombia', -75.28, 2.93],
  ['Santiago', 'Chile', -70.67, -33.45], ['Valparaíso', 'Chile', -71.62, -33.05], ['Concepción', 'Chile', -73.05, -36.83],
  ['Antofagasta', 'Chile', -70.40, -23.65], ['Temuco', 'Chile', -72.60, -38.74], ['La Serena', 'Chile', -71.25, -29.90],
  ['Viña del Mar', 'Chile', -71.55, -33.02], ['Talca', 'Chile', -71.66, -35.43], ['Valdivia', 'Chile', -73.25, -39.81],
  ['Lima', 'Perú', -77.04, -12.05], ['Arequipa', 'Perú', -71.54, -16.41], ['Trujillo', 'Perú', -79.03, -8.11], ['Cusco', 'Perú', -71.97, -13.53],
  ['Quito', 'Ecuador', -78.47, -0.18], ['Guayaquil', 'Ecuador', -79.92, -2.17], ['Cuenca', 'Ecuador', -79.00, -2.90],
  ['Buenos Aires', 'Argentina', -58.38, -34.60], ['Córdoba', 'Argentina', -64.18, -31.42], ['Rosario', 'Argentina', -60.65, -32.95],
  ['Mendoza', 'Argentina', -68.84, -32.89], ['La Plata', 'Argentina', -57.95, -34.92],
  ['Caracas', 'Venezuela', -66.90, 10.48], ['Maracaibo', 'Venezuela', -71.64, 10.65],
  ['La Paz', 'Bolivia', -68.15, -16.50], ['Santa Cruz de la Sierra', 'Bolivia', -63.18, -17.78], ['Cochabamba', 'Bolivia', -66.16, -17.39],
  ['Asunción', 'Paraguay', -57.58, -25.26], ['Montevideo', 'Uruguay', -56.16, -34.90],
  ['São Paulo', 'Brasil', -46.63, -23.55], ['Río de Janeiro', 'Brasil', -43.17, -22.91], ['Brasilia', 'Brasil', -47.88, -15.79],
  ['San José', 'Costa Rica', -84.08, 9.93], ['Ciudad de Panamá', 'Panamá', -79.52, 8.98], ['Ciudad de Guatemala', 'Guatemala', -90.51, 14.63],
  ['San Salvador', 'El Salvador', -89.22, 13.69], ['Tegucigalpa', 'Honduras', -87.19, 14.07], ['San Pedro Sula', 'Honduras', -88.03, 15.50],
  ['Managua', 'Nicaragua', -86.24, 12.11], ['Santo Domingo', 'República Dominicana', -69.93, 18.49], ['San Juan', 'Puerto Rico', -66.11, 18.47],
  ['La Habana', 'Cuba', -82.37, 23.11],
];
export const CIUDADES = C.map(([nombre, pais, lon, lat]) => ({ nombre, pais, lon, lat }));

// Para escribir sin tildes ni mayúsculas ("bogota", "mexico", "CDMX").
export const llaveGeo = (s) => String(s ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const ALIAS_CIUDAD = { cdmx: 'ciudad de mexico', df: 'ciudad de mexico', 'mexico df': 'ciudad de mexico', 'ciudad de mexico cdmx': 'ciudad de mexico', 'bogota dc': 'bogota', 'santiago de chile': 'santiago', slp: 'san luis potosi', gdl: 'guadalajara', mty: 'monterrey', 'santa fe de bogota': 'bogota' };
const ALIAS_PAIS = { mexico: 'mexico', 'estados unidos mexicanos': 'mexico', peru: 'peru', brazil: 'brasil', panama: 'panama' };
export const buscarPais = (nombre) => { const k = llaveGeo(nombre); const a = ALIAS_PAIS[k] ?? k; return PAISES.find(p => llaveGeo(p.nombre) === a) ?? null; };
export function buscarCiudad(nombre, pais) {
  const k = llaveGeo(nombre); const a = ALIAS_CIUDAD[k] ?? k;
  const p = buscarPais(pais);
  return CIUDADES.find(c => llaveGeo(c.nombre) === a && (!p || c.pais === p.nombre)) ?? null;
}
