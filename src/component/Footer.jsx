import React from 'react'

const Footer = () => {
  return (
    <div className='w-full h-screen flex gap-5 bg-zinc-900 p-20'>
        <div className='w-1/2 '>
            <div className='heading '>
                <h1 className='uppercase font-semibold tracking-tighter text-[8vw] leading-none -mb-4 '>eye-</h1>
                <h1 className='uppercase font-semibold tracking-tighter text-[8vw] leading-none -mb-4 '>opening</h1>
            </div>
                

        </div>
        <div className='w-1/2'>
            <h1 className='uppercase font-bold tracking-tighter text-[6vw] leading-none -mb-4 '>PRESENTATIONS</h1>
            <div className='dets mt-20 '>
                <a className='block text-xl font-light' href="">Instagram</a>
                <a className='block text-xl font-light' href="">Facebook</a>
                <a className='block text-xl font-light' href="">twitter</a>    
                <a className='block text-xl font-light' href="">Github</a>    
            </div> 

            <div className='dets mt-20 '>
                <a className='block text-xl font-light' href="">202-1965 W 4th Ave</a>
                <a className='block text-xl font-light' href="">Vancouver, Canada</a>
                <a className='block text-xl font-light' href="">30 Chukarina St</a>    
                <a className='block text-xl font-light' href="">hello@ochi.design</a>    
            </div> 

            
        </div>
        <div className='dets mt-35 '>
                <a className='block text-xl font-light' href=""> Home</a>
                <a className='block text-xl font-light' href="">Services</a>
                <a className='block text-xl font-light' href="">Our work</a>    
                <a className='block text-xl font-light' href="">About us</a>    
                <a className='block text-xl font-light' href="">Insights</a>    
                <a className='block text-xl font-light' href="">Contact us</a>    
            </div> 
    </div>
  )
}

export default Footer