import React from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faEnvelope, faLocationDot, faPaperPlane, faPhone } from '@fortawesome/free-solid-svg-icons'

const Contact = () => {
  return (
    <>
    <div>
      <Header />
      <div className='text-center'>
        <h1 className='text-4xl mt-8 mb-6'>Contacts</h1>
        <p className='text-lg mx-40 mb-8'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Distinctio inventore placeat nemo voluptatem iure, iste asperiores quia amet sint, similique corrupti praesentium delectus nesciunt odit laudantium. Beatae repudiandae amet odit! Lorem ipsum dolor sit amet, consectetur adipisicing elit. Soluta, doloremque ullam itaque atque totam quasi molestias cumque ducimus fuga voluptate suscipit vel distinctio omnis voluptates obcaecati quidem quas iure? Facere?</p>
      </div>
      <div className='flex mx-80 gap-10  justify-between mb-10'>
        <div className='flex text-lg'>
          <FontAwesomeIcon icon={faLocationDot} />
            <p>123 Main Street, Apt 4B, <br />
          Anytown, CA 91234</p>
        </div>
        <div className='flex text-lg'>
          <FontAwesomeIcon icon={faPhone} />
       
          <p>+91 9874561230</p>
         </div>
        <div className='flex text-lg'>
          <FontAwesomeIcon icon={faEnvelope} />
          
           <p>Bookstore@gmail.com</p>
        </div>
      </div>

      <div className='flex justify-between mx-67 mb-8'>
        <div className='bg-gray-200 border-0 p-5 w-130 text-center'>
          <h3 className='mb-4' >Send me Message</h3>
          <input type="text"  placeholder='Name' className='bg-white mb-3 w-119 p-2'/> <br />
          <input type="text"  placeholder='Email Id' className='bg-white mb-3 w-119 p-2'/> <br />
         <textarea name="" id=""  placeholder='Message' className='bg-white mb-3 px-1  w-119 h-40'></textarea>
          <div className='bg-gray-900 text-center p-2'>
            <button className=' text-white' >Send</button>
          <FontAwesomeIcon icon={faPaperPlane} className='text-white' />
          </div> 
          
        </div>
        
        <div className="w-105 h-100">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d62865.55832720463!2d76.30948095113634!3d10.008813464705792!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b080c8e94a07a07%3A0x49921cdfae82660!2sKakkanad%2C%20Keralam!5e0!3m2!1sen!2sin!4v1794805372822!5m2!1sen!2sin"
            className="w-full h-full border-0"
            allowFullScreen
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
          />
        </div>

      </div>
      <Footer />
    </div>
    </>
    
  )
}

export default Contact
