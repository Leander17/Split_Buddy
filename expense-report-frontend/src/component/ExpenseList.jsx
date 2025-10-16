import { useState, useEffect } from 'react';
import axios from 'axios';

export default function ExpenseList({ month, year }) {
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchExpenses = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`http://localhost:5000/api/expenses?month=${month}&year=${year}`);
      setExpenses(res.data);
    } catch (error) {
      console.error('Error fetching expenses:', error);
    } finally {
      setLoading(false);
    }
  };

  const deleteExpense = async (id) => {
    if (window.confirm('Are you sure you want to delete this expense?')) {
      try {
        await axios.delete(`http://localhost:5000/api/expenses/${id}`);
        fetchExpenses();
      } catch (error) {
        console.error('Error deleting expense:', error);
      }
    }
  };

  useEffect(() => { 
    fetchExpenses(); 
  }, [month, year]);

  // Group expenses by date
  const groupedExpenses = expenses.reduce((groups, expense) => {
    const date = new Date(expense.date).toLocaleDateString('en-US', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
    
    if (!groups[date]) {
      groups[date] = [];
    }
    groups[date].push(expense);
    return groups;
  }, {});

  const formatAmount = (amount) => {
    return new Intl.NumberFormat('en-US').format(amount);
  };

  const formatTime = (dateString) => {
    return new Date(dateString).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-yellow-600"></div>
      </div>
    );
  }

  return (
    <div className="  px-2 sm:px-6">
      {/* Header */}
      <div className="mb-2 flex justify-between " >
        <h2 className="text-lg font-semibold text-gray-900">Expense History</h2>
        <p className="text-gray-600 mt-1">
          {new Date(year, month - 1).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
        </p>
      </div>

      {expenses.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-xl border border-gray-200">
          <div className="text-gray-400 text-6xl mb-4">💸</div>
          <h3 className="text-lg font-semibold text-gray-600 mb-2">No expenses found</h3>
          <p className="text-gray-500">No expenses recorded for this period.</p>
        </div>
      ) : (
        <div className="space-y-2">
          {Object.entries(groupedExpenses).map(([date, dayExpenses]) => (
            <div key={date} className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
              {/* Date Header */}
              <div className="bg-gradient-to-r from-gray-50 to-gray-100 px-2 py-4 border-b border-gray-200">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-semibold text-gray-800">{date}</h3>
                  <div className="text-sm text-gray-600 bg-white px-3 py-1 rounded-full border border-gray-300">
                    Daily Expenses: {formatAmount(dayExpenses.reduce((sum, exp) => sum + exp.amount, 0))}
                  </div>
                </div>
              </div>

              {/* Expenses List */}
              <div className="divide-y divide-gray-100">
                {dayExpenses.map((expense, index) => (
                  <div key={expense._id} className="p-2 hover:bg-gray-50 transition-colors duration-200">
                    <div className="flex justify-between items-start mb-1">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-1">
                          <h4 className="text-lg font-semibold text-gray-900">{expense.name || expense.description}</h4>
                          <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                            {formatTime(expense.date)}
                          </span>
                        </div>
                        
                        {/* Tags similar to your screenshot */}
                        <div className="flex flex-wrap gap-2 ">                        
                         
                          {expense.addedBy && (
                            <span className="text-xs bg-purple-50 text-purple-700 px-2 py-1 rounded border border-purple-200">
                              {expense.addedBy}
                            </span>
                          )}
                        </div>
                      </div>
                      
                      <div className="text-right ml-4">
                        <div className="text-lg font-bold text-red-600 mb-2">
                          -₹{formatAmount(expense.amount)}
                        </div>
                        <button
                          onClick={() => deleteExpense(expense._id)}
                          className="text-red-500 hover:text-red-700 hover:bg-red-50 px-3 py-1 rounded-lg text-sm font-medium transition-colors duration-200"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    </div>
                    
                    {expense.notes && (
                      <p className="text-sm text-gray-600 bg-gray-50 p-3 rounded-lg border border-gray-200">
                        {expense.notes}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}     
    </div>
  );
}