import React from 'react'
import { twMerge } from 'tailwind-merge';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';
import { Link } from 'react-router-dom';


export const NavLi = ({children,className = ''}) => {
  return (
    
        <li className={twMerge('text-gray-500 font-semibold hover:text-white hover:ease-in-out', className)}> {children}</li>

   
  )
}

export const NavBar = () => {
  return (
    <>
        <div className='flex justify-between bg-zinc-900  items-center py-2 px-10'>
            <div>
                <h1 className='text-lime-600 text-4xl font-bold '>YTS.GG</h1>
            </div>
            <div className='flex justify-between items-center gap-4'>
                <div className='w-70 flex items-center'>
                    <FontAwesomeIcon icon = {faMagnifyingGlass} className='relative right-[-25px] text-sm text-gray-400'/>
                    <input type="text" placeholder='Quick Search' className='border-2 border-zinc-600 rounded-3xl outline-none text-gray-400 w-full py-1 px-6'/>
                </div>
                <div>
                    <ul className='flex items-center gap-3'>
                        <Link to = '/'><NavLi>Home</NavLi></Link>
                        <NavLi className='text-lime-600'>4k</NavLi>
                        <NavLi>Trending</NavLi>
                        <Link to = '/browse'><NavLi>Browse Movies</NavLi></Link>
                        <NavLi className='text-white hover:text-gray-500'>Login</NavLi>
                        <NavLi className='text-white hover:text-gray-500'>Register</NavLi>
                    </ul>
                </div>
            </div>
        </div>
    </>
  )
}
