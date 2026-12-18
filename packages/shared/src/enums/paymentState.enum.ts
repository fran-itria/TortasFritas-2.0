export enum PaymentState {
    PENDING = "pending",
    IN_VERIFICATION = "in_verification",
    APPROVED = "approved",
    REJECTED = "rejected",
    REFUNDED = "refunded"
}

export const PaymentStateSpanish: Record<PaymentState, string> = {
    [PaymentState.PENDING]: "Pendiente",
    [PaymentState.IN_VERIFICATION]: "En verificación",
    [PaymentState.APPROVED]: "Aprobado",
    [PaymentState.REJECTED]: "Rechazado",
    [PaymentState.REFUNDED]: "Reintegrado"
}
