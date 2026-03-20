import React, { useState } from 'react'
import { assets } from '../assets/assets'
import { useNavigate } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { useClerk, UserButton, useUser } from '@clerk/clerk-react'


const Navbar = () => {
    const navigate = useNavigate()
    const { user } = useUser()
    const { openSignIn } = useClerk()
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <nav className="h-[70px] relative w-full px-6 md:px-16 lg:px-24 xl:px-32 flex items-center justify-between z-30 
    bg-gradient-to-r from-white to-white transition-all">
         
      <img src={assets.logo} alt="logo" className='w-54 flex cursor-pointer' onClick={()=>navigate('/')}/>

      <ul className="text-black md:flex hidden items-center gap-10">
        <li><a className="hover:text-black/70 transition" href="/">Use Case</a></li>
        <li><a className="hover:text-black/70 transition" href="ai">Tools</a></li>
        <li><a className="hover:text-black/70 transition" href="#">Blog</a></li>
        <li><a className="hover:text-black/70 transition" href="plan">Pricing</a></li>
      </ul>

      <div className="flex items-center gap-4">
        {user ? (
          <UserButton />
        ) : (
          <button
            onClick={openSignIn}
            className="flex items-center gap-2 rounded-full text-sm cursor-pointer bg-white text-indigo-700 font-semibold px-6 py-2.5 hover:opacity-90 active:scale-95 transition-all"
          >
            Get started <ArrowRight className="w-4 h-4" />
          </button>
        )}

        {/* Mobile menu button */}
        <button
          aria-label="menu-btn"
          type="button"
          className="inline-block md:hidden active:scale-90 transition"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 30 30" fill="#fff">
            <path d="M3 7a1 1 0 1 0 0 2h24a1 1 0 1 0 0-2zm0 7a1 1 0 1 0 0 2h24a1 1 0 1 0 0-2zm0 7a1 1 0 1 0 0 2h24a1 1 0 1 0 0-2z"/>
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="mobile-menu absolute top-[70px] left-0 w-full bg-gradient-to-r from-indigo-700 to-violet-500 p-6 md:hidden">
          <ul className="flex flex-col space-y-4 text-white text-lg">
            <li><a href="/" className="text-sm">Use Case</a></li>
            <li><a href="/ai" className="text-sm">Tools</a></li>
            <li><a href="#" className="text-sm">Blog</a></li>
            <li><a href="/plan" className="text-sm">Pricing</a></li>
          </ul>
          <button
            onClick={openSignIn}
            className="bg-white text-indigo-700 font-semibold mt-6 inline text-sm hover:opacity-90 active:scale-95 transition-all w-40 h-11 rounded-full"
          >
            Get started
          </button>
        </div>
      )}
    </nav>

  )
}

export default Navbar
