export enum ConversationType {
    BUSINESS = "business",
    DELIVERY = "delivery"
}

export const ConversationTypeSpanish: Record<ConversationType, string> = {
    [ConversationType.BUSINESS]: "Negocio",
    [ConversationType.DELIVERY]: "Repartidor"
}
