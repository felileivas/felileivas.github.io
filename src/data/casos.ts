// Casos anonimizados y abstraídos de trabajo real (sin cliente, fechas, volúmenes ni herramientas internas).
export const casos = [
  { n: '01', titulo: 'Recuperación de un servicio crítico degradado', sector: 'Rendimiento', problema: 'Un servicio crítico 24/7 se degradó tras una actualización mayor.', resultado: 'Causa raíz identificada con datos y servicio recuperado sin pérdida de información.', metrica: '10× más rápido', stack: ['Cloud', 'Bases de datos', 'Observabilidad'] },
  { n: '02', titulo: 'Actualización mayor sin pérdida de datos', sector: 'Continuidad', problema: 'Modernizar el motor de datos de un servicio que no puede detenerse.', resultado: 'Cambio planificado y validado, con interrupciones mínimas.', metrica: 'Cero pérdida', stack: ['Bases de datos', 'Alta disponibilidad'] },
  { n: '03', titulo: 'Plataforma serverless con entornos separados', sector: 'Arquitectura', problema: 'Reemplazar un sistema heredado de forma gradual y segura.', resultado: 'Arquitectura como código, con despliegues repetibles entre entornos.', metrica: 'Despliegues repetibles', stack: ['Cloud', 'IaC', 'Serverless'] },
  { n: '04', titulo: 'Asistente con IA evaluado y validado', sector: 'IA generativa', problema: 'Abrir un asistente a sus usuarios sin saber dónde fallaba.', resultado: 'Evaluación sistemática que priorizó las categorías débiles y la calidad de las respuestas.', metrica: '+90 % precisión', stack: ['IA generativa', 'Calidad', 'Seguridad'] },
];
export const proceso = [
  ['Levantamiento', 'Entendemos objetivo, contexto y restricciones.'],
  ['Diseño', 'Arquitectura y plan con alcance y plazos claros.'],
  ['Implementación', 'Entregas iterativas, con CI/CD y pruebas.'],
  ['Operación', 'Monitoreo, soporte y mejora continua.'],
];
