import React, { useMemo, useState } from 'react'
import SettingsPanel from './SettingsPanel'
import { useAppContext } from '../context/AppContext'
import { assets } from '../assets/assets'
import moment from 'moment'

const Sidebar = ({ isMenuOpen, setIsMenuOpen }) => {

    const {
        chats,
        setSelectedChat,
        theme,
        setTheme,
        user,
        navigate,
        createNewChat,
        deleteChat,
        renameChat,
        togglePin,
        togglePublish,
    } = useAppContext()

    const [search, setSearch] = useState('')
    const [settingsOpen, setSettingsOpen] = useState(false)

    const filteredChats = useMemo(() => {
        return chats.filter((chat) => {
            const name = chat.name || ''
            const message = chat.messages?.[0]?.content || ''

            return `${name} ${message}`
                .toLowerCase()
                .includes(search.toLowerCase().trim())
        })
    }, [chats, search])

    return (
        <div className={`fixed inset-y-0 left-0 z-40 flex flex-col w-72 h-screen p-5 border-r border-[#e5e7eb]/30 bg-white text-slate-900 backdrop-blur-3xl dark:border-white/15 dark:bg-[#111827] dark:text-white transform transition-transform duration-300 ${isMenuOpen ? 'translate-x-0' : '-translate-x-full'} md:relative md:translate-x-0 md:z-0`} onClick={(e) => e.stopPropagation()}>
            {/* Close Icon */}
            <div className='flex justify-end mb-2 md:hidden'>
                <img
                    onClick={() => setIsMenuOpen(false)}
                    src={assets.close_icon}
                    alt='Close menu'
                    className='w-6 h-6 cursor-pointer not-dark:invert hover:opacity-70 transition-opacity'
                />
            </div>

            {/* Logo */}
            <img
                src={
                    theme === 'dark'
                        ? assets.logo_full
                        : assets.logo_full_dark
                }
                alt="logo"
                className='w-full max-w-48'
            />

            {/* New Chat */}
            <button
                onClick={() => {
                    const chat = createNewChat()
                    navigate('/')
                    setSelectedChat(chat)
                    setIsMenuOpen(false)
                }}
                className='flex justify-center items-center w-full py-2 mt-3 text-white bg-linear-to-r from-[#A456F7] to-[#3D81F6] rounded-md'
            >
                <span className='mr-2 text-xl'>+</span>
                New Chat
            </button>

            {/* Search */}
            <div className='flex items-center gap-3 p-3 mt-4 border border-gray-300 dark:border-white/20 rounded-md bg-white/80 dark:bg-white/5'>
                <img
                    src={assets.search_icon}
                    alt="search"
                    className={`w-4 ${theme === 'light' ? 'invert' : ''}`}
                />

                <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search Conversations"
                    className='w-full bg-transparent outline-none text-slate-900 placeholder:text-slate-500 dark:text-white dark:placeholder:text-slate-400'
                />
            </div>

            {/* Chats */}
            <div className='flex-1 mt-4 overflow-y-auto'>

                    {filteredChats.map((chat, idx) => (
                        <div
                        key={chat._id}
                        onClick={() => {
                            navigate('/')
                            setSelectedChat(chat)
                            setIsMenuOpen(false)
                        }}
                        className={`group flex items-center justify-between gap-3 p-3 mb-2 rounded-md cursor-pointer bg-white/80 text-slate-900 transition-all hover:bg-[#80609F]/20 dark:bg-white/5 dark:text-white`}
                    >

                        <div className='flex-1 min-w-0'>
                            <p className='truncate text-sm'>
                                {chat.pinned ? '📌 ' : ''}
                                {chat.messages?.length > 0
                                    ? chat.messages[0]?.content?.slice(0, 32)
                                    : chat.name}
                            </p>

                            <p className='text-xs text-[#80609F]'>
                                {chat.updatedAt
                                    ? moment(chat.updatedAt).isValid()
                                        ? moment(chat.updatedAt).fromNow()
                                        : ''
                                    : ''}
                            </p>
                        </div>

                        <div className='hidden group-hover:flex items-center gap-2'>
                            <button
                                onClick={(e) => {
                                    e.stopPropagation()
                                    const newName = window.prompt('Rename conversation', chat.name)
                                    if (newName && newName.trim() !== '') {
                                        renameChat(chat._id, newName.trim())
                                    }
                                }}
                                className='text-xs px-2 py-1 rounded-md bg-slate-100/80 dark:bg-white/6'
                                title='Rename'
                            >
                                ✏️
                            </button>

                            <button
                                onClick={(e) => {
                                    e.stopPropagation()
                                    togglePin(chat._id)
                                }}
                                className={`text-xs px-2 py-1 rounded-md ${chat.pinned ? 'bg-yellow-100/90' : 'bg-slate-100/80'} dark:bg-white/6`}
                                title={chat.pinned ? 'Unpin' : 'Pin'}
                            >
                                📌
                            </button>

                            <button
                                onClick={(e) => {
                                    e.stopPropagation()
                                    if (!chat.published) {
                                        if (!window.confirm('Publish this chat to community?')) return
                                    }
                                    togglePublish(chat._id)
                                }}
                                className={`text-xs px-2 py-1 rounded-md ${chat.published ? 'bg-green-100/90' : 'bg-slate-100/80'} dark:bg-white/6`}
                                title={chat.published ? 'Unpublish' : 'Publish'}
                            >
                                🌐
                            </button>

                            <button
                                onClick={(e) => {
                                    e.stopPropagation()
                                    if (window.confirm('Delete this conversation?')) {
                                        deleteChat(chat._id)
                                    }
                                }}
                                className='text-xs px-2 py-1 rounded-md bg-rose-100/90 dark:bg-rose-900/20'
                                title='Delete'
                            >
                                🗑️
                            </button>
                        </div>
                    </div>
                ))}

            </div>

            {/* Community */}
            <div
                onClick={() => {
                    navigate('/community');
                    setIsMenuOpen(false);
                }}
                className='flex items-center gap-2 p-3 mt-4 border border-gray-300 dark:border-white/15 rounded-md cursor-pointer bg-white/80 dark:bg-white/5 transition-all hover:scale-[1.02]'
            >
                <img
                    src={assets.gallery_icon}
                    alt=""
                    className={`w-5 ${theme === 'light' ? 'invert' : ''}`}
                />

                <span className='text-sm'>
                    Community Images
                </span>
            </div>

            {/* Credits */}
            <div
                onClick={() => {
                    navigate('/credits');
                    setIsMenuOpen(false);
                }}
                className='flex items-center gap-2 p-3 mt-3 border border-gray-300 dark:border-white/15 rounded-md cursor-pointer bg-white/80 dark:bg-white/5 transition-all hover:scale-[1.02]'
            >
                <img
                    src={assets.diamond_icon}
                    alt=""
                    className='w-5'
                />

                <div className='flex flex-col'>
                    <span className='text-sm'>
                        Credits: {user?.credits || 0}
                    </span>

                    <span className='text-xs text-gray-400'>
                        Purchase credits to use GPT
                    </span>
                </div>
            </div>

            {/* Dark Mode */}
            <div className='flex items-center justify-between gap-2 p-3 mt-3 border border-gray-300 dark:border-white/15 rounded-md'>

                <div className='flex items-center gap-2'>
                    <img
                        src={assets.theme_icon}
                        alt=""
                        className={`w-4 ${theme === 'light' ? 'invert' : ''
                            }`}
                    />

                    <span className='text-sm'>
                        Dark Mode
                    </span>
                </div>

                <label className='relative inline-flex items-center cursor-pointer'>
                    <input
                        type='checkbox'
                        className='sr-only peer'
                        checked={theme === 'dark'}
                        onChange={() =>
                            setTheme(
                                theme === 'dark'
                                    ? 'light'
                                    : 'dark'
                            )
                        }
                    />

                    <div className='w-11 h-6 bg-gray-300 rounded-full peer-checked:bg-purple-600 transition-colors'></div>

                    <span className='absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-transform peer-checked:translate-x-5'></span>
                </label>

            </div>

            <div className='flex items-center justify-between gap-2 p-3 mt-3'>
                <button onClick={() => setSettingsOpen(true)} className='w-full text-sm px-3 py-2 rounded-md bg-slate-100/80 dark:bg-white/6'>Settings</button>
            </div>

            <SettingsPanel open={settingsOpen} onClose={() => setSettingsOpen(false)} />
            {/* User Account */}
            <div
                onClick={() => navigate('/login')}
                className='flex items-center gap-3 p-3 mt-4 border border-gray-300 dark:border-white/15 rounded-md cursor-pointer bg-white/80 dark:bg-white/5 '
            >
                <img
                    src={assets.user_icon}
                    alt=""
                    className='w-8'
                />
                <p className='text-sm dark:text-primary tracking flex-1 '>
                    {user ? user.name : 'Login Your Account'}
                </p>
                {user && <img src={assets.logout_icon} className='w-8 h-8 rounded-full' />}
            </div>
        </div>
    )
}

export default Sidebar