/*import React from 'react'
import { useSearchParams } from 'react-router-dom'

const sortOptions = () => {
  const [searchParams,setSearchParams]=useSearchParams()

  const handleSortchange=(e)=>{
    const sortBy=e.target.value;
    searchParams.set("sortBy",sortBy)
    setSearchParams(searchParams)
  }



  return (
    <div className='mb-4 flex items-center justify-end'>
      <select id='sort' value={searchParams.get("sortBy") || ""} onChange={useSearchParams} className='border p-2 rounded-md focus:outline-none' >
        <option value="">Default</option>
        <option value="priceAsc">price:Low to high</option>
        <option value="priceDesc">price:high to low</option>
        <option value="popularity">popularity</option>
      </select>
      
    </div>
  )
}

export default sortOptions
*/


import React from "react";
import { useSearchParams } from "react-router-dom";

const SortOptions = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const handleSortChange = (e) => {
    const sortBy = e.target.value;
    searchParams.set("sortBy", sortBy);
    setSearchParams(searchParams);
  };

  return (
    <div className="mb-4 flex items-center justify-end">
      <select
        id="sort"
        value={searchParams.get("sortBy") || ""}
        onChange={handleSortChange} // ✅ use the handler, not the hook
        className="border p-2 rounded-md focus:outline-none"
      >
        <option value="">Default</option>
        <option value="priceAsc">Price: Low to High</option>
        <option value="priceDesc">Price: High to Low</option>
        <option value="popularity">Popularity</option>
      </select>
    </div>
  );
};

export default SortOptions;

