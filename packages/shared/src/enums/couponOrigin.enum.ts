export enum CouponOrigin {
    GOAL = "goal",
    REDEMPTION = "redemption",
    MANUAL = "manual"
}

export const CouponOriginSpanish: Record<CouponOrigin, string> = {
    [CouponOrigin.GOAL]: "Objetivo",
    [CouponOrigin.REDEMPTION]: "Canje",
    [CouponOrigin.MANUAL]: "Manual"
}
