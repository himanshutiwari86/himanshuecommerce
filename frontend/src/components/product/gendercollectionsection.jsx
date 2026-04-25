import React from 'react'
import {Link} from 'react-router-dom'
import menscollectionimage from "../../assets/mens-collection.webp"
import womenscollectionimage from "../../assets/womens-collection.webp"


const gendercollectionsection = () => {
  return (
    <div>
      <section className='py-16 px-4 lg:px-0'>
        <div className='container mx-auto flex flex-col md:flex-row gap-8'>
            {/*women's collection */}
            <div className='relative flex-1'>
                <img src={womenscollectionimage} alt="womens-collection" className='w-full h-[700px] object-cover'/>
                <div className='absolute bottom-8 left-8 bg-white bg-opacity-90 p-4'>
                    <h2 className='text-2xl font-bold text-gray-900 mb-3'> women's collection</h2>
                    <Link to="/collections/all?gender=Women" className='text-gray-900 underline'>shop now</Link>
                </div>
            </div>
            {/*men's collection */}
            <div className='relative flex-1'>
                <img src={menscollectionimage} alt="womens-collection" className='w-full h-[700px] object-cover'/>
                <div className='absolute bottom-8 left-8 bg-white bg-opacity-90 p-4'>
                    <h2 className='text-2xl font-bold text-gray-900 mb-3'> women's collection</h2>
                    <Link to="/collections/all?gender=men" className='text-gray-900 underline'>shop now</Link>
                </div>
            </div>
        </div>
      </section>
    </div>
  )
}

export default gendercollectionsection
