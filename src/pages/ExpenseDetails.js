import React from 'react'

function ExpenseDetails( { incomeAmt, expenseAmt }){
    return(
        <div>
            <div>Your balance is {incomeAmt - expenseAmt}</div>
            <div class className='amounts-container'>
                Income
                <span className='income-amount'>{ incomeAmt }</span>
                Expense
                <span className='expense-amount'>{ expenseAmt }</span>
             

            </div>
        </div>
    )
}
export default ExpenseDetails;