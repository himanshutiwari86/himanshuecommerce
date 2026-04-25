import { React,  useEffect } from 'react'
import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'

const FilterSidebar = () => {
const [searchParams,setSearchParams]=useSearchParams();
const navigate=useNavigate();


const [filters,setfilters]=useState({
    category:"",
    gender:"",
    color:"",
    size:[],
    material:[],
    brand:[],
    minPrice:0,
    maxPrice:100,
}) ;

const [priceRange,setPriceRange]=useState([0,100])
const categories =["Top Wear","Bottom Wear"]
const colors =["Red","Blue","Black","Green","Yellow"]
const sizes =["Xs","S","M"]
const materials =["Cotton","Wool","Denim","Polyster"]
const brands=["Urban ","Modern fit","Street style","Chicstyle"]
const genders =["Men","Women"]

useEffect(()=>{
    const params=Object.fromEntries([...searchParams])
    setfilters({
      category:params.category||"",
      gender:params.gender||"",
      color:params.color||"",
     size:params.size? params.size.split(","):[],
     material:params.material? params.material.split(","):[],
     brand:params.brand? params.brand.split(","):[],
     minPrice:params.minPrice||0,
     maxPrice:params.maxPrice||100,
      
    })
  
      // Ensure params.maxPrice is a number, defaulting to 100
      setPriceRange([0,params.maxPrice || 100]);
},[searchParams]);

const handleFilterChange=(e)=>{
  const {name,value,checked,type}=e.target
  
  let newFilters={...filters};
  if(type==="checkbox"){
    if(checked){
      newFilters[name]=[...(newFilters[name]||[]),value]
    } else {
      newFilters[name]=newFilters[name].filter((item)=>item!==value);

    } 
  } else {
      newFilters[name]=value
    }
    setfilters(newFilters)
    updateURLParams(newFilters)
    console.log(newFilters)

  }
  const updateURLParams=(newFilters)=>{
    const params=new URLSearchParams();
    Object.keys(newFilters).forEach( (key) => {
      if(Array.isArray(newFilters[key]) && newFilters[key].length>0){
        params.append(key,newFilters[key].join(","));
      } else if(newFilters[key]){
        params.append(key,newFilters[key]);
      }
    }
      
    );
    setSearchParams(params)
    navigate(`?${params.toString()}`);
  }


 const handlePriceChange=(e)=>{
  const newPrice =e.target.value
  setPriceRange([0,newPrice])
    const newFilters={...filters,minPrice:0,maxPrice:newPrice}
    setfilters(filters)
    updateURLParams(newFilters)

  
 }




  return (
    <div className='p-4'>
      <h3 className='text-xl font-medium text-gray-800 mb-4'>Filter</h3>
      {/* category filter */}
      <div className='mb-6'>
        <label className='block text-gray-600 font-medium mb-2 '>category</label>
        {categories.map((category)=>(
          <div   key={category} className='flex items-center mb-1'>
            <input checked={filters.category === category} value={category} onChange={handleFilterChange} type="radio" name='category' className='mr-2 h-4 w-4 text-blue-500 focus:ring-blue-400 border-gray-300'/>
           <span className='text-gray-700'>{category}</span>
          </div>
        ))}
      </div>
      {/* gender filter */}
      <div className='mb-6'>
        <label className='block text-gray-600 font-medium mb-2 '>Gender</label>
        {genders.map((gender)=>(
          <div key={gender} className='flex items-center mb-1'>
            <input  checked={filters.gender === gender}   value={gender} onChange={handleFilterChange} type="radio" name='gender' className='mr-2 h-4 w-4 text-blue-500 focus:ring-blue-400 border-gray-300'/>
           <span className='text-gray-700'>{gender}</span>
          </div>
        ))}
      </div>
      {/*color filter */}
      <div className='mb-6'>
        <label className='bloc text-gray-600 font-medium mb-2 '>color</label>
        <div className='flex flex-wrap gap-2'>
          {colors.map((color)=>(
            <button value={color} onClick={handleFilterChange}  key={color} name="color" className={`w-8 h-8 rounded-full border border-gray-300 cursor-pointer transition hover:scale-105 ${filters.color===color? "ring-2 ring-blue-500" :""} `} style={{backgroundColor:color.toLowerCase()}}  ></button>
          ))}
        </div>
      </div>
      {/*size filter */}
      <div className='mb-6'>
        <label className='block text-gray-600 font-medium mb-2'>Size</label>
        {sizes.map((size)=>(
          <div key={size} className='flex items-center mb-1' >
            <input checked={filters.size.includes(size)} value={size} onChange={handleFilterChange}  type="checkbox" name="size" className='mr-2 h-4 w-4 text-blue-500 focus:ring-blue-400 border-gray-300 '    />
            <span className='text-gray-700'>{size}</span>
          </div>
        ))}
      </div>
      {/*material filter */}
            <div className='mb-6'>
        <label className='block text-gray-600 font-medium mb-2'>material</label>
        {materials.map((material)=>(
          <div key={material} className='flex items-center mb-1' >
            <input checked={filters.material.includes(material)} value={material} onChange={handleFilterChange} type="checkbox" name="material" className='mr-2 h-4 w-4 text-blue-500 focus:ring-blue-400 border-gray-300 '    />
            <span className='text-gray-700'>{material}</span>
          </div>
        ))}
      </div>
            {/*brand filter */}
            <div className='mb-6'>
        <label className='block text-gray-600 font-medium mb-2'>brand</label>
        {brands.map((brand)=>(
          <div key={brand} className='flex items-center mb-1' >
            <input checked={filters.brand.includes(brand)} value={brand} onChange={handleFilterChange} type="checkbox" name="brand" className='mr-2 h-4 w-4 text-blue-500 focus:ring-blue-400 border-gray-300 '    />
            <span className='text-gray-700'>{brand}</span>
          </div>
        ))}
      </div>
      {/*price filter */}
      <div className='mb-8'>
        <label className='block text-gray-600 font-medium mb-2'> price range</label>
        <input value={priceRange[1]} onChange={handlePriceChange} type="range" name="priceRange" min={0} max={100} className='w-full h-2 bg-gray-300 rounded-lg appearance-none cursor-pointer'   />
        <div className='flex justify-between text-gray-600 mt-2'>
          <span>$0</span>
          <span>${priceRange[1]}</span>
        </div>
      </div>

    </div>
  )
}

export default FilterSidebar
