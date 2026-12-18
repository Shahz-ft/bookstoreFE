import { faFacebook, faInstagram, faXTwitter,  faLinkedin } from '@fortawesome/free-brands-svg-icons'
import { faArrowRight } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React from 'react'

const Footer = () => {
  return (
    <>
    <div className='bg-gray-900'>
 <div className=' p-6 flex gap-1 ms-6   text-white '>
      <div>
        <h1 className='text-lg mb-3 mt-5 '>ABOUT US</h1>
        <p className='text-lg text-justify leading-7 me-30 mb-3'>Lorem ipsum dolor sit amet, consectetur adipisicing elit.  Cupiditate dolorem veniam deserunt quisquam eius ad hic maxime  dicta ipsum nemo itaque necessitatibus quas nobis, illum voluptate, pariatur recusandae alias harum!</p>
      </div>
      <div className='me-30 mt-5'>
        <h1 className="text-lg mb-3 ">NEWSLETTER</h1>
        <p className="text-lg">Stay updated with our latest trends</p>
        <div className='flex w-65'>
          <input type="email"  placeholder='Email ID' className="bg-white text-black px-2 py-2 mt-3 w-full outline-none"/>
         <button className="bg-yellow-300 text-black  mt-3 px-2">
                <FontAwesomeIcon icon={faArrowRight} />
              </button>
        </div>
      </div>
      <div className='me-100 mt-5'>
        <h1 className="text-lg mb-3">FOLLOW US </h1>
        <p className='text-lg mb-2'>Let us be social</p>
        <div className="flex items-center gap-3  ">
          <FontAwesomeIcon icon={faInstagram} />
          <FontAwesomeIcon icon={faXTwitter} />
          <FontAwesomeIcon icon={faFacebook} />
          <FontAwesomeIcon icon={faLinkedin} />
        </div>
      </div>
    </div>
    </div>
   

    <p className='text-center text-white p-3 text-xs bg-black'>Copyright © 2023 All rights reserved | This website is made with by 💛 Amiya kiran</p>
    </>
    
    
  )
}

export default Footer
