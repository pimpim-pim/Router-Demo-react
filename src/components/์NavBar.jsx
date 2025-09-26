import React from 'react'
import { NavLink } from 'react-router'

export default function NavBar() {
    const style = {
        link: "hover: font-medium hover:text-[#FF0066] active:font-[200]"
    }
      return (
    <nav className='mb-10'>
        <ul className='flex justify-center gap-2 font-light'>
            <li className={style.link}>
              <NavLink to='/'>Home</NavLink>
            </li>
            <li className={style.link}>
              <NavLink to='/about'>About</NavLink>
            </li>
            <li className={style.link}>
              <NavLink to='/products'>Products</NavLink>
            </li>
        </ul>
    </nav>
  )
}
