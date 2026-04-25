import React from 'react'
import {Link} from 'react-router-dom'
import { HiOutlineUser,HiOutlineShoppingBag,HiBars3BottomRight,HiMiniXMark} from 'react-icons/hi2'
import Searchbar from './searchbar'
import CartDrower from '../layout/cartdrower'
import {useState} from "react"
import { useSelector } from 'react-redux'


const navbar = () => {
  
  const [drawerOpen,setDrawerOpen]=useState(false);
  const [navDrawerOpen,setnavDrawerOpen]=useState(false);
  const {cart}= useSelector((state)=>state.cart)
  const {user}=useSelector((state)=>state.auth)

  const cartItemCount=cart?.products?.reduce(
    (total,product)=>total+product.quantity,0
  )||0;

  const toggleNavDrawer =()=>{
    setnavDrawerOpen(!navDrawerOpen);
 }
 const toggleCartDrawer =()=>{
    setDrawerOpen(!drawerOpen);
 }


  return (
<>

<nav className='container mx-auto flex items-centre justify-between py-4 px-4'>
{/*left logo */}
<div>
    <Link to="/" className='text-2xl font-medium '>
    rabbit
    </Link>
</div>    

   {/*centre logo */}
   <div className='hidden md:flex space-x-6'>
    <Link to="colllections/all?gender=Men" className="text-gray-700 hover:text-black text-sm font-medium uppercase">
    Men</Link>
    <Link to="colllections/all?gender=Women" className="text-gray-700 hover:text-black text-sm font-medium uppercase">
    woMen</Link>
    <Link to="colllections/all?category=Top Wear" className="text-gray-700 hover:text-black text-sm font-medium uppercase">
    top wear</Link>
    <Link to="colllections/all?category=Bottom Wear" className="text-gray-700 hover:text-black text-sm font-medium uppercase">
    bottom wear</Link>
    </div> 
 {/*right logo */}
 <div className='flex items-centre space-x-4'>
  {user && user.role === "admin" && (<Link 
  to="/admin" 
  className="flex items-center bg-black px-2 rounded text-sm text-white h-8"
>
  Admin
</Link>)}
 

   <Link to="/profile" className='hover:text-black'>
   <HiOutlineUser className='h-6 w-6 text-gray-700'/>
   </Link>
   <button  onClick={toggleCartDrawer} className='relative hover:text-black'>
     <HiOutlineShoppingBag className='h-6 w-6 text-gray-700'/>
     { cartItemCount >0  && ( <span className='absolute -top-1 | bg-[#ea2e0e] text-white text-xs rounded-full px-2 py-0.5'>{cartItemCount}</span>
    )}
     </button>
    {/*search */}
    <div className='overflow-hidden'>
    <Searchbar/>
    </div>
    <button onClick={toggleNavDrawer} className='overflow-hidden'>
    <HiBars3BottomRight className='h-6 w-6 text-red-700'/>
    </button> 

 </div>



</nav>
<CartDrower drawerOpen={drawerOpen} toggleCartDrawer={toggleCartDrawer}/>
{/* mobile navigation */}
<div
className={`fixed top-0 left-0 w-3/4 sm:w-1/2 md:w-1/3 h-full bg-white shadow-lg transform transition-transform duration-300 z-50 ${navDrawerOpen?"translate-x-0":"-translate-x-full"}`}>
  <div className='flex justify-end p-4 '>
    <button onClick={toggleNavDrawer}>
      <HiMiniXMark className="h-6 w-6 text-gray-600"/>
    </button>
  </div>
  <div>
  <h2 className='text-xl font-semibold mb-4'>Menu</h2>
  <nav className='space-y-4'>
  <Link to="colllections/all?gender=Men"
    onClick={toggleNavDrawer}
    className='block text-gray-600 hover:text-black'>Men</Link>
     <Link to="colllections/all?gender=Women"
    onClick={toggleNavDrawer}
    className='block text-gray-600 hover:text-black'>Women</Link>
     <Link to="colllections/all?category=Top Wear"
    onClick={toggleNavDrawer}
    className='block text-gray-600 hover:text-black'>top wear</Link>
     <Link to="colllections/all?category=Bottom Wear"
    onClick={toggleNavDrawer}
    className='block text-gray-600 hover:text-black'>bottom wear</Link>
 
 </nav>
  </div>
</div>
</>  

)
}

export default navbar
