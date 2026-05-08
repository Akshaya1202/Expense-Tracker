import { Link } from 'react-router-dom'

export default function Header({ handleLogout, totalExpenses = 0 }) {
  return (
    <header className="flex items-center justify-between w-full">

      {/* LEFT */}
      <div className="flex items-center gap-10">

        <div className="flex flex-col gap-1">
          <h1 className="text-3xl font-bold">
            Expense tracker
          </h1>

          <span className="text-zinc-400 text-sm">
            Total expenses: ${totalExpenses.toFixed(2)}
          </span>
        </div>

        <nav className="flex items-center gap-6">
          <Link to="/">Dashboard</Link>

          <Link to="/add">
            Add Expense
          </Link>

          <Link to="/all">
            All Expenses
          </Link>
        </nav>

      </div>

      {/* RIGHT */}
      <button
        onClick={handleLogout}
        className="
          bg-red-500
          hover:bg-red-600
          transition
          px-5
          py-2
          rounded-lg
          font-medium
        "
      >
        Logout
      </button>

    </header>
  )
}