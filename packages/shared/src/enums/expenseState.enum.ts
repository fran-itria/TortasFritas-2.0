export enum ExpenseState {
    PENDING = "pending",
    CONFIRMED = "confirmed"
}

export const ExpenseStateSpanish: Record<ExpenseState, string> = {
    [ExpenseState.PENDING]: "Pendiente",
    [ExpenseState.CONFIRMED]: "Confirmado"
}
