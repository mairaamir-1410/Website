import React from 'react'
import logo from './assets/logo.jpeg'

function Navbar() {
  return (
    <>
      <div className="fixed top-0 left-0  h-20 w-full bg-amber-950">
        <div>
          <img className="h-20 w-20" src={logo} alt="logo" />
        </div>
      <div className="absolute inset-0 gap-15 mr-10 flex  justify-around items-left content-center text-xl text-white border-b-2 border-white">
        <a href="#">Home</a>
        <a href="#">Menue</a>
        <a href="#">About </a>
        <a href="#">Order</a>
         <a href="#">Contact us</a>
        
      </div>
      </div>
    </>
  )
}

export default Navbar

