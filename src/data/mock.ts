/**
 * Datos FICTICIOS para la prueba de usabilidad. No corresponden a ninguna persona entrevistada.
 * El escenario ocurre siempre el lunes 30 de noviembre de 2026 a las 10:42, para que todas las
 * personas participantes vean exactamente lo mismo.
 */
export const TEST_USER = {
  matricula: '2023020145',
  password: 'uniqr2026',
  nombre: 'Mariana',
  nombreCompleto: 'Mariana López',
  carrera: 'Ingeniería Industrial',
};

export const SNAPSHOT_TIME = '10:42';

export type Grupo = 'Laboratorios' | 'Biblioteca' | 'Talleres' | 'Deportes';

/** Foto que toma el encargado como evidencia del estado del material. */
export type Foto = { momento: 'prestamo' | 'devolucion'; src: number; fecha: string; descripcion: string };

export type Prestamo = {
  id: string;
  folio: string;
  material: string;
  area: string;
  grupo: Grupo;
  prestado: string;
  vence?: string;
  devuelto?: string;
  estadoEntrega: string;
  estadoDevolucion?: string;
  estado: 'vence-hoy' | 'activo' | 'danado' | 'ok';
  etiqueta: string;
  registro: string;
  fotos?: Foto[];
};

export const PRESTAMOS: Prestamo[] = [
  {
    id: 'p1051', folio: 'P-1051', material: 'Osciloscopio digital', area: 'Lab. de Electrónica', grupo: 'Laboratorios',
    prestado: 'lun 30 nov, 9:10', vence: 'hoy, 14:00', estadoEntrega: 'Bueno', estado: 'vence-hoy',
    etiqueta: 'Vence hoy, 14:00', registro: 'Encargado de turno',
    fotos: [{ momento: 'prestamo', src: require('@/../assets/evidencia/osciloscopio-prestamo.jpg'), fecha: 'lun 30 nov, 9:10', descripcion: 'Osciloscopio completo, con la pantalla y las perillas sin daños.' }],
  },
  {
    id: 'p1047', folio: 'P-1047', material: 'Cálculo de Stewart', area: 'Biblioteca', grupo: 'Biblioteca',
    prestado: 'jue 26 nov, 12:30', vence: 'jue 3 dic, 20:00', estadoEntrega: 'Bueno', estado: 'activo',
    etiqueta: 'Vence jue 3 dic', registro: 'Encargado de turno',
    fotos: [{ momento: 'prestamo', src: require('@/../assets/evidencia/libro-prestamo.jpg'), fecha: 'jue 26 nov, 12:30', descripcion: 'Portada del libro Cálculo de Stewart, sin daños.' }],
  },
  {
    id: 'p1042', folio: 'P-1042', material: 'Probeta de 100 ml', area: 'Lab. de Química', grupo: 'Laboratorios',
    prestado: 'mar 24 nov, 11:05', devuelto: 'mié 25 nov, 13:20', estadoEntrega: 'Bueno', estadoDevolucion: 'Astillado',
    estado: 'danado', etiqueta: 'Devuelta astillada, 25 nov', registro: 'Encargado de turno',
    fotos: [
      { momento: 'prestamo', src: require('@/../assets/evidencia/probeta-prestamo.jpg'), fecha: 'mar 24 nov, 11:05', descripcion: 'Probeta de 100 ml entera, con el borde sin daños.' },
      { momento: 'devolucion', src: require('@/../assets/evidencia/probeta-devolucion.jpg'), fecha: 'mié 25 nov, 13:20', descripcion: 'Probeta de 100 ml con el borde astillado y una grieta.' },
    ],
  },
  {
    id: 'p1030', folio: 'P-1030', material: 'Multímetro', area: 'Lab. de Electrónica', grupo: 'Laboratorios',
    prestado: 'mié 18 nov, 9:00', devuelto: 'mié 18 nov, 10:50', estadoEntrega: 'Bueno', estadoDevolucion: 'Bueno',
    estado: 'ok', etiqueta: 'Devuelto en buen estado, 18 nov', registro: 'Encargado de turno',
    fotos: [
      { momento: 'prestamo', src: require('@/../assets/evidencia/multimetro-prestamo.jpg'), fecha: 'mié 18 nov, 9:00', descripcion: 'Multímetro completo, encendido y sin daños.' },
      { momento: 'devolucion', src: require('@/../assets/evidencia/multimetro-devolucion.jpg'), fecha: 'mié 18 nov, 10:50', descripcion: 'Multímetro completo, encendido y sin daños.' },
    ],
  },
];

/** El adeudo se deriva del préstamo con daño. */
export const ADEUDO_PRESTAMO_ID = 'p1042';

export type Asistencia = { id: string; servicio: string; grupo: Grupo; fecha: string; cuenta: string };

export const ASISTENCIAS: Asistencia[] = [
  { id: 'a6', servicio: 'Biblioteca', grupo: 'Biblioteca', fecha: 'Hoy, 8:00 a 10:00', cuenta: '2 horas' },
  { id: 'a5', servicio: 'Taller de guitarra', grupo: 'Talleres', fecha: 'Sáb 28 nov, 10:00', cuenta: '1 sesión' },
  { id: 'a4', servicio: 'Gimnasio', grupo: 'Deportes', fecha: 'Jue 26 nov, 18:30', cuenta: '1 visita' },
  { id: 'a3', servicio: 'Biblioteca', grupo: 'Biblioteca', fecha: 'Jue 26 nov, 12:00 a 14:00', cuenta: '2 horas' },
  { id: 'a2', servicio: 'Gimnasio', grupo: 'Deportes', fecha: 'Mié 25 nov, 18:30', cuenta: '1 visita' },
  { id: 'a1', servicio: 'Taller de guitarra', grupo: 'Talleres', fecha: 'Sáb 21 nov, 10:00', cuenta: '1 sesión' },
];

export type Progreso = { servicio: string; valor: number; meta?: number; unidad: string; nota: string };

export const PROGRESO: Progreso[] = [
  { servicio: 'Biblioteca', valor: 14, meta: 20, unidad: 'horas', nota: 'Te faltan 6 horas antes del 11 de diciembre' },
  { servicio: 'Taller de guitarra', valor: 9, meta: 12, unidad: 'sesiones', nota: 'Te faltan 3 sesiones' },
  { servicio: 'Gimnasio', valor: 18, unidad: 'visitas', nota: 'Sin meta: solo se cuentan tus visitas' },
];

export const AREAS_CONSTANCIA = ['Biblioteca', 'Lab. de Electrónica', 'Centro de Actividades Culturales', 'Lab. de Química'];

export const MOTIVOS_PRESTAMO = [
  'El estado del material no es correcto',
  'Yo no pedí este material',
  'Ya lo devolví',
  'La fecha o la hora no son correctas',
];

export type Documento = { titulo: string; intro: string; pasos?: string[]; puntos?: { t: string; d: string }[]; nota?: string };

/** Contenido de ejemplo: cada área debe confirmar requisitos y horarios. */
export const GUIAS: Record<string, Documento> = {
  laboratorio: {
    titulo: 'Pedir material en un laboratorio',
    intro: 'Necesitas tu credencial física y no tener adeudos en ese laboratorio.',
    pasos: ['Presenta tu credencial al encargado.', 'El encargado escanea el código de tu credencial.', 'Revisa el material antes de recibirlo y di si tiene algún daño.', 'El encargado toma una foto del material.', 'Comprueba en Historial que el préstamo quedó registrado, con la foto.'],
    nota: 'Al devolver, espera a que el encargado registre el estado del material y tome otra foto.',
  },
  libro: {
    titulo: 'Pedir un libro en la biblioteca',
    intro: 'Tu credencial se queda en la biblioteca mientras usas el libro.',
    pasos: ['Busca el libro y llévalo al mostrador.', 'Entrega tu credencial física.', 'Comprueba en Historial la fecha de devolución.', 'Al devolver el libro, recoge tu credencial.'],
  },
  renovar: {
    titulo: 'Renovar mi credencial',
    intro: 'La renovación se hace en persona, en Servicios Escolares.',
    pasos: ['Lleva tu credencial anterior, si la tienes.', 'Acude a Servicios Escolares y pide los requisitos vigentes.', 'Cuando recibas la nueva, tu historial sigue igual.'],
  },
  olvide: {
    titulo: 'Olvidé mi credencial',
    intro: 'UniQR no sustituye tu credencial: no sirve para identificarte.',
    pasos: ['Dile al encargado que no la traes.', 'Si el área lo permite, puede registrarte con tu matrícula.', 'Comprueba en Historial que el registro quedó a tu nombre.'],
    nota: 'Cada área decide si acepta este procedimiento.',
  },
};

export const INFO: Record<string, Documento> = {
  datos: {
    titulo: 'Qué datos guarda UniQR',
    intro: 'Solo lo necesario para llevar tus registros.',
    puntos: [
      { t: 'Sí guarda', d: 'Matrícula, nombre, carrera, préstamos, asistencias, adeudos y los reportes que envías.' },
      { t: 'Fotos del material', d: 'El encargado fotografía el material al prestarlo y al devolverlo. Las fotos muestran solo el material, no a ti.' },
      { t: 'No guarda', d: 'Ubicación, CURP, dirección, teléfono ni calificaciones.' },
      { t: 'El QR de tu credencial', d: 'En UniQR solo se usa para leer tu matrícula.' },
    ],
  },
  quien: {
    titulo: 'Quién puede ver mis datos',
    intro: 'Cada área ve solo lo que necesita para atenderte.',
    puntos: [
      { t: 'Tú', d: 'Todo tu historial.' },
      { t: 'El encargado de un área', d: 'Tus registros en esa área y si tienes un adeudo en otra.' },
      { t: 'Servicios Escolares', d: 'Si tienes adeudos, para tu constancia.' },
      { t: 'Otras personas', d: 'Nadie más: ni compañeros ni familiares.' },
    ],
  },
  aviso: {
    titulo: 'Aviso de privacidad',
    intro: 'Texto de ejemplo para la prueba. El aviso definitivo debe aprobarlo la universidad.',
    puntos: [
      { t: 'Para qué se usan tus datos', d: 'Para registrar préstamos, asistencias y adeudos en las áreas participantes.' },
      { t: 'Tus derechos', d: 'Puedes pedir acceso, corrección o cancelación de tus datos, u oponerte a su uso.' },
    ],
  },
  como: {
    titulo: 'Cómo funciona UniQR',
    intro: 'Tú presentas tu credencial; el encargado la escanea; aquí consultas lo que quedó registrado.',
    pasos: ['Presenta tu credencial física en el área.', 'El encargado la escanea y registra el préstamo o la asistencia. En un préstamo, también toma una foto del material.', 'Revisa el registro en Historial.', 'Si algo está mal, abre el registro y repórtalo.'],
  },
  preguntas: {
    titulo: 'Preguntas frecuentes',
    intro: 'Respuestas rápidas.',
    puntos: [
      { t: '¿Puedo usar UniQR en lugar de mi credencial?', d: 'No. Siempre debes traer tu credencial física.' },
      { t: '¿Para qué son las fotos del material?', d: 'Son la evidencia de cómo estaba al prestarlo y al devolverlo. Las ves en el detalle de cada préstamo.' },
      { t: '¿Qué hago si un registro está mal?', d: 'Ábrelo en Historial y toca «Reportar un error».' },
      { t: '¿Puedo pagar un adeudo en UniQR?', d: 'No. Aquí no se hacen pagos: el adeudo se cierra en el área donde se registró.' },
      { t: '¿Quién puede ver mis préstamos y adeudos?', d: 'Tú, el encargado del área y Servicios Escolares, cada uno solo lo que necesita. Nadie más: ni compañeros ni familiares.' },
      { t: '¿Qué significa «En revisión»?', d: 'El área recibió tu reporte y todavía no responde. El registro no se borra.' },
      { t: '¿Qué pasa si no tengo internet?', d: 'Ves los últimos datos guardados. Los reportes se envían cuando vuelva la conexión.' },
    ],
  },
};
