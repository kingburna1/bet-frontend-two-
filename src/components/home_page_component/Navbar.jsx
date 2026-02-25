import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const Navbar = () => {
  return (
    <div className='bg-slate-950 '>
        <div className='flex items-center justify-between p-4'>
            {/* logo */}
            <Link href="/" className='relative w-20 h-20 border '>
                <Image src="/logo.png" alt="logo" fill className='object-cover' />
            </Link>
            
            {/* menu items */} 
            <div>
                <ul className='flex space-x-4 text-white'>
                    <li className='hover:text-emerald-400 transition transform'><Link href="/">Home</Link></li>
                    <li  className='hover:text-emerald-400 transition transform'><Link href="/about">About</Link></li>
                    <li  className='hover:text-emerald-400 transition transform'><Link href="/contact">Contact</Link></li>
                </ul>
           </div>
            {/* auth items */}

            <div>
                  <ul className='flex space-x-4 text-white '>
                    <li className='hover:text-emerald-400 transition transform'><Link href="/login">Login</Link></li>
                    <li className='hover:text-emerald-400 transition transform'><Link href="/register">Register</Link></li>
                    <li className='hover:text-emerald-400 transition transform'>Signout</li>
                </ul>
            </div>
               
           
            
        </div>
      
    </div>
  )
}

export default Navbar
