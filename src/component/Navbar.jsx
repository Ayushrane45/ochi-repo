import React from 'react'

const Navbar = () => {
  return (
    <div className='fixed z-999 w-full px-20 py-8 flex justify-between items-center text-white'>
        <div className='logo'>
            <h2 className='text-2xl font-extrabold text-[#CDEA68]'>Ochi</h2>
        </div>

        <div className='links flex gap-10'>
            {['services', 'our work', 'About Us', 'Insights', 'Contact'].map((link, index) => (
                <a key={index} className={`text-lg capitalize font-light ${index === 4 && "ml-32" }`}>
                    {link}
                </a>
            ))}

        </div>
    </div>
  )
}

export default Navbar