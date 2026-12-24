export enum DeliveryMethod {
    DELIVERY = "delivery",
    PICKUP = "pickup"
}

export const DeliveryMethodSpanish: Record<DeliveryMethod, string> = {
    [DeliveryMethod.DELIVERY]: "Envío a domicilio",
    [DeliveryMethod.PICKUP]: "Retiro en el local"
}
