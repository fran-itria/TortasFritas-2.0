export enum RewardType {
    FREE_PRODUCT = "free_product",
    PERCENTAGE_DISCOUNT = "percentage_discount",
    AMOUNT_DISCOUNT = "amount_discount"
}

export const RewardTypeSpanish: Record<RewardType, string> = {
    [RewardType.FREE_PRODUCT]: "Producto gratis",
    [RewardType.PERCENTAGE_DISCOUNT]: "Descuento por porcentaje",
    [RewardType.AMOUNT_DISCOUNT]: "Descuento por monto"
}
