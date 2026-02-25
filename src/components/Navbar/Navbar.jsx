import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
      <div className='w-full h-[72px] bg-gray-300 flex '>
       <Link to={"/"}  className='w-[20%] h-full  flex items-center justify-center text-blue-600 font-bold text-xl'>
         
            Logooo
       
       </Link>
       

        <ul className='w-[55%] h-full flex items-center gap-10 justify-end '>
            <li>
                <Link to={"/"} className='text-[18px] font-semibold text-indigo-600 '>Home</Link>
            </li>
            <li>
                 <Link to={"/about"} className='text-[18px] font-semibold text-indigo-600'>About</Link>
            </li>
            <li>
                 <Link to={"/contact"} className='text-[18px] font-semibold text-indigo-600'>Contact Us</Link>
            </li>
            <li>
                 <Link to={"/contact"} className='text-[18px] font-semibold text-indigo-600'>Our Service</Link>
            </li>
            <li>
                 <Link to={"/contact"} className='text-[18px] font-semibold text-indigo-600'>Career Prospects</Link>
            </li>
        </ul>


        <div className='w-[25%] h-full  flex items-center justify-center gap-5  '>
            <Link to={"/login"}>
                <button className='px-3 py-2 rounded-xl bg-slate-200 hover:bg-indigo-400 hover:text-white font-semibold'>Login</button>
            </Link>
            <Link to={"/signup"}>
                <button className='px-3 py-2 rounded-xl bg-indigo-400 font-semibold text-white hover:bg-indigo-500'>Sign up</button>
            </Link>
        </div>

    </div>
  )
}

export default Navbar