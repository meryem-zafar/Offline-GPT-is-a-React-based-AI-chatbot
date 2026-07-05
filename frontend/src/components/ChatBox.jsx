import React, { useEffect, useState, useRef } from 'react'
import { useAppContext } from '../context/AppContext'
import logo from '../assets/logo_m.png'
import Message from './Message'
import { assets } from '../assets/assets'

const ChatBox = ({ setIsMenuOpen }) => {

    const { selectedChat, setChats, model, setModel, temperature, setTemperature } = useAppContext()

    const [messages, setMessages] = useState([])
    const [prompt, setPrompt] = useState('')
    const [mode, setMode] = useState('text')
    const [loading, setLoading] = useState(false)
    const [recording, setRecording] = useState(false)
    const [mediaRecorder, setMediaRecorder] = useState(null)
    
    const [showAdvanced, setShowAdvanced] = useState(false)
    const textareaRef = useRef(null)

    useEffect(() => {
        setMessages(selectedChat?.messages || [])
    }, [selectedChat])

    const safeAddMessage = (message) => {
        setMessages(prev => [...prev, message])

        if (selectedChat?._id) {
            setChats(prev =>
                prev.map(c =>
                    c._id === selectedChat._id
                        ? {
                            ...c,
                            messages: [...(c.messages || []), message],
                            updatedAt: new Date().toISOString()
                        }
                        : c
                )
            )
        }
    }

    // 🔥 SEND MESSAGE TO BACKEND
    const sendMessage = async (userPrompt) => {
        if (!userPrompt.trim()) return

        setLoading(true)

        try {
            // Create abort controller with 3-minute timeout to match backend
            const controller = new AbortController()
            const timeoutId = setTimeout(() => controller.abort(), 180000)

            const params = new URLSearchParams({ prompt: userPrompt, model, temperature: String(temperature) })
            const res = await fetch(
                `http://127.0.0.1:8000/chat?${params.toString()}`,
                { signal: controller.signal }
            )

            clearTimeout(timeoutId)

            const data = await res.json()

            if (!res.ok) {
                const errorMsg = data?.detail || `Server error (${res.status})`
                const hint = data?.hint ? ` — ${data.hint}` : ''
                throw new Error(errorMsg + hint)
            }

            safeAddMessage({
                role: 'assistant',
                content: data.response || 'No response',
                timestamp: Date.now()
            })

        } catch (err) {
            console.error(err)

            const errorText = err.name === 'AbortError' 
                ? 'Request took too long (3+ minutes). The model might be overloaded.'
                : `Error: ${err.message}`

            safeAddMessage({
                role: 'assistant',
                content: errorText,
                timestamp: Date.now()
            })

        } finally {
            setLoading(false)
        }
    }

    // 🧠 SUBMIT TEXT
    const onSubmit = (e) => {
        e.preventDefault()

        const clean = prompt.trim()
        if (!clean || loading) return

        safeAddMessage({
            role: 'user',
            content: clean,
            timestamp: Date.now()
        })

        setPrompt('')
        setIsMenuOpen(false)

        sendMessage(clean)
    }

    // Regenerate last user message
    const regenerate = () => {
        const lastUser = [...messages].reverse().find(m => m.role === 'user')
        if (lastUser) {
            safeAddMessage({ role: 'user', content: lastUser.content, timestamp: Date.now() })
            sendMessage(lastUser.content)
        }
    }

    // 🖼 IMAGE HANDLER
    const handleImage = (file) => {
        if (!file) return

        const url = URL.createObjectURL(file)

        safeAddMessage({
            role: 'user',
            content: url,
            isImage: true,
            timestamp: Date.now()
        })
    }

    // 🎤 AUDIO BLOB HANDLER
    const handleAudioBlob = (blob) => {
        if (!blob) return

        const url = URL.createObjectURL(blob)

        safeAddMessage({
            role: 'user',
            content: url,
            isAudio: true,
            timestamp: Date.now()
        })
    }

    // 🎙 START RECORDING
    const startRecording = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
            const mr = new MediaRecorder(stream)

            const chunks = []

            mr.ondataavailable = (e) => chunks.push(e.data)

            mr.onstop = () => {
                const blob = new Blob(chunks, { type: 'audio/webm' })
                handleAudioBlob(blob)
            }

            mr.start()
            setMediaRecorder(mr)
            setRecording(true)

        } catch (err) {
            console.error(err)
            alert('Microphone access denied')
        }
    }

    const stopRecording = () => {
        if (mediaRecorder) {
            mediaRecorder.stop()
            setRecording(false)
            setMediaRecorder(null)
        }
    }

    return (
        <div className='flex flex-1 flex-col justify-between m-5 md:m-10'>

            {/* MESSAGES */}
            <div className='flex-1 overflow-y-auto mb-5'>

                {messages.length === 0 ? (
                    <div className='flex flex-col items-center justify-center h-full'>
                        <img src={logo} className='w-72' />
                        <p className='text-3xl text-gray-400'>Ask me anything</p>
                    </div>
                ) : (
                    messages.map((msg, i) => (
                        <Message key={i} message={msg} />
                    ))
                )}

                {loading && (
                    <div className='mt-3 text-sm text-gray-500'>Assistant is typing...</div>
                )}

            </div>

            {/* INPUT */}
            <div className='mb-2 flex items-center justify-between gap-2'>
                <div className='flex items-center gap-2'>
                    <select value={model} onChange={(e) => setModel(e.target.value)} className='border px-2 py-1 rounded'>
                        <option value='gemma:2b'>gemma:2b</option>
                        <option value='gemma:7b'>gemma:7b</option>
                    </select>

                    <button type='button' onClick={() => setShowAdvanced(s => !s)} className='text-xs px-2 py-1 rounded-md bg-slate-100/80 dark:bg-white/6'>
                        Advanced
                    </button>
                </div>

                {showAdvanced && (
                    <div className='flex items-center gap-3'>
                        <label className='text-xs text-gray-500'>Temp</label>
                        <input type='range' min='0' max='1' step='0.1' value={temperature} onChange={(e) => setTemperature(parseFloat(e.target.value))} />
                        <button type='button' onClick={regenerate} className='text-xs px-2 py-1 rounded-md bg-linear-to-r from-[#A456F7] to-[#3D81F6] text-white'>Regenerate</button>
                    </div>
                )}
            </div>

            <form onSubmit={onSubmit} className='flex items-center gap-2 border p-2 rounded-lg'>

                <select
                    value={mode}
                    onChange={(e) => setMode(e.target.value)}
                    className='border px-2 py-1 rounded'
                >
                    <option value='text'>Text</option>
                    <option value='image'>Image</option>
                    <option value='audio'>Audio</option>
                </select>

                <textarea
                    ref={textareaRef}
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    onInput={(e) => { e.target.style.height = 'auto'; e.target.style.height = e.target.scrollHeight + 'px' }}
                    placeholder='Type message... (Shift+Enter for newline)'
                    rows={1}
                    className='flex-1 outline-none bg-transparent resize-none max-h-40 overflow-auto scrollbar-hide'
                />

                {/* IMAGE */}
                <input
                    type='file'
                    accept='image/*'
                    hidden
                    id='img'
                    onChange={(e) => handleImage(e.target.files?.[0])}
                />

                <button type='button' onClick={() => document.getElementById('img').click()}>
                    📎
                </button>

                {/* AUDIO */}
                {mode === 'audio' ? (
                    <button
                        type='button'
                        onClick={() => recording ? stopRecording() : startRecording()}
                    >
                        {recording ? '⏹️' : '🎤'}
                    </button>
                ) : (
                    <button type='button'>
                        🎧
                    </button>
                )}

                {/* SEND */}
                <button type='submit' disabled={loading} className='p-2 rounded-full'>
                    <img src={loading ? assets.stop_icon : assets.send_icon} className='w-7' />
                </button>

            </form>

        </div>
    )
}

export default ChatBox