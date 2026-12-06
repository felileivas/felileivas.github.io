// Año de inicio de la experiencia. Los años se calculan solos: no se escriben a mano en ningún texto.
export const INICIO = 2020;
export const anios = (): number => new Date().getFullYear() - INICIO;
