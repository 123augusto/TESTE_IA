ABERTURA = 8 * 60
FECHAMENTO = 18 * 60


def dentro_do_expediente(inicio: int, fim: int) -> bool:
    """Valida os limites do expediente e a duração da reserva."""
    return ABERTURA <= inicio < fim <= FECHAMENTO


def sobrepoe(inicio: int, fim: int, outro_inicio: int, outro_fim: int) -> bool:
    """Indica se duas janelas de um mesmo dia disputam o horário."""
    return inicio <= outro_fim and outro_inicio <= fim
