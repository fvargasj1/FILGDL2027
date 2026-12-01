// Lista real de invitados del LAB (1 de diciembre de 2026). Quien no esté aquí se registra desde su celular.
// [nombre, institución, país, correo, cargo]. Correo y cargo pueden quedar vacíos.
const base = [
  ['Liliana Araujo', 'UDEM', 'México', 'liliana.araujo@udem.edu.mx', 'Directora de Bibliotecas'],
  ['Erik Ortiz', 'Universidad Panamericana', 'México', 'miortiz@up.edu.mx', 'Jefe de Bibliotecas'],
  ['Mónica Cristancho', 'Universidad del Bosque', 'Colombia', 'maestrea@uninorte.edu.co', 'Directora de Biblioteca'],
  ['Alejandra Aristizabal', 'Universidad del Bosque', 'Colombia', '', ''],
  ['Gloria Cordoba', 'UAM', 'Colombia', 'coord.biblioteca@autonoma.edu.co', 'Directora de Biblioteca'],
  ['Oscar Caicedo', 'Remington', 'Colombia', '', ''],
  ['Verónica Soria', 'UNAM', 'México', 'bcentral@dgb.unam.mx', 'Servicios Bibliotecarios - Central'],
  ['Katty Ahumada', 'Mutual', 'Chile', 'kahumada@mutual.cl', ''],
  ['Elisa Ibarra', 'UDEM', 'México', '', ''],
  ['Jorge Alejandro Peña', 'Universidad Panamericana, campus Guadalajara', 'México', 'japena@up.edu.mx', 'Director de Biblioteca'],
  ['Humberto Martínez', 'Universidad Panamericana, campus Guadalajara', 'México', 'hmartinezc@up.edu.mx', 'Jefe de la Oficina de Publicaciones'],
  ['Carlos Villanueva', 'Universidad Panamericana, campus SLP', 'México', 'fvillanueva@up.edu.mx', 'Coordinador Servicios y Recursos de Información'],
];
export const ASISTENTES = base.map(([nombre, institucion, pais, correo, cargo], i) => ({
  id: 'p' + String(i + 1).padStart(2, '0'), nombre, institucion, pais, correo, cargo,
}));
