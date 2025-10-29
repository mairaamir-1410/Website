import React from 'react'
import headerImage from '../assets/bakery background.avif'

function Header() {
  return (
    <>
      <div>
        <img  className="h-[250vh] w-[250vh] "src= {headerImage} alt="bakery background" />
        <h1 className ="text-7xl  text-white absolute inset-0 pt-150 font-extrabold">Where Every Bake is a Masterpiece</h1>
        <p className="text-white absolute inset-0 pt-200 text-4xl text-extrabold">Crafted with care and baked fresh daily, our treats bring warmth to every bite.
From classic breads to indulgent pastries, taste the difference quality makes.</p>
<button className="border border-amber-950 text-amber-950 bg-white  w-30 h-20 px-3 py-2   rounded-4xl absolute inset-0 mt-250 ml-20 hover:bg-amber-950 hover:text-white hover:border-white" >About us </button>
      </div>
    </>
  )
}

export default Header
