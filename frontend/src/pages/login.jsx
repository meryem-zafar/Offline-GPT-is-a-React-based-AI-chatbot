import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAppContext } from '../context/AppContext'
import { dummyUserData } from '../assets/assets'

const Login = () => {
  const { user, setUser } = useAppContext()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [status, setStatus] = useState('')

  useEffect(() => {
    if (user) {
      setStatus(`Signed in as ${user.name}`)
    }
  }, [user])

  const handleSubmit = (event) => {
    event.preventDefault()
    setUser(dummyUserData)
    setStatus(`Signed in as ${dummyUserData.name}`)
    setTimeout(() => navigate('/'), 400)
  }

  const handleDemo = () => {
    setUser(dummyUserData)
    setStatus('Demo login active')
    setTimeout(() => navigate('/'), 400)
  }

  return (
    <main className='flex min-h-screen items-center justify-center bg-slate-950 px-6 py-10 text-slate-100'>
      <div className='w-full max-w-4xl overflow-hidden rounded-[2rem] border border-white/10 bg-slate-900/95 shadow-2xl shadow-black/30'>
        <div className='grid gap-6 md:grid-cols-[1.2fr_0.8fr]'>
          <div className='p-8 sm:p-10'>
            <p className='text-sm uppercase tracking-[0.3em] text-indigo-300'>Welcome Back</p>
            <h1 className='mt-4 text-4xl font-semibold text-white sm:text-5xl'>Login to access your AI workspace</h1>
            <p className='mt-4 text-sm leading-7 text-slate-400'>Use your email and password to continue. The demo account loads instantly for testing and preview.</p>

            <div className='mt-8 rounded-[1.5rem] border border-slate-700/80 bg-slate-950/80 p-6'>
              <p className='text-sm uppercase tracking-[0.2em] text-slate-400'>Demo account details</p>
              <div className='mt-4 space-y-2 text-sm text-slate-200'>
                <p>Email: admin@example.com</p>
                <p>Password: demo1234</p>
              </div>
            </div>
          </div>

          <div className='p-8 sm:p-10 bg-slate-800/90'>
            <form onSubmit={handleSubmit} className='space-y-6'>
              <label className='block'>
                <span className='text-sm text-slate-300'>Email</span>
                <input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  type='email'
                  placeholder='admin@example.com'
                  className='mt-3 w-full rounded-3xl border border-slate-700/80 bg-slate-950/90 px-4 py-3 text-slate-100 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20'
                />
              </label>
              <label className='block'>
                <span className='text-sm text-slate-300'>Password</span>
                <input
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  type='password'
                  placeholder='••••••••'
                  className='mt-3 w-full rounded-3xl border border-slate-700/80 bg-slate-950/90 px-4 py-3 text-slate-100 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20'
                />
              </label>

              <button className='w-full rounded-3xl bg-linear-to-r from-violet-500 to-cyan-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-500/20 transition hover:opacity-95'>
                Sign in
              </button>
              <button
                type='button'
                onClick={handleDemo}
                className='w-full rounded-3xl border border-slate-700/80 bg-slate-900/90 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:bg-slate-800'
              >
                Demo login
              </button>
              {status && <p className='text-center text-sm text-emerald-300'>{status}</p>}
            </form>
          </div>
        </div>
      </div>
    </main>
  )
}

export default Login
