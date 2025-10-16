import { useState } from "react";
import MonthlyContribution from "./component/MonthlyContribution";
import AddExpense from "./component/AddExpense";
import BudgetSummary from "./Component/BudgetSummary";
import ExpenseList from "./component/ExpenseList";
import Navbar from "./component/Navbar";

// Define an object to map component keys to their actual component elements
const componentMap = {
  home: {
    name: "Home",
    Component: BudgetSummary,
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth="1.5"
        stroke="currentColor"
        className="w-6 h-6"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25"
        />
      </svg>
    ),
  },
  list: { name: "Transactions", Component: ExpenseList, icon: (
<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
  <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 12c0-1.232-.046-2.453-.138-3.662a4.006 4.006 0 0 0-3.7-3.7 48.678 48.678 0 0 0-7.324 0 4.006 4.006 0 0 0-3.7 3.7c-.017.22-.032.441-.046.662M19.5 12l3-3m-3 3-3-3m-12 3c0 1.232.046 2.453.138 3.662a4.006 4.006 0 0 0 3.7 3.7 48.656 48.656 0 0 0 7.324 0 4.006 4.006 0 0 0 3.7-3.7c.017-.22.032-.441.046-.662M4.5 12l3 3m-3-3-3 3" />
</svg>

) },
  expense: { name: "Expense", Component: AddExpense, icon: <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15 8.25H9m6 3H9m3 6-3-3h1.5a3 3 0 1 0 0-6M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
</svg> },
  monthly: { name: "Contributors", Component: MonthlyContribution, icon: (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
  <path stroke-linecap="round" stroke-linejoin="round" d="M17.982 18.725A7.488 7.488 0 0 0 12 15.75a7.488 7.488 0 0 0-5.982 2.975m11.963 0a9 9 0 1 0-11.963 0m11.963 0A8.966 8.966 0 0 1 12 21a8.966 8.966 0 0 1-5.982-2.275M15 9.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
</svg>
) },
};


export default function App() {
  const today = new Date();
  // New state to hold the Date object for the currently selected month/year
  const [selectedDate, setSelectedDate] = useState(today); 
  const [refresh, setRefresh] = useState(false);
  const [activeComponent, setActiveComponent] = useState('home');

  // Derive month and year from selectedDate for components
  const month = selectedDate.getMonth() + 1;
  const year = selectedDate.getFullYear();

  const handleRefresh = () => {
    setRefresh(!refresh);
  };

  // Function to handle date change from the date picker
  const handleDateChange = (date) => {
      setSelectedDate(date);
      handleRefresh(); // Also trigger a refresh when the date changes
  };

  // Helper to format the current date selection for display
  const formatDateDisplay = (date) => {
    return date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  };


  // Get the current active component's info
  const activeName = componentMap[activeComponent].name;

  // Props to pass to the components that need month/year/refresh
  const sharedProps = { month, year, key: refresh };
  const listProps = { month, year, key: refresh + "-list" }; // Separate key for list

  // Helper to render the currently active component with specific props
  const renderActiveComponent = () => {
    const ActiveComp = componentMap[activeComponent].Component; // Defined here for clarity
    switch (activeComponent) {
      case 'monthly':
        return <ActiveComp />;
      case 'expense':
        return <ActiveComp onAdd={handleRefresh} />;
      case 'home':
      // 'summary' case removed as it's not defined in componentMap but good for robustness
      // case 'summary': 
        return <ActiveComp {...sharedProps} />;
      case 'list':
        return <ActiveComp {...listProps} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-white font-sans p-0 pb-20 sm:pb-4">

      {/* Header and Title */}
      <Navbar/>     
      
      {/* Main Content Area - Active Component */}
      <main className="p-2 sm:p-6">
        <div className=" md:after:p-6   md:mb-4 md:mx-4  ">
          {renderActiveComponent()}
        </div>
      </main>

      {/* Mobile-Friendly Navigation Menu (Fixed Bottom Bar) */}
      <nav className="fixed bottom-0 left-0 right-0 bg-black border-t border-slate-200 shadow-2xl z-100">
        <div className="flex justify-around items-center h-16">
          {Object.keys(componentMap).map((key) => {
            const item = componentMap[key];
            const isActive = activeComponent === key;
            return (
              <button
                key={key}
                onClick={() => setActiveComponent(key)}
                className={`flex flex-col items-center p-2 text-xs font-semibold transition duration-200 ease-in-out w-1/5
                  ${isActive
                    ? 'text-white pt-3 -mt-1'
                    : 'text-slate-500 hover:text-yellow-500'
                  }`}
              >
                <span className={`text-xl ${isActive ? 'scale-110' : ''}`}>{item.icon}</span>
                <span className="mt-1">{item.name}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}