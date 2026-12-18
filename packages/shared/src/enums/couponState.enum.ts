export enum CouponState {
    AVAILABLE = "available",
    USED = "used",
    EXPIRED = "expired"
}

export const CouponStateSpanish: Record<CouponState, string> = {
    [CouponState.AVAILABLE]: "Disponible",
    [CouponState.USED]: "Usado",
    [CouponState.EXPIRED]: "Vencido"
}
