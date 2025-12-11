import React from 'react'
import { NavLink, Outlet } from 'react-router-dom'

const Layout = () => {
  return (
    <div>
        <header className='bg-gray-200 text-black font-black py-10'>
            <ul className='flex justify-center gap-10'>
                <NavLink to={'/'}><li>Zustan</li></NavLink>
                <NavLink to={'/redux'}><li>redux</li></NavLink>
            </ul>
        </header>
        <main className='py-10'>
            <Outlet />
        </main>
        <footer className='bg-black text-white font-bold py-10'>
            <ul className='flex justify-center gap-10'>
                <NavLink to={'/'}><li>Zustan</li></NavLink>
                <NavLink to={'/redux'}><li>redux</li></NavLink>
            </ul>
        </footer>
    </div>
  )
}

export default Layout