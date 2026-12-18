export enum MovementType {
    EARNED = "earned",
    REDEEMED = "redeemed",
    REVERTED = "reverted",
    EXPIRED = "expired",
    ADJUSTMENT = "adjustment"
}

export const MovementTypeSpanish: Record<MovementType, string> = {
    [MovementType.EARNED]: "Ganado",
    [MovementType.REDEEMED]: "Canjeado",
    [MovementType.REVERTED]: "Revertido",
    [MovementType.EXPIRED]: "Vencido",
    [MovementType.ADJUSTMENT]: "Ajuste"
}
