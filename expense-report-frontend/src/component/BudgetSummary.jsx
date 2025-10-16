import { useState, useEffect } from 'react';
import axios from 'axios';

export default function BudgetSummary({ month, year }) {
  // Rename state fields to be more descriptive, assuming
  // totalIncome is what the image calls 'Income' and totalSpent is 'Expenses'.
  const [summary, setSummary] = useState({ 
    totalIncome: 0, 
    totalSpent: 0, 
    remaining: 0 
  });

  const fetchSummary = async () => {
    // Assuming the API returns data in the format: { totalIncome: X, totalSpent: Y, remaining: Z }
    const res = await axios.get(`http://localhost:5000/api/budget/${month}/${year}`);
    
    // You might need to adjust this line if the API response keys are different
    // e.g., if the API uses 'income', 'expenses', 'balance'.
    setSummary(res.data);
  };

  useEffect(() => { fetchSummary(); }, [month, year]);

  return (
    <div className="p-4 flex bg-yellow-500 text-black rounded-lg justify-around items-center h-20">            
      {/* Income Section (60,000 in image) 
      */}
      <div className="text-center">
        <p className='font-normal text-sm pb-1'>Income</p>
        <p className='block text-lg font-semibold'>₹{summary.totalBudget}</p>
      </div>
      
      <div className="h-full w-px bg-black opacity-30 mx-2"></div> {/* Separator */}

      {/* Expenses Section (3,000 in image) 
        Styled to look similar to the image's block structure
      */}
      <div className="text-center">
        <p className='font-normal text-sm pb-1'>Expenses</p>
        <p className='block text-lg font-semibold'>₹{summary.totalSpent}</p>
      </div>

      <div className="h-full w-px bg-black opacity-30 mx-2"></div> {/* Separator */}
      

      {/* Balance Section (57,000 in image) 
      */}
      <div className="text-center">
        <p className='font-normal text-sm pb-1'>Balance</p>
        <p className='block text-lg font-semibold'>₹{summary.remaining}</p>
      </div>
    </div>
  );
}