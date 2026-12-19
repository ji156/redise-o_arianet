/**
 * Importe del producto de la demo de «Tiendas online», con el formato de cada
 * idioma. Lo usan el componente (al compilar) y el script (al cambiar el precio).
 */
export const money = (n: number, lang: string): string =>
  lang === 'en' ? `€${n.toFixed(2)}` : `${n.toFixed(2).replace('.', ',')} €`;
