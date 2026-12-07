PRAGMA foreign_keys = ON;

CREATE TABLE oficinas (
    id INTEGER PRIMARY KEY,
    nome TEXT NOT NULL
);

CREATE TABLE reservas (
    id INTEGER PRIMARY KEY,
    oficina_id INTEGER NOT NULL REFERENCES oficinas(id),
    dia TEXT NOT NULL,
    estado TEXT NOT NULL CHECK (estado IN ('confirmada', 'cancelada', 'concluida')),
    valor_centavos INTEGER NOT NULL CHECK (valor_centavos >= 0)
);

CREATE TABLE pagamentos (
    id INTEGER PRIMARY KEY,
    reserva_id INTEGER NOT NULL REFERENCES reservas(id),
    valor_centavos INTEGER NOT NULL CHECK (valor_centavos > 0)
);
