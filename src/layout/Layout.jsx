import React from 'react'
import Navbar from '../component/navbar/Navbar'
import { Outlet } from 'react-router-dom'
// import Sidebar from '../component/Pages_sidebar/Sidebar'


const Layout = () => {
  return (
    <div>
        {/* <Sidebar/> */}
        <Navbar/>
        <Outlet/>

    </div>
  )
}

export default Layout