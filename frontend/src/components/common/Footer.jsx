import React from 'react'

import { Link } from 'react-router-dom'; 

// ... the rest of your component
import { IoLogoInstagram } from 'react-icons/io'
import { RiTwitterLine } from 'react-icons/ri'
import { TbBrandMeta } from 'react-icons/tb'
import { FiPhoneCall } from 'react-icons/fi'

const Footer = () => {
  return (
  <footer className='border-t py-12'>
 <div className='container mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 px-4 lg:px-0'>
<div>
  <h3 className='text-lg text-gray-800 mb-4 '>News letter</h3>
  <p className='text-gray-500 mb-4'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Facere explicabo culpa blanditiis non cum doloremque minus vitae beatae fugit quaerat odit nemo enim, corporis unde omnis vero amet aut ea.</p>
<p className='font-medium text-sm text-gray-600 mb-6'>ipisicing elit. Corporis dignissimos soluta modi magnam accusantium necessitatibus</p>
<form className='flex'>
  <input 
  className='p-3 w-full text-sm border-t border-l border-b border-gray-300 rounded-l-md focus:outline-none focus:ring-gray-500 transition-all'
  type="email"
  placeholder='Enter your email'
  required/>
  <button type="submit" className='bg-black text-white px-6 py-3 text-sm rounded-r-md hover:bg-gray-800 transition-all'>subscribe</button>
</form>
</div>
{/* shop links */}
<div>
  <h3 className='text-lg text-gray-800 mb-4'>shop</h3>
  <ul className='space-y-2 text-gray-600'>
  <li>
  <Link to="#" className="hover:text-gray-500 transition-colors">
      Men's top  wear</Link>
  </li>
  <li>
  <Link to="#" className="hover:text-gray-500 transition-colors">
      Men's top  wear</Link>
  </li>
  <li>
  <Link to="#" className="hover:text-gray-500 transition-colors">
      Men's top  wear</Link>
  </li>
  <li>
  <Link to="#" className="hover:text-gray-500 transition-colors">
      Men's top  wear</Link>
  </li>
  
 

  </ul>
</div>
{/* support links */}
<div>
  <h3 className='text-lg text-gray-800 mb-4'>supports links</h3>
  <ul className='space-y-2 text-gray-600'>
  <li>
  <Link to="#" className="hover:text-gray-500 transition-colors">
      Men's top  wear</Link>
  </li>
  <li>
  <Link to="#" className="hover:text-gray-500 transition-colors">
      Men's top  wear</Link>
  </li>
  <li>
  <Link to="#" className="hover:text-gray-500 transition-colors">
      Men's top  wear</Link>
  </li>
  <li>
  <Link to="#" className="hover:text-gray-500 transition-colors">
      Men's top  wear</Link>
  </li>
  
  
  </ul>
</div>
{/*follows us */}
<div>
  <h3 className='text-lg text-gray-800 mb-4'>follow Us</h3>
  <div className='flex items-center space-x-4 mb-6'>
    <a href="https://www.facebook.com"
    target="_blank"
    rel="noopener noreferrer"
    className='hover:text-gray-500'><TbBrandMeta className='h-5 w-5'/></a>
    <a href="https://www.facebook.com"
    target="_blank"
    rel="noopener noreferrer"
    className='hover:text-gray-500'><IoLogoInstagram className='h-5 w-5'/></a>
   <a href="https://www.facebook.com"
    target="_blank"
    rel="noopener noreferrer"
    className='hover:text-gray-500'><RiTwitterLine className='h-4 w-4'/></a>
  </div>
  <p className='text-gray-500'>call us </p>
  <p>
    <FiPhoneCall className='inline-block mr-2'/>
    0123-546-767
  </p>
</div>


 </div>
 <div className='container mx-auto mt-12 px-4 lg:px-0 border-t border-gray-200 pt-6'>
  <p className='text-gray-500 text-sm tracking-tighter text-center'> 2025,compileTab.all rights Reserved</p>
 </div>
  </footer>
  )
}

export default Footer












