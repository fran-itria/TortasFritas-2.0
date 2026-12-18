export enum PriceMode {
    SUM = "sum",
    MAX = "max"
}

export const PriceModeSpanish: Record<PriceMode, string> = {
    [PriceMode.SUM]: "Suma",
    [PriceMode.MAX]: "Máximo"
}
