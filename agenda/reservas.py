from dataclasses import dataclass
from typing import Literal

from .regras import dentro_do_expediente, sobrepoe


@dataclass(frozen=True)
class Reserva:
    dia: str
    inicio: int
    fim: int
    estado: Literal["confirmada", "cancelada"]


def horario_disponivel(dia: str, inicio: int, fim: int, reservas: list[Reserva]) -> bool:
    if not dentro_do_expediente(inicio, fim):
        return False

    for reserva in reservas:
        if reserva.dia != dia:
            continue
        if sobrepoe(inicio, fim, reserva.inicio, reserva.fim):
            return False
    return True
