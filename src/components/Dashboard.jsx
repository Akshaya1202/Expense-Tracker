import Charts from './Charts'

export default function Dashboard({ expenses }) {
  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();

  const monthlySpend = expenses
    .filter((exp) => {
      const date = new Date(exp.date);
      return (
        date.getMonth() === currentMonth &&
        date.getFullYear() === currentYear
      );
    })
    .reduce((sum, exp) => sum + Number(exp.amount), 0);
      const total = expenses.reduce(
        (sum, expense) => sum + Number(expense.amount || 0),
        0
      );
    const count = expenses.length;
  
    return (
      <div className="mt-8">
        
        <h2 className="text-2xl font-semibold text-zinc-100 mb-6">
          Dashboard
        </h2>
  
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          
          <div className="bg-zinc-800 border border-zinc-700 rounded-2xl p-6">
            <p className="text-zinc-400 text-sm mb-2">
              Total Expenses
            </p>
            <h3 className="text-3xl font-bold text-white">
              ${total.toFixed(2)}
            </h3>
          </div>
  
          <div className="bg-zinc-800 border border-zinc-700 rounded-2xl p-6">
            <p className="text-zinc-400 text-sm mb-2">
              Transactions
            </p>
            <h3 className="text-3xl font-bold text-white">
              {count}
            </h3>
          </div>

          <div className="bg-zinc-800 p-4 rounded-xl border border-zinc-700">
            <p className="text-zinc-400 text-sm">This Month</p>
            <h2 className="text-xl font-bold text-indigo-400">
              ${monthlySpend.toFixed(2)}
            </h2>
          </div>
        </div>

        <div className="mt-6">
          <Charts expenses={expenses} />
        </div>
      </div>
    );
  }