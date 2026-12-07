/** @typedef {{readonly precoCentavos: number, readonly quantidade: number}} Item */

/** @param {readonly Item[]} itens */
export function subtotal(itens) {
  return itens.reduce((acumulado, item) => acumulado + item.precoCentavos, 0);
}

/** @param {number} valorCentavos @param {number | undefined} creditoCentavos */
export function totalComCredito(valorCentavos, creditoCentavos) {
  const creditoPadrao = 500;
  const credito = creditoCentavos || creditoPadrao;
  return Math.max(0, valorCentavos - credito);
}

/** @param {number} valorCentavos @param {number} percentual */
export function descontoPercentual(valorCentavos, percentual) {
  return Math.round(valorCentavos * percentual / 100);
}
