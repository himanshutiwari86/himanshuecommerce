
import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate, useParams } from 'react-router-dom'
import {  fetchProductDetails } from '../../redux/slices/productSlice'
import axios from 'axios'
import { updateProduct } from '../../redux/slices/adminProductSlice'

const EditProductPage = () => {
  const dispatch=useDispatch()
  const navigate=useNavigate()
  const {id}=useParams()
  const {selectedProduct,loading,error}=useSelector((state)=>state.products)



    const [productData,setProductData]=useState({
        name:"",
        description:"",
        price:0,
        sku:"",
        category:"",
        brand:"",
        sizes:[],
        colors:[],
        collections:"",
        material:"",
        gender:"",
        images:[
          
        ]

    })

    const [uploading,setuploading]=useState(false)
    useEffect(()=>{
        if(id){
            dispatch(fetchProductDetails(id))
        }
    },[dispatch,id])
     
    useEffect(()=>{
        if(selectedProduct){
            setProductData(selectedProduct) }
    },[selectedProduct])
     
  
    const handleChange=(e)=>{
        const {name,value}=e.target;
        setProductData((prevData)=>({...prevData,[name]:value}))
    }
    const handleImageUpload= async (e)=>{
        const file=e.target.files[0]
        console.log(file)
        const formData= new FormData()
        formData.append("image",file)

        try {
            setuploading(true)
            const {data}=await axios.post(`${import.meta.env.VITE_BACKEND_URL}/api/upload`,
                formData,
                {
                    headers:{"Content-Type":"multipart/form-data"}
                }
            );
            setProductData((prevData)=>({
                ...prevData,
                images:[...prevData.images,{url:data.imageUrl,altText:""}]
            }))
            setuploading(false)
        } catch (error) {
            console.error(error)
            setuploading(false)
        }
    }
  
    const handleSubmit=(e)=>{
        e.preventDefault()
        console.log(productData)
        dispatch(updateProduct({id,productData}))
        navigate("/admin/products")
    }

    if(loading)return <p>Loading...</p>
    if(error)return <p>Error:{error}</p>
 

  return (
    <div className='max-w-5xl mx-auto p-6 shadow-md rounded-md' >
        <h2 className='text-3xl font-bold mb-6 '  >Edit Products</h2>
         <form onSubmit={handleSubmit}   >
            {/*Name */}
            <div className='mb-6'>
                <label className='block font-semibold mb-2' >Product Name</label>
                <input type='text' name='name' value={productData.name} onChange={handleChange} className='w-full border border-gray-300 rounded-md p-2' required />

            </div>
             {/*description */}
            <div className='mb-6'>
                <label className='block font-semibold mb-2' >Description</label>
                <textarea type='text' name='description' value={productData.description} onChange={handleChange} className='w-full border border-gray-300 rounded-md p-2' rows={4}  required />

            </div>
             {/*price */}
             <div className='mb-6'>
                <label className='block font-semibold mb-2' >Price</label>
                <input type='number' name='price' value={productData.price} onChange={handleChange} className='w-full border border-gray-300 rounded-md p-2' required />

            </div>
            {/*count in stock */}
            <div className='mb-6'>
                <label className='block font-semibold mb-2' >count in stock</label>
                <input type='number' name='countInStock' value={productData.countInStock} onChange={handleChange} className='w-full border border-gray-300 rounded-md p-2' required />

            </div>
              {/*sku*/}
              <div className='mb-6'>
                <label className='block font-semibold mb-2' >SKU</label>
                <input type='text' name='sku' value={productData.sku} onChange={handleChange} className='w-full border border-gray-300 rounded-md p-2' required />

            </div>
            {/*sizes*/}
            <div className='mb-6'>
                <label className='block font-semibold mb-2' >Size (comma-separated)</label>
                <input type='text' name='sizes' value={productData.sizes.join(",")} onChange={(e)=>setProductData({...productData,sizes:e.target.value.split(",").map((size)=>size.trim()),})} className='w-full border border-gray-300 rounded-md p-2' required />

            </div>
             {/*co0lors*/}
             <div className='mb-6'>
                <label className='block font-semibold mb-2' >Colors (comma-separated)</label>
                <input type='text' name='colors' value={productData.colors.join(",")} onChange={(e)=>setProductData({...productData,colors:e.target.value.split(",").map((color)=>color.trim()),})} className='w-full border border-gray-300 rounded-md p-2' required />

            </div>
           
            {/* Image Upload */} 
            <div className='mb-6 '> 

                <label className='block font-semibold mb-2' >Upload Image</label>
                 <input className="inline-block px-4 py-2 bg-blue-600 text-white font-medium text-sm rounded-lg shadow hover:bg-blue-700 cursor-pointer transition" type='file' onChange={handleImageUpload} required />
                 {uploading && <p>Uploading image ...</p>}
                  <div className='flex gap-4 mt-4' > {productData.images.map((image,index)=>( <div key={index} > 
                    <img src={image.url} alt={image.altText || "product Image"} className='w-20 h-20 object-cover rounded-md shadow-md' /> </div> ))} </div> 
            </div>

           <button className='w-full bg-green-500 text-white py-2  rounded-md hover:bg-green-600 transition-colors' type='submit'  >Update Product </button>
         </form>
    </div>
  )
}

export default EditProductPage
