import React from 'react'
import {Outlet, useNavigate, useLocation} from 'react-router-dom'
import { assets } from '../assets/assets'
import { SignIn, useUser, Protect } from '@clerk/clerk-react'

const Layout = () => {

  //Navigate Home Page
  const navigate = useNavigate()
  const {user} = useUser()
  const location = useLocation()

  const isHub = location.pathname === '/ai' || location.pathname === '/'

  return user ? (
    <div className='flex flex-col min-h-screen bg-gray-50'>

      {/* Primary App Navbar */}
      <nav className='w-full px-6 md:px-12 min-h-[70px] flex items-center justify-between
      bg-white shadow-sm z-50 sticky top-0'>
        <div className='flex items-center gap-10'>
            <div 
              className='cursor-pointer flex items-center gap-2' 
              onClick={()=> navigate('/ai/')}
            >
                <img className='w-40 h-20' src={assets.logo_icon || assets.logo} alt="logo" />
            </div>
            
            <div className='hidden md:flex items-center gap-6 text-[15px] font-medium text-gray-600'>
                <button onClick={() => navigate('/ai')} className='hover:text-indigo-600 transition-colors'>Tools</button>
                <button className='hover:text-indigo-600 transition-colors'>Pricing</button>
                <button className='hover:text-indigo-600 transition-colors'>Blog</button>
            </div>
        </div>
        
        <div className='flex items-center gap-4'>
            <div className='flex items-center gap-3 pr-4 border-r border-gray-100 hidden sm:flex'>
                <span className='text-[13px] font-medium text-gray-500'>
                   <Protect plan="premium" fallback="Free Plan">Premium Plan</Protect>
                </span>
            </div>
            <div className='w-9 h-9 rounded-full border border-gray-100 overflow-hidden cursor-pointer shadow-sm'>
                <img src={user.imageUrl} alt="profile" className='w-full h-full object-cover' />
            </div>
        </div>
      </nav>

      {/* Page Content - Full Vertical Stack */}
      <main className='flex-1 w-full'>
        <Outlet />
      </main>

    </div>
  ) : (
    <div className='flex items-center justify-center h-screen'>
      <SignIn />
    </div>
  )
}

export default Layout

