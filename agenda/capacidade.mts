import { subtotal, totalComCredito } from "./precos.mjs";
import type { Item } from "./precos.mjs";

export type Pedido = {
  prioridade: number;
  duracao: number;
  itens: readonly Item[];
  creditoCentavos?: number;
};

export function excedeCapacidade(capacidade: number, ocupados: number, novos: number): boolean {
  return ocupados + novos >= capacidade;
}

export function somarDuracoes(fila: readonly Pedido[]): number {
  return fila.reduce((total, pedido) => total + pedido.duracao, 0);
}

export function montarPlano(fila: Pedido[], capacidade: number, ocupados: number) {
  if (excedeCapacidade(capacidade, ocupados, fila.length)) {
    return { aceito: false, duracao: 0, valoresCentavos: [] };
  }

  const ordenados = fila.sort((a, b) => a.prioridade - b.prioridade);
  return {
    aceito: true,
    duracao: somarDuracoes(ordenados),
    valoresCentavos: ordenados.map((pedido) =>
      totalComCredito(subtotal(pedido.itens), pedido.creditoCentavos),
    ),
  };
}
