import React from 'react'
import { useAppContext } from '../context/AppContext'
import { dummyPlans } from '../assets/assets'

const Credit = () => {
  const { user } = useAppContext()

  return (
    <main className='flex-1 min-h-screen px-6 py-8 md:px-12 lg:px-16 bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100'>
      <div className='mx-auto max-w-6xl'>
        <section className='overflow-hidden rounded-4xl border border-slate-200 bg-white/95 p-8 shadow-xl shadow-slate-200/20 dark:border-white/10 dark:bg-slate-900/90 dark:shadow-black/20'>
          <div className='grid gap-8 lg:grid-cols-[1.2fr_0.8fr]'>
            <div className='space-y-6'>
              <p className='text-sm uppercase tracking-[0.3em] text-indigo-600 dark:text-indigo-300'>Your Credits</p>
              <h1 className='text-4xl font-semibold sm:text-5xl'>Power your next AI generation</h1>
              <p className='max-w-2xl text-base leading-7 text-slate-700 dark:text-slate-300'>
                Credits let you create more images and text with the AI assistant. Choose the plan that fits your workflow and keep generating without interruption.
              </p>
            </div>
            <div className='rounded-[1.8rem] border border-slate-200 bg-slate-50 p-6 shadow-sm shadow-slate-200/40 dark:border-white/10 dark:bg-slate-950/70 dark:shadow-black/15'>
              <p className='text-sm uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400'>Current balance</p>
              <p className='mt-4 text-5xl font-semibold text-slate-900 dark:text-white'>{user?.credits ?? 0}</p>
              <p className='mt-3 text-sm text-slate-600 dark:text-slate-400'>Credits available for text and image generation.</p>
            </div>
          </div>
        </section>

        <section className='mt-10'>
          <div className='mb-6 flex flex-col gap-3 md:flex-row md:items-end md:justify-between'>
            <div>
              <p className='text-sm text-indigo-600 dark:text-indigo-300 uppercase tracking-[0.2em]'>Plans</p>
              <h2 className='mt-2 text-3xl font-semibold'>Choose the right bundle</h2>
            </div>
            <p className='max-w-xl text-sm text-slate-600 dark:text-slate-400'>
              Pick a credit package to unlock faster results, bigger batches, and premium model access.
            </p>
          </div>

          <div className='grid gap-6 lg:grid-cols-3'>
            {dummyPlans.map((plan) => (
              <article key={plan._id} className='rounded-[1.8rem] border border-slate-200 bg-white p-6 shadow-sm shadow-slate-200/60 transition hover:-translate-y-1 hover:shadow-xl dark:border-white/10 dark:bg-slate-900/85 dark:shadow-black/10'>
                <div className='mb-5 flex items-center justify-between gap-3'>
                  <div>
                    <p className='text-xl font-semibold text-slate-900 dark:text-white'>{plan.name}</p>
                    <p className='mt-1 text-sm text-slate-500 dark:text-slate-400'>{plan.credits} credits</p>
                  </div>
                  <span className='rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-200'>
                    ${plan.price}
                  </span>
                </div>
                <ul className='space-y-3 text-sm text-slate-600 dark:text-slate-300'>
                  {plan.features.map((feature) => (
                    <li key={feature} className='rounded-2xl bg-slate-50 p-3 dark:bg-white/5'>{feature}</li>
                  ))}
                </ul>
                <button className='mt-8 w-full rounded-2xl bg-linear-to-r from-violet-600 to-cyan-500 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-cyan-500/20 transition hover:opacity-95'>
                  Buy now
                </button>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}

export default Credit
