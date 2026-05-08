import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AddExpense({ onAddExpense }) {
  const navigate = useNavigate();
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");

  async function formAction(formData) {
    const expense = {
      amount: formData.get("amount"),
      category: formData.get("category"),
      description: formData.get("description"),
      date: formData.get("date"),
    };
    setStatus("");
    setError("");

    const result = await onAddExpense(expense);

    if (result?.ok) {
      setStatus("Expense added successfully!");
      return;
    }

    setError(result?.message ?? "Failed to add expense.");
  }

  return (
    <div className="mt-8 flex justify-center">
      <div className="w-full max-w-2xl">
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-2 text-zinc-400 hover:text-zinc-200 mb-4"
        >
          ← Back to Dashboard
        </button>

        <div className="mb-6">
          <h2 className="text-3xl font-bold text-zinc-100">
            Add Expense
          </h2>
          <p className="text-zinc-400 text-sm">
            Fill in the details of your expense
          </p>
        </div>

        <div className="bg-zinc-800 border border-zinc-700 rounded-2xl p-6 shadow-lg">
          
          <h3 className="text-xl font-semibold text-zinc-100">
            Expense Details
          </h3>
          <p className="text-zinc-400 text-sm mt-1 mb-5">
            Fill in the information about your expense
          </p>

          <form action={formAction} className="space-y-4">
            
            <div>
              <label className="block text-sm mb-1 text-zinc-300">
                Amount *
              </label>
              <input
                name="amount"
                type="number"
                step="0.1"
                placeholder="$ 0.00"
                required
                className="w-full px-4 py-2 rounded-lg bg-zinc-700 border border-zinc-600 text-zinc-100 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="block text-sm mb-1 text-zinc-300">
                Category *
              </label>
              <select
                name="category"
                required
                className="w-full px-4 py-2 rounded-lg bg-zinc-700 border border-zinc-600 text-zinc-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="">Select a category</option>
                <option value="food">Food</option>
                <option value="travel">Travel</option>
                <option value="shopping">Shopping</option>
              </select>
            </div>

            <div>
              <label className="block text-sm mb-1 text-zinc-300">
                Description *
              </label>
              <textarea
                name="description"
                placeholder="What did you spend on?"
                required
                className="w-full px-4 py-2 rounded-lg bg-zinc-700 border border-zinc-600 text-zinc-100 placeholder-zinc-400 min-h-[80px] focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="block text-sm mb-1 text-zinc-300">
                Date *
              </label>
              <input
                name="date"
                type="date"
                required
                className="w-full px-4 py-2 rounded-lg bg-zinc-700 border border-zinc-600 text-zinc-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                type="submit"
                className="flex-1 bg-indigo-600 hover:bg-indigo-500 text-white py-2 rounded-lg font-medium transition"
              >
                Add Expense
              </button>

              <button
                type="button"
                className="px-4 py-2 rounded-lg border border-zinc-600 text-zinc-300 hover:bg-zinc-700 transition"
              >
                Cancel
              </button>
            </div>
          </form>

          {status && (
            <p className="text-green-400 text-sm mt-4">{status}</p>
          )}
          {error && (
            <p className="text-red-400 text-sm mt-2">{error}</p>
          )}
        </div>
      </div>
    </div>
  );
}