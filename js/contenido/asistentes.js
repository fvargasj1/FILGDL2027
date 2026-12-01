// Lista real de invitados del LAB (1 de diciembre de 2026). Quien no esté aquí se registra desde su celular.
// [nombre, institución, cargo, país, ciudad, correo]. Cargo y correo pueden quedar vacíos.
const base = [
  ['Liliana Araujo', 'UDEM', 'Directora de Bibliotecas', 'México', 'Monterrey', 'liliana.araujo@udem.edu.mx'],
  ['Erik Ortiz', 'Universidad Panamericana', 'Jefe de Bibliotecas', 'México', 'Ciudad de México', 'miortiz@up.edu.mx'],
  ['Mónica Cristancho', 'Universidad El Bosque', 'Directora de Biblioteca', 'Colombia', 'Bogotá', 'maestrea@uninorte.edu.co'],
  ['Alejandra Aristizabal', 'Universidad El Bosque', '', 'Colombia', 'Bogotá', ''],
  ['Gloria Cordoba', 'UAM', 'Directora de Biblioteca', 'Colombia', 'Manizales', 'coord.biblioteca@autonoma.edu.co'],
  ['Oscar Caicedo', 'Remington', '', 'Colombia', 'Medellín', ''],
  ['Verónica Soria', 'UNAM', 'Servicios Bibliotecarios - Central', 'México', 'Ciudad de México', 'bcentral@dgb.unam.mx'],
  ['Katty Ahumada', 'Mutual', '', 'Chile', 'Santiago', 'kahumada@mutual.cl'],
  ['Elisa Ibarra', 'UDEM', '', 'México', 'Monterrey', ''],
  ['Jorge Alejandro Peña', 'Universidad Panamericana, campus Guadalajara', 'Director de Biblioteca', 'México', 'Guadalajara', 'japena@up.edu.mx'],
  ['Humberto Martínez', 'Universidad Panamericana, campus Guadalajara', 'Jefe de la Oficina de Publicaciones', 'México', 'Guadalajara', 'hmartinezc@up.edu.mx'],
  ['Carlos Villanueva', 'Universidad Panamericana, campus SLP', 'Coordinador Servicios y Recursos de Información', 'México', 'San Luis Potosí', 'fvillanueva@up.edu.mx'],
];
export const ASISTENTES = base.map(([nombre, institucion, cargo, pais, ciudad, correo], i) => ({
  id: 'p' + String(i + 1).padStart(2, '0'), nombre, institucion, cargo, pais, ciudad, correo,
}));
