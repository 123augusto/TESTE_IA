# Agenda de oficina

Regras de agenda, orçamento e relatórios de uma oficina fictícia.

O expediente vai das 8h às 18h. Os intervalos do mesmo dia incluem o início e excluem o fim. Uma reserva cancelada libera o horário.

O subtotal usa preço unitário em centavos e quantidade. Crédito zero é válido. Só se aplica o padrão quando o valor está ausente. Desconto percentual arredonda para o centavo mais próximo.

A capacidade diária inclui o último lugar disponível. O plano ordena pedidos por prioridade crescente, mantém a ordem de chegada em caso de empate e preserva a fila recebida.

Uma reserva concluída com pagamento registrado entra na receita pelo valor contratado uma vez, mesmo com parcelas. A ocupação inclui oficinas com zero reservas confirmadas. O total pago por reserva soma seus pagamentos registrados.

Para executar os módulos, use Python 3.10+ e Node.js 24+. No SQLite 3, carregue `db/schema.sql` antes de `db/relatorios.sql`.
