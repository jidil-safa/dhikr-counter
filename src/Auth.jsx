import { useState } from 'react'
import supabase from './supabaseClient'

function Auth() {
  const [isLogin, setIsLogin] = useState(true)
  const [email, setEmail] = useState('')
const [password, setPassword] = useState('')

async function handleSubmit(e) {
  e.preventDefault()

  if (isLogin) {
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (error) {
      alert(error.message)
    } else {
      alert('Login successful!')
    }
  } else {
    const { error } = await supabase.auth.signUp({
      email,
      password,
    })

    if (error) {
      alert(error.message)
    } else {
      alert('Registration successful! Check your email if confirmation is required.')
    }
  }
}

  return (
    <div>
      
  <h1>{isLogin ? 'Welcome Back' : 'Create Account'}</h1>

  <p>
    {isLogin
      ? 'Login to your Dhikr Counter'
      : 'Sign up to start your Dhikr journey'}
  </p>

  <form onSubmit={handleSubmit}>
    <input
  type="email"
  placeholder="Email address"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
/>

    <input
  type="password"
  placeholder="Password"
  value={password}
  onChange={(e) => setPassword(e.target.value)}
/>

    <button type="submit">
      {isLogin ? 'Login' : 'Sign Up'}
    </button>
  </form>

  <p>
  {isLogin
    ? "Don't have an account?"
    : 'Already have an account?'}

  <button
    type="button"
    onClick={() => setIsLogin(!isLogin)}
  >
    {isLogin ? 'Sign Up' : 'Login'}
  </button>
</p>

    </div>
  )
}

export default Auth