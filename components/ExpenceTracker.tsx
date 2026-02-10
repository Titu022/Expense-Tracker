import React, { useState } from 'react'
import { expanseStore } from '../store/expanseStore'
const ExpenceTracker = () => {
  const {expenses, addExpense, removeExpense} = expanseStore();
  const [description, setDescription] = useState<string>("");
  const [amount, setAmount] = useState<number | "">("");
  interface Expense{
    id : number,
    description : string, 
    amount : number,
};
  const handleAdd = () => {
    if(description.trim() === "" || amount === "") return;
    addExpense({id : Date.now(), description : description, amount : +amount});
    setAmount("");
    setDescription("");
  }
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-purple-400 to-blue-500">
      <div className="bg-white p-8 rounded-lg shadow-xl w-full max-w-lg">
        <h1 className="text-4xl font-extrabold mb-6 text-center text-purple-700">
          Expense Tracker
        </h1>
        <div className="sp-y-4 mb-6">
          <input type="text" value={description} onChange={(e) => {setDescription(e.target.value)}} placeholder="expense Description"
          className="w-full px-4 py-3 border-2 border-purple-300 focus:outline-none focus:ring-2 foucs:ring-purple-500 transition duration-200 caret-black" 
          />
          <input type="number" value={amount} onChange={(e) => {setAmount(e.target.value === "" ? "" : +e.target.value)}} 
          placeholder="Enter the Expense Amount"
          className="w-full px-4 py-3 my-3 border-2 border-purple-300 focus:outline-none focus:ring-2 foucs:ring-purple-500 transition duration-200 caret-black" 
          />
          <button onClick={handleAdd}
          className="bg-purple-400 text-white w-full px-4 py-2 rounded-lg shadow-md hover:bg-purple-700 transition duration-200
          focus:outline-none focus:ring-2 focus:ring-purple-500">AddExpense</button>
        </div>
          <ul className="space-y-4 mb-6">
            {expenses.map((e) => (
              <li key={e.id} className="flex justify-between items-center bg-purple-100 p-4 rounded-lg shadow-sm transition-transform hover:scale-105">
                <span className="text-gray-800 font-semibold">{e.description} : <span
                className="text-purple-600"
                > ${e.amount.toFixed(2)}</span></span>
                <button onClick={() => removeExpense(e)}
                  className="bg-red-500 text-white px-3 py-1 shadow-md hover:bg-red-600 transition duration-200 focus:outline-none
                  focus:ring-2 focus:ring-red-500 cursor-pointer"
                  >Remove</button>
              </li>
            ))}
          </ul>
          <div className="text-center">
            <h2 className="text-2xl font-semibold text-purple-700">
              Total Expenses : {" "}
              <span className="text-purple-600">
                ${expenses.reduce((total, e) => total + e.amount, 0).toFixed(2)}
              </span>
            </h2>
          </div>
      </div>
    </div>
  )
}

export default ExpenceTracker;