import React from 'react'
import { useAppContext } from '../context/AppContext'

const SettingsPanel = ({ open, onClose }) => {
    const { model, setModel, temperature, setTemperature } = useAppContext()

    if (!open) return null

    return (
        <div className='fixed inset-0 z-50 flex items-center justify-center'>
            <div className='absolute inset-0 bg-black/40' onClick={onClose} />

            <div className='relative z-10 w-11/12 max-w-md p-6 bg-white dark:bg-[#0b1220] rounded-lg shadow-lg animate-fade-in'>
                <h3 className='text-lg font-semibold mb-3'>Settings</h3>

                <div className='mb-3'>
                    <label className='block text-sm text-gray-500 mb-1'>Model</label>
                    <select value={model} onChange={(e) => setModel(e.target.value)} className='w-full p-2 rounded border'>
                        <option className='text-black' value='gemma:2b'>gemma:2b</option>
                        <option className='text-black' value='gemma:7b'>gemma:7b</option>
                    </select>
                </div>

                <div className='mb-3'>
                    <label className='block text-sm text-gray-500 mb-1'>Temperature: {temperature}</label>
                    <input type='range' min='0' max='1' step='0.05' value={temperature} onChange={(e) => setTemperature(parseFloat(e.target.value))} className='w-full' />
                </div>

                <div className='flex justify-end gap-2'>
                    <button onClick={onClose} className='px-3 py-1 rounded-md bg-slate-100 dark:bg-white/6'>Close</button>
                </div>
            </div>
        </div>
    )
}

export default SettingsPanel
