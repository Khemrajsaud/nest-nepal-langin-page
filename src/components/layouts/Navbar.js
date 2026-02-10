import React from 'react'
import Image from 'next/image'
import { FaWhatsapp } from 'react-icons/fa';

const Navbar = () => {
  return (
    <div className='py-4 w-full'>
      <div className='mx-6 lg:mx-28 mt-6 md:mt-9 flex flex-col md:flex-row items-center justify-between gap-6 md:gap-0'>
        
    
        <div className='flex items-center justify-between w-full md:w-auto md:contents'>
          
        
          <div className='flex-shrink-0'>
            <Image 
              src="/images/logo.png" 
              alt='logo' 
              width={150} 
              height={80} 
              className="object-contain w-[120px] md:w-[150px]"
            />
          </div>

     
          <div className='w-auto md:order-last'>
            <button className='bg-green-500/10 font-helvetica text-green-600 border border-[#2E7D32] px-4 md:px-6 py-2 md:py-2.5 rounded-2xl flex items-center justify-center whitespace-nowrap text-sm md:text-base transition-colors hover:bg-green-500/20'> 
              <FaWhatsapp className='mr-2 size-4 md:size-5 text-green-600'/> 
              Contact Sales
            </button>
          </div>
        </div>

      
        <div className='flex-shrink-0 order-last md:order-none'>
          <Image 
            src="/images/time.png" 
            alt='timer' 
            width={180} 
            height={100} 
            className="object-contain"
          />
        </div>
        
      </div>
    </div>
  )
}

export default Navbar