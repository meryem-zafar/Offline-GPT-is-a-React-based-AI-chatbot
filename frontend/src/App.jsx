import React from 'react'
import Sidebar from './components/Sidebar'
import { Routes, Route } from 'react-router-dom'
import ChatBox from './components/ChatBox'
import Credit from './pages/Credit'
import Community from './pages/Community'
import Loading from './pages/Loading'
import Login from './pages/login'
import { assets } from './assets/assets'
import './assets/prism.css'
const App = () => {


  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  return (
    <>
      {!isMenuOpen && (
        <img
          src={assets.menu_icon}
          alt="Menu"
          className='w-6 h-6 cursor-pointer md:hidden absolute top-4 left-4 z-50'
          onClick={() => setIsMenuOpen(true)}
        />
      )}
      <div className='min-h-screen bg-white text-slate-900 transition-colors duration-300 dark:bg-[#0f172a] dark:text-white'>
        {isMenuOpen && <div className='fixed top-0 right-0 bottom-0 left-72 z-30 bg-black/25 md:hidden' onClick={() => setIsMenuOpen(false)} />}
        <div className='flex min-h-screen w-screen relative z-0'>
          <Sidebar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />

          <div className='flex-1'>
            <Routes>
              <Route path="/" element={<ChatBox setIsMenuOpen={setIsMenuOpen} />} />
              <Route path="/credits" element={<Credit />} />
              <Route path="/community" element={<Community />} />
              <Route path="/loading" element={<Loading />} />
              <Route path="/login" element={<Login />} />
            </Routes>
          </div>

        </div>
      </div>
    </>
  )
}

export default App