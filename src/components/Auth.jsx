import { useState } from 'react'
import { supabase } from '../../supaBaseClient'

export default function Auth() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isLogin, setIsLogin] = useState(true)
  const [loading, setLoading] = useState(false)

  async function handleAuth(e) {
    e.preventDefault()

    setLoading(true)

    try {
      if (isLogin) {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        })

        if (error) throw error
      } else {
        const { error } = await supabase.auth.signUp({
          email,
          password,
        })

        if (error) throw error

        alert('Check your email for verification')
      }
    } catch (err) {
      alert(err.message)
    }

    setLoading(false)
  }

  return (
    <div className="max-w-md mx-auto mt-20 bg-zinc-900 p-6 rounded-xl">
      <h1 className="text-2xl font-bold mb-6">
        {isLogin ? 'Login' : 'Sign Up'}
      </h1>

      <form onSubmit={handleAuth} className="space-y-4">
        <input
          type="email"
          placeholder="Email"
          className="w-full p-3 rounded bg-zinc-800"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full p-3 rounded bg-zinc-800"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-white text-black py-3 rounded font-semibold"
        >
          {loading
            ? 'Loading...'
            : isLogin
            ? 'Login'
            : 'Create Account'}
        </button>
      </form>

      <button
        onClick={() => setIsLogin(!isLogin)}
        className="mt-4 text-sm text-zinc-400"
      >
        {isLogin
          ? 'Need an account? Sign Up'
          : 'Already have an account? Login'}
      </button>
    </div>
  )
}