import { Link } from "react-router-dom";
import { useState } from "react";

export default function AllExpenses({ expenses = [], onDeleteExpense }) {
    const [selectedCategory, setSelectedCategory] = useState("all");
    const filteredExpenses =
      selectedCategory === "all"
        ? expenses
        : expenses.filter((exp) => exp.category === selectedCategory);
    const total = filteredExpenses.reduce((sum, exp) => sum + Number(exp.amount), 0);

    return (
      <div className="min-h-screen px-6 py-8">
        
        <div className="max-w-4xl mx-auto mb-6">
          <h1 className="text-2xl font-semibold text-zinc-100">
            All Expenses
          </h1>
          <p className="text-zinc-400 mt-1">
            View and manage your expense history
          </p>
        </div>
  
        <div className="max-w-4xl mx-auto bg-zinc-800 border border-zinc-700 rounded-2xl p-6 shadow-lg">
          
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-medium text-zinc-100">
                Expense History
              </h2>
              <p className="text-sm text-zinc-400 mt-1">
                {filteredExpenses.length} expenses • Total: ${total.toFixed(2)}
              </p>
            </div>
  
            <Link to='/add' className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-lg text-sm font-medium transition">
              Add Expense
            </Link>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="bg-zinc-700 border border-zinc-600 text-zinc-100 px-3 py-2 rounded-lg text-sm"
            >
              <option value="all">All Categories</option>
              <option value="food">Food</option>
              <option value="travel">Travel</option>
              <option value="shopping">Shopping</option>
            </select>
          </div>
  
          {expenses.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-zinc-400 mb-4">
                No expenses yet. Start tracking your spending!
              </p>
  
              <Link to='/add' className="bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2 rounded-lg text-sm font-medium transition">
                Add Your First Expense
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredExpenses.map((exp) => (
                <div
                  key={exp.id}
                  className="flex items-center justify-between bg-zinc-700 border border-zinc-600 rounded-lg px-4 py-3"
                >
                  {/* Left */}
                  <div>
                    <p className="text-zinc-100 font-medium">
                      {exp.description}
                    </p>
                    <p className="text-zinc-400 text-sm">
                      {exp.category} • {exp.date}
                    </p>
                  </div>

                  {/* Right */}
                  <div className="flex items-center gap-4">
                    <p className="text-zinc-100 font-semibold">
                      ${Number(exp.amount).toFixed(2)}
                    </p>

                    <button
                      onClick={() => onDeleteExpense(exp.id)}
                      className="text-red-400 hover:text-red-300 text-sm"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }