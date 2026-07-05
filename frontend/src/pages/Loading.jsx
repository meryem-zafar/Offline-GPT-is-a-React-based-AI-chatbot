import React from 'react'

const Loading = () => {
  return (
    <main className='flex min-h-screen items-center justify-center bg-slate-950 px-6 py-10 text-slate-100'>
      <div className='relative w-full max-w-3xl overflow-hidden rounded-4xl border border-white/10 bg-slate-900/95 p-10 text-center shadow-2xl shadow-black/30'>
        <div className='absolute inset-x-0 top-0 h-32 bg-linear-to-b from-violet-500/20 to-transparent' />
        <p className='text-sm uppercase tracking-[0.3em] text-violet-300'>Loading</p>
        <h1 className='mt-4 text-4xl font-semibold text-white sm:text-5xl'>Preparing your AI experience</h1>
        <p className='mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-400'>The assistant is generating the best response and loading assets. This should take only a few seconds.</p>
        <div className='mt-10 flex items-center justify-center gap-4 loader'>
          <div className='loader-dot bg-violet-400' />
          <div className='loader-dot bg-indigo-400' />
          <div className='loader-dot bg-sky-400' />
        </div>
      </div>
    </main>
  )
}

export default Loading
