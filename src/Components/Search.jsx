import React from 'react'

function Search() {
  return (
    <>
    <div className="bg-amber-50 h-25 w-full">
        <input
         className="border borderborder-black h-15 w-150 rounded-3xl mt-5 ml-10 pl-10 text-2xl" 
         type="text"
          placeholder="Enter Product Name "/>
          <button className="border border-white hover:scale-110 w-60 bg-amber-950 ml-5 mt-5 text-white rounded-2xl text-2xl">Order Now</button>

    </div>
    
    </>
  )
}

export default Search