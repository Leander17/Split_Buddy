import { useState, useEffect } from 'react';
import axios from 'axios';
import toast, { Toaster } from 'react-hot-toast';

export default function MonthlyContribution() {
  const [name, setName] = useState('');
  const [amount, setAmount] = useState('');
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  // --- Edit modal state ---
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [editUser, setEditUser] = useState(null);
  const [editName, setEditName] = useState('');
  const [editAmount, setEditAmount] = useState('');
  const [isSavingEdit, setIsSavingEdit] = useState(false);

  // --- API Functions ---
  const fetchUsers = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/users');
      setUsers(res.data || []);
    } catch (error) {
      console.error("Error fetching users:", error);
      toast.error("Failed to fetch contributors.");
    }
  };

  const addUser = async () => {
    if (!name.trim() || !amount || Number(amount) <= 0) {
      toast.error("Please enter a valid name and positive amount.");
      return;
    }

    setIsLoading(true);
    try {
      await axios.post('http://localhost:5000/api/users', {
        name: name.trim(),
        monthlyContribution: Number(amount)
      });
      setName('');
      setAmount('');
      await fetchUsers();
      toast.success("Contributor added");
    } catch (error) {
      console.error("Error adding user:", error);
      toast.error("Failed to add contributor. Try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const openEditModal = (user) => {
    setEditUser(user);
    setEditName(user.name);
    setEditAmount(String(user.monthlyContribution));
    setIsEditOpen(true);
  };

  const closeEditModal = () => {
    setIsEditOpen(false);
    setEditUser(null);
    setEditName('');
    setEditAmount('');
  };

const saveEdit = async () => {
  if (!editName.trim() || !editAmount || Number(editAmount) <= 0) {
    toast.error("Please enter a valid name and positive amount.");
    return;
  }

  setIsSavingEdit(true);
  try {
    await axios.put(`http://localhost:5000/api/users/${editUser._id}`, {
      name: editName.trim(),
      monthlyContribution: Number(editAmount)
    });

    await fetchUsers(); // ✅ Reload fresh data
    toast.success("Contributor updated");
    closeEditModal();
  } catch (error) {
    console.error("Error updating user:", error);
    toast.error("Failed to update contributor");
  } finally {
    setIsSavingEdit(false);
  }
};

 const deleteUser = async (id) => {
  const ok = window.confirm("Are you sure you want to delete this contributor?");
  if (!ok) return;

  try {
    await axios.delete(`http://localhost:5000/api/users/${id}`);
    await fetchUsers(); // ✅ Reload fresh data
    toast.success("Contributor deleted");
  } catch (error) {
    console.error("Error deleting user:", error);
    toast.error("Failed to delete contributor");
  }
};

  // --- Initial Load ---
  useEffect(() => {
    fetchUsers();
  }, []);

  // --- Calculation ---
  const totalBudget = users.reduce((sum, u) => sum + Number(u.monthlyContribution || 0), 0);

  return (
    <div className="px-2 mb-14 sm:mb-8 sm:px-6">
      {/* react-hot-toast container */}
      <Toaster position="top-right" />

      <h2 className="text-lg font-semibold text-gray-900 pb-2">
        Budget Buddies
      </h2>

      {/* Add Contributor Card */}
      <div className="p-2 bg-gray-50 rounded-lg border border-gray-200 mb-1">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <input
            placeholder="Contributor Name"
            value={name}
            onChange={e => setName(e.target.value)}
            className="flex-grow p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 transition"
          />

          <input
            placeholder="Amount (e.g., 100)"
            value={amount}
            onChange={e => setAmount(e.target.value)}
            type="number"
            min="0"
            step="0.01"
            className="w-full sm:w-40 p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 transition"
          />

          <button
            onClick={addUser}
            disabled={isLoading}
            className="w-full sm:w-auto bg-blue-600 text-white font-semibold py-2 px-5 rounded-md hover:bg-blue-700 transition duration-150 ease-in-out shadow-md disabled:bg-gray-400"
          >
            {isLoading ? 'Adding...' : 'Add Contributor'}
          </button>
        </div>
      </div>

      {/* Contributors list area - scrollable */}
      <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
        <div className="flex items-center justify-between p-2 border-b border-gray-100">
          <h3 className="text-base font-semibold text-gray-700">Current Contributions</h3>
          <span className="text-sm text-gray-500">{users.length} contributors</span>
        </div>

        {/* Scrollable list - set a responsive max height */}
        <div className="max-h-[28vh] sm:max-h-[40vh] overflow-y-auto">
          <ul className="divide-y divide-gray-100">
            {users.map(u => (
              <li key={u._id} className="flex flex-row sm:flex-row sm:items-center  justify-between p-2 hover:bg-gray-50 transition">
                <div className="flex items-center gap-2">
                  {/* Avatar / initial circle */}
                  <div className="h-10 w-10 rounded-full bg-blue-500 flex items-center justify-center text-white font-semibold">
                    {u.name ? u.name.charAt(0).toUpperCase() : '?'}
                  </div>

                  <div>
                    <div className="text-gray-800 font-medium">{u.name}</div>
                    <div className="text-sm text-gray-500">Monthly: ₹{Number(u.monthlyContribution).toFixed(2)}</div>
                  </div>
                </div>

                <div className="mt-3 sm:mt-0 flex items-center gap-1">
                  <button
                    onClick={() => openEditModal(u)}
                    className="flex items-center gap-2 px-2 py-1 rounded-md border border-gray-300 hover:bg-gray-50 transition"
                    aria-label={`Edit ${u.name}`}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536M4 20h4.586a1 1 0 00.707-.293l9.914-9.914a1 1 0 000-1.414L17.121 4.121a1 1 0 00-1.414 0L5.793 14.036A1 1 0 005.5 14.5V19a1 1 0 001 1z" /></svg>
                   
                  </button>

                  <button
                    onClick={() => deleteUser(u._id)}
                    className="flex items-center gap-2 px-2 py-1 rounded-md border border-red-200 hover:bg-red-50 transition"
                    aria-label={`Delete ${u.name}`}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6M9 7V4a1 1 0 011-1h4a1 1 0 011 1v3" /></svg>
                  
                  </button>
                </div>
              </li>
            ))}

            {users.length === 0 && (
              <li className="p-6 text-center text-gray-500 italic">No contributors added yet.</li>
            )}
          </ul>
        </div>
      </div>

      {/* Fixed Footer: Total Amount */}
      {/* This footer is fixed above a typical mobile bottom nav (approx 4rem). Adjust bottom spacing if your nav height differs. */}
      <div className="fixed sm:mt-10 left-0 right-0 bottom-16 sm:static sm:bottom-auto z-50">
        <div className=" px-4 sm:p-4">
          <div className="bg-white border-t border-gray-300  shadow-lg">            
              <div className='flex py-2 justify-between'>
                <p className="text-sm text-gray-600">Total Monthly Budget</p>
                <p className="text-2xl font-bold text-gray-800">₹{totalBudget.toFixed(2)}</p>                        
            </div>
          </div>
        </div>
      </div>

      {/* ---------------- Edit Modal (Simple & Clean) ---------------- */}
      {isEditOpen && (
        <div
          className="fixed inset-0 z-60 flex items-center justify-center"
          role="dialog"
          aria-modal="true"
        >
          {/* backdrop */}
          <div
            className="absolute inset-0 bg-black opacity-40"
            onClick={closeEditModal}
          />

          {/* modal box */}
          <div className="relative bg-white w-full max-w-md mx-4 rounded-lg shadow-xl z-70">
            <div className="p-4 border-b border-gray-100 flex items-center justify-between">
              <h4 className="text-lg font-semibold text-gray-800">Edit Contributor</h4>
              <button onClick={closeEditModal} className="text-gray-500 hover:text-gray-700">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>

            <div className="p-4 space-y-3">
              <label className="block">
                <span className="text-sm text-gray-600">Name</span>
                <input
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 p-2"
                />
              </label>

              <label className="block">
                <span className="text-sm text-gray-600">Monthly Contribution (₹)</span>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={editAmount}
                  onChange={(e) => setEditAmount(e.target.value)}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 p-2"
                />
              </label>
            </div>

            <div className="p-4 border-t border-gray-100 flex justify-end gap-2">
              <button
                onClick={closeEditModal}
                className="px-4 py-2 rounded-md border border-gray-200 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={saveEdit}
                disabled={isSavingEdit}
                className="px-4 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700 disabled:bg-gray-400"
              >
                {isSavingEdit ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
