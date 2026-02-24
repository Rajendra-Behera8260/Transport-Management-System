import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='w-full h-[72px] bg-gradient-to-r from-slate-900 to-blue-900 flex shadow-lg'>
       
       <Link 
         to={"/"}  
         className='w-[20%] h-full flex items-center justify-center text-white font-bold text-xl tracking-wide'
       >
            🚚 TMS
       </Link>

        <ul className='w-[55%] h-full flex items-center gap-10 justify-end'>
            <li>
                <Link 
                  to={"/"} 
                  className='text-[18px] font-semibold text-gray-200 hover:text-yellow-400 transition duration-300'
                >
                  Home
                </Link>
            </li>
            <li>
                 <Link 
                   to={"/about"} 
                   className='text-[18px] font-semibold text-gray-200 hover:text-yellow-400 transition duration-300'
                 >
                   About
                 </Link>
            </li>
            <li>
                 <Link 
                   to={"/contact"} 
                   className='text-[18px] font-semibold text-gray-200 hover:text-yellow-400 transition duration-300'
                 >
                   Contact Us
                 </Link>
            </li>
        </ul>

        <div className='w-[25%] h-full flex items-center justify-center gap-5'>
            <Link to={"/login"}>
                <button className='px-4 py-2 rounded-xl bg-white text-blue-900 font-semibold hover:bg-yellow-400 hover:text-black transition duration-300'>
                  Login
                </button>
            </Link>
            <Link to={"/signup"}>
                <button className='px-4 py-2 rounded-xl bg-yellow-400 text-black font-semibold hover:bg-yellow-500 transition duration-300'>
                  Sign Up
                </button>
            </Link>
        </div>

    </div>
  )
}

export default Navbar