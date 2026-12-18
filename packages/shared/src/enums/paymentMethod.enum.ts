
export enum PaymentMethod {
    CASH = "cash",
    TRANSFER = "transfer",
    MP = "mp"
}

export const PaymentMethodSpanish: Record<PaymentMethod, string> = {
    [PaymentMethod.CASH]: "Efectivo",
    [PaymentMethod.TRANSFER]: "Transferencia",
    [PaymentMethod.MP]: "Mercado pago"
}