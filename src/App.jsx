import { useState, useEffect } from 'react'
import './App.css'
import { useDispatch } from 'react-redux'
import authService from "./appwrite/auth.js"
import {login, logout} from "./store/authSlice"
import {Header, Footer} from "./components"
import { Outlet } from 'react-router-dom'

function App() {
  const [loading, setLoading] = useState(true)
  const dispatch = useDispatch()

  useEffect(() => {
    authService.getCurrentUser()
    .then((userData) => {  
      if(userData){        
        dispatch(login({userData}));
      }else{
        dispatch(logout())
      }
    })
    .finally(() => { setLoading(false) })
  }, [dispatch])
  
  return !loading ? (
    <div className='min-h-screen flex flex-col bg-[#0b1121] text-slate-100 font-sans selection:bg-indigo-500/30 relative overflow-x-hidden'>
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none mix-blend-overlay"></div>
      <div className="absolute -top-[500px] left-1/2 -translate-x-1/2 w-[1000px] h-[1000px] opacity-20 bg-indigo-500 rounded-full blur-[120px] pointer-events-none"></div>
      <Header />
      <main className="flex-grow pt-28 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full relative z-10">
        <Outlet/>
      </main>
      <Footer />
    </div>
  ) : (
    <div className="min-h-screen flex items-center justify-center bg-[#0b1121]">
      <div className="w-16 h-16 border-4 border-indigo-500/20 border-t-indigo-500 rounded-full animate-spin"></div>
    </div>
  );
}

export default App
