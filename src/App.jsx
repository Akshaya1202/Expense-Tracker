import { useState, useEffect } from 'react'
import Header from './components/Header'
import AddExpense from './components/AddExpense'
import AllExpenses from './components/AllExpenses'
import Dashboard from './components/Dashboard'
import Auth from './components/Auth'
import { Routes, Route } from 'react-router-dom'
import { supabase } from '../supaBaseClient'
function App() {

  const [session, setSession] = useState(null)

  const [expenses, setExpenses] = useState([])
  const totalExpenses = expenses.reduce(
    (sum, expense) => sum + Number(expense.amount || 0),
    0
  )

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session)
    })
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session)
    })

    return () => subscription.unsubscribe()
  }, [])

  useEffect(() => {
    if (session) {
      fetchExpenses()
      return
    }

    setExpenses([])
  }, [session])

  async function addExpense(expense) {
    const user = session?.user

    if (!user) {
      return { ok: false, message: 'You must be logged in.' }
    }

    const { data, error } = await supabase
      .from("expenses")
      .insert([
        {
          description: expense.description,
          category: expense.category,
          date: expense.date,
          amount: expense.amount,
          user_id: user.id,
        },
      ])
      .select()

    if (error) {
      console.error(error)
      return { ok: false, message: error.message ?? 'Failed to add expense.' }
    }

    setExpenses((prev) => [data[0], ...prev])
    return { ok: true }
  }

  async function deleteExpense(id) {
    const { error } = await supabase
      .from("expenses")
      .delete()
      .eq("id", id);
  
    if (error) {
      console.error(error);
      return;
    }
  
    setExpenses((prev) =>
      prev.filter((expense) => expense.id !== id)
    );
  }

  async function fetchExpenses() {
    if (!session?.user) return;
  
    const { data, error } = await supabase
      .from("expenses")
      .select("*")
      .eq("user_id", session.user.id)
      .order("created_at", { ascending: false });
  
    if (error) {
      console.error(error);
      return;
    }
  
    setExpenses(data);
  }

  async function handleLogout() {
    const shouldLogout = window.confirm('Are you sure you want to logout?')
    if (!shouldLogout) return

    await supabase.auth.signOut()
  }

  if (!session) {
    return <Auth />
  }

  return (
    <div className="max-w-5xl mx-auto px-6 py-6">
      <div className="flex justify-between items-center mb-6">
        <Header
          handleLogout={handleLogout}
          totalExpenses={totalExpenses}
        />
      </div>

      <Routes>
        <Route
          path="/"
          element={<Dashboard expenses={expenses} />}
        />

        <Route
          path="/all"
          element={
            <AllExpenses
              expenses={expenses}
              onDeleteExpense={deleteExpense}
            />
          }
        />

        <Route
          path="/add"
          element={
            <AddExpense onAddExpense={addExpense} />
          }
        />
      </Routes>
    </div>
  )
}

export default App