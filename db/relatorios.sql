CREATE VIEW receita_diaria AS
SELECT r.dia, SUM(r.valor_centavos) AS receita_centavos
FROM reservas AS r
JOIN pagamentos AS p ON p.reserva_id = r.id
WHERE r.estado = 'concluida'
GROUP BY r.dia;

CREATE VIEW ocupacao_por_oficina AS
SELECT o.id AS oficina_id, COUNT(r.id) AS confirmadas
FROM oficinas AS o
LEFT JOIN reservas AS r ON r.oficina_id = o.id
WHERE r.estado = 'confirmada'
GROUP BY o.id;

CREATE VIEW total_pago_por_reserva AS
SELECT reserva_id, SUM(valor_centavos) AS total_pago_centavos
FROM pagamentos
GROUP BY reserva_id;
