// Mapa de la sala: agrupa a las personas por país y ciudad y las ubica en el mapa de América. Sin DOM.
import { MAPA } from '../contenido/mapa-america.js';
import { buscarPais, buscarCiudad, llaveGeo } from '../contenido/geografia.js';

// Misma proyección Mercator con la que se generó el mapa.
export const proyectar = (lon, lat) => [
  MAPA.escala * lon * Math.PI / 180 + MAPA.tx,
  MAPA.ty - MAPA.escala * Math.log(Math.tan(Math.PI / 4 + lat * Math.PI / 360)),
];

// Dónde va una persona en el mapa: su ciudad, o el centro de su país si la ciudad no está en la lista.
export function ubicarPersona(a) {
  const p = buscarPais(a.pais);
  const c = buscarCiudad(a.ciudad, a.pais);
  const lugar = c ? [c.lon, c.lat] : p ? p.centro : null;
  if (!lugar) return null;
  return { xy: proyectar(...lugar), ciudad: c?.nombre ?? (String(a.ciudad ?? '').trim() || null), pais: p?.nombre ?? a.pais, aprox: !c,
    clave: c ? `c|${c.nombre}|${c.pais}` : `p|${p.nombre}|${llaveGeo(a.ciudad)}` };
}

// Muestra a quienes ya entraron; si todavía no entra nadie, a todos los invitados (salvo soloDentro).
export function resumenMapa(e, { soloDentro = false } = {}) {
  const todos = Object.values(e.asistentes);
  const dentro = todos.filter(a => a.ingreso);
  const gente = dentro.length || soloDentro ? dentro : todos;
  const paises = new Map(), puntos = new Map();
  let sinUbicar = 0;
  for (const a of gente) {
    const p = buscarPais(a.pais);
    const nombrePais = p?.nombre ?? (String(a.pais ?? '').trim() || 'Sin país');
    const c = buscarCiudad(a.ciudad, a.pais);
    const nombreCiudad = c?.nombre ?? (String(a.ciudad ?? '').trim() || null);
    const fp = paises.get(nombrePais) ?? { nombre: nombrePais, id: p?.id ?? null, n: 0, ciudades: new Map() };
    fp.n++;
    if (nombreCiudad) fp.ciudades.set(nombreCiudad, (fp.ciudades.get(nombreCiudad) ?? 0) + 1);
    paises.set(nombrePais, fp);
    // Ciudad conocida: su lugar. Ciudad desconocida en país conocido: el centro del país.
    const lugar = c ? [c.lon, c.lat] : p ? p.centro : null;
    if (!lugar) { sinUbicar++; continue; }
    const clave = c ? `c|${c.nombre}|${c.pais}` : `p|${p.nombre}|${llaveGeo(nombreCiudad)}`;
    const pt = puntos.get(clave) ?? { clave, ciudad: c?.nombre ?? nombreCiudad ?? p.nombre, pais: p?.nombre ?? nombrePais, aprox: !c, n: 0, xy: proyectar(...lugar) };
    pt.n++;
    puntos.set(clave, pt);
  }
  const listaPaises = [...paises.values()].map(p => ({ ...p, ciudades: [...p.ciudades].map(([nombre, n]) => ({ nombre, n })).sort((a, b) => b.n - a.n || a.nombre.localeCompare(b.nombre, 'es')) }))
    .sort((a, b) => b.n - a.n || a.nombre.localeCompare(b.nombre, 'es'));
  return {
    soloInvitados: !dentro.length && !soloDentro, personas: gente.length, paises: listaPaises,
    ciudades: puntos.size, puntos: [...puntos.values()].sort((a, b) => a.xy[1] - b.xy[1]), sinUbicar,
    resaltados: new Set(listaPaises.map(p => p.id).filter(Boolean)),
  };
}
