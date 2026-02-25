import Image from 'next/image'
import React from 'react'

const HomeHero = () => {
  return (
    <div className='relative w-full'>

      <Image
        src="/bghero.jpg"
        alt="background"
        fill
        priority
        className="object-cover -z-10"
      />

      <div className="absolute inset-0 bg-black/80 -z-10"></div>


        <section className='flex items-center justify-between px-40'>
              <div className='flex flex-col items-center justify-center '>
                <h1 className=' text-white text-lg md:text-4xl lg:5xl'> Cash money Empire </h1>
                 <p className='text-white md:text-2xl'>Next generation billionaire</p>
                <p className=' text-white md:text-lg'> where one prediction makes you a billionaire</p>
                <button className='bg-emerald-500 text-white px-4 py-2 rounded mt-4 hover:bg-emerald-700 hover:text-black transition-all duration-300'>Get Started</button>

              </div>


              <div className='w-80 h-80 relative'>
                    <Image src="/mrmoney.png" alt="hero" fill className='object-cover' />
                
                </div> 
        </section>
      

      
    </div>
  )
}

export default HomeHero
