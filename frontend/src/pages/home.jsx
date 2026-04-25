import React, { useEffect, useState } from 'react'
import Hero from '../components/layout/hero'
import Gendercollection from '../components/product/gendercollectionsection'
import NewArrivals from '../components/product/newarrivals'
import Productdetails from '../components/product/productdetails'
import ProductGrid from '../components/product/productgrid'
import Featuredcollection from '../components/product/featuredCollection'
import FeaturesSection from '../components/product/featuresSection'
import { useDispatch,useSelector } from 'react-redux'
import { fetchProductDetails, fetchProductsByFilters } from '../redux/slices/productSlice'
import axios from 'axios'






const Home = () => { 
   const dispatch= useDispatch();
   const {products,loading,error}= useSelector((state)=>state.products);
   const [bestSellerProduct,setBestSellerProduct]=useState(null)
useEffect(()=>{
  //fetch products for a specific collection 
  dispatch(
    fetchProductsByFilters({
      gender:"Women",
      category:"Bottom Wear",
      limit:8,
    })
  )
  //Fetch best seller product
  const fetchBestSeller= async()=>{
    try{
      const response= await axios.get(
        `${import.meta.env.VITE_BACKEND_URL}/api/products/best-seller`
      )
      setBestSellerProduct(response.data)
    }catch(error){
      console.error(error)
    }
  }
  fetchBestSeller()
},[dispatch])


  return (
    <div>
      <Hero/>
      <Gendercollection/>
      <NewArrivals/>
      {/*best sellers */}
      <h2 className='text-3xl text-center font-bold mb-4'>Best seller</h2>
      {bestSellerProduct ? (<Productdetails productId={bestSellerProduct._id}/>):(
        <p className='text-center '  >Loading best seller product...</p>
      )}
      <Productdetails/>
      <div className='container mx-auto'>
        <h2 className='text-3xl text-center font-bold mb-4'>Top wear for women</h2>
        <ProductGrid products={products} loading={loading} error={error}/>

      </div>
      <Featuredcollection/>
      <FeaturesSection/>

    </div>
  )
}

export default Home
