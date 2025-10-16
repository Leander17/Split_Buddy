import { useState, useEffect } from 'react';
import axios from 'axios';

export default function AddExpense({ onAdd }) {
  // State for expense data
  const [name, setName] = useState('');
  const [amount, setAmount] = useState('');
  const [addedBy, setAddedBy] = useState(''); // Holds the selected user's name/ID

  // State for user data
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // --- Fetch Users Logic ---
  const fetchUsers = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/users');
      setUsers(res.data);
      if (res.data.length > 0) {
        // Automatically select the first user as a default
        setAddedBy(res.data[0].username || res.data[0].name);
      }
    } catch (error) {
      console.error("Error fetching users:", error);
      // Handle error, maybe set an error state
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // --- Add Expense Logic ---
  const addExpense = async () => {
    if (!name || !amount || !addedBy) {
      alert("Please fill in all fields.");
      return;
    }

    try {
      await axios.post('http://localhost:5000/api/expenses', {
        name,
        amount: Number(amount),
        addedBy
      });
      // Clear form fields
      setName('');
      setAmount('');
      // Note: We keep the `addedBy` selected unless you want to reset it.

      // Notify parent component of successful addition
      onAdd();
    } catch (error) {
      console.error("Error adding expense:", error);
      alert("Failed to add expense. Please try again.");
    }
  };

  // --- Render UI ---
  return (
    <div className="  px-2 sm:px-6">
      {/* Header */}
      <div className="mb-2 flex justify-between " >
        <h2 className="text-lg font-semibold text-gray-900">Add Expense</h2>
      </div>
      <div className="space-y-2">
        {/* Added By Dropdown (Select) */}
        <label htmlFor="addedBySelect" className="block text-sm font-medium text-gray-700">
          Added By:
        </label>
        {isLoading ? (
          <div className="p-3 text-gray-500">Loading users...</div>
        ) : users.length === 0 ? (
          <div className="p-3 text-red-500">No users found.</div>
        ) : (
          <select
            id="addedBySelect"
            value={addedBy}
            onChange={e => setAddedBy(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-md bg-white focus:ring-blue-500 focus:border-blue-500 transition duration-150 ease-in-out appearance-none cursor-pointer"
          >
            {/* The value for each option should be the unique identifier for the user (name or ID) */}
            {users.map(user => (
              <option
                key={user.id || user.username}
                value={user.username || user.name}
              >
                {user.username || user.name}
              </option>
            ))}
          </select>
        )}

        {/* Expense Name Input */}
        <input
          placeholder="Expense Name (e.g., Groceries, Rent)"
          value={name}
          onChange={e => setName(e.target.value)}
          className="w-full p-3 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 transition duration-150 ease-in-out"
        />

        {/* Amount Input */}
        <input
          placeholder="Amount (e.g., 50.00)"
          value={amount}
          onChange={e => setAmount(e.target.value)}
          type="number"
          step="0.01" // Ensures two decimal places can be entered
          className="w-full p-3 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 transition duration-150 ease-in-out"
        />


      </div>

      {/* Button */}
      <button
        onClick={addExpense}
        disabled={isLoading || users.length === 0}
        className="mt-6 w-full bg-blue-600 text-white font-semibold py-3 px-4 rounded-md hover:bg-blue-700 transition duration-150 ease-in-out shadow-md disabled:bg-gray-400"
      >
        Add Expense
      </button>
    </div>
  );
}