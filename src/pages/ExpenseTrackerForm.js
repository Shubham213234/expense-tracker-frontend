import React, { useState } from "react";
import { handleError } from "../utils";


    function ExpenseTrackerForm({ addExpense }){
    const[expenseInfo, setExpenseInfo] = useState({ text: '',amount:'' });
     
    const handleChange = (e) => {
        const { name, value } = e.target;
        console.log(name, value);
        const copyExpenseInfo = { ...expenseInfo };
        copyExpenseInfo[name] = value;
        setExpenseInfo(copyExpenseInfo);
    }
    const handleExpense =(e)=>{
        e.preventDefault();
        const text = expenseInfo.text.trim();
        const amountNum = Number(expenseInfo.amount);
        if(!text || Number.isNaN(amountNum)){
            handleError('Please enter description and valid amount');
            return;
        }
        addExpense({ text, amount: amountNum });
        setExpenseInfo({ text:'', amount:'' });
    }
    return (
       <div className='container expense-form'>
                   <h1>Add Expense</h1>
                   <form onSubmit={handleExpense}>
                       <div>
                           <label htmlFor='text'>Description</label>
                           <input
                               onChange={handleChange}
                               type='text'
                               name='text'
                               placeholder='Enter your expense description...'
                               value={expenseInfo.text}
                           />
                       </div>
                       <div>
                           <label htmlFor='amount'>Amount</label>
                           <input
                               onChange={ handleChange }
                               type='number'
                               name='amount'
                               placeholder='Enter your expense (-ve) or income (+ve) amount...'
                               value={expenseInfo.amount}
                           />
                       </div>
                       <button type='submit'>Add Expense</button>
                   </form>
               </div>
    )
    
}
export default ExpenseTrackerForm
