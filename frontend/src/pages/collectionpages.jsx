import React, { useRef } from 'react'
import {useEffect,useState} from "react"
import {FaFilter} from "react-icons/fa"
import FilterSidebar from '../components/product/FilterSidebar';
import ProductGrid from '../components/product/productgrid';
import SortOptions from '../components/product/sortOptions';
import { useParams, useSearchParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProductsByFilters } from '../redux/slices/productSlice';

const collectionpages = () => {
  const {collection}=useParams()
  const [searchParams]=useSearchParams()
  const dispatch=useDispatch()
  const {products,loading,error}=useSelector((state)=>state.products)
  const queryParams=Object.fromEntries([...searchParams])




  const sidebarRef=useRef(null) 
 const [isSidebarOpen,setIsSidebaropen]=useState(false);

 useEffect(()=>{
  dispatch(fetchProductsByFilters({collection,...queryParams}))
 },[dispatch,collection,searchParams])

 const toggleSidebar=()=>{
    setIsSidebaropen(!isSidebarOpen);

 };
 const handleClickOutside=(e)=>{
    if(sidebarRef.current && !sidebarRef.current.contains(e.target)){
        setIsSidebaropen(false)
    }
 }



 useEffect(()=>{
  {/*add event listener */}
    document.addEventListener("mousedown",handleClickOutside)
    {/* clean event listerner */}
   return ()=>{
    document.removeEventListener("mousedown",handleClickOutside)
   };
 },[])

 

  return (
    <div className='flex flex-col lg:flex-row'>
        {/* mobile filter button */}
        <button onClick={toggleSidebar}   className='lg:hidden border p-2 flex justify-center items-center'>
            <FaFilter className='mr-2'/> Filters
        </button>
        {/* filter sidebar */}

       <div  ref={sidebarRef} className={`${isSidebarOpen?"translate-x-0":"-translate-x-full"} fixed insert-y-0 z-50 left-0 w-64 bg-white overflow-y-auto transition-transform duration-300 lg:static lg:translate-x-0`}>
        <FilterSidebar/>
        </div>
        <div className='flex-grow p-4'>
            <h2 className='text-2xl uppercasemb-4 '>all collection</h2>
            {/*sort option */}
            <SortOptions/> 
            {/*products grid */}
            <ProductGrid products={products} loading={loading} error={error}  />
        </div>


    </div>
  )
}

export default collectionpages

