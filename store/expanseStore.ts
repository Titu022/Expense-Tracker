import {create} from "zustand";
interface Expense{
    id : number,
    description : string, 
    amount : number,
};
interface expenseStore {
    expenses : Expense[],
    addExpense : (expense : Expense) => void,
    removeExpense : (expense : Expense) => void,
}
export const expanseStore = create<expenseStore>((set) => ({
    expenses : [],
    addExpense : (expense) => 
        set((state) => ({
            expenses : [...state.expenses, expense],
        })),
    removeExpense : (expense) => {set((state) => ({
        expenses : state.expenses.filter((e) =>  e.id != expense.id),
    }))},
}))