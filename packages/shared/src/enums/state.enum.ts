export enum OrderState {
    PENDING = "pending",
    CONFIRM = "confirm",
    REJECTED = "rejected",
    READY = "ready",
    PREPARATION = "preparation",
    DELIVERED = "delivered",
    WAY = "way"
}

export const stateSpanish: Record<OrderState, string> = {
    [OrderState.PENDING]: "Pendiente de pago",
    [OrderState.CONFIRM]: "Confirmado",
    [OrderState.REJECTED]: "Cancelado",
    [OrderState.READY]: "Listo para retirar",
    [OrderState.PREPARATION]: "En preparación",
    [OrderState.DELIVERED]: "Entregado",
    [OrderState.WAY]: "En camino"
}