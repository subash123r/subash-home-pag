import React from 'react'

function Navbar({isopen,count}) {
  return (
<nav className="bg-gradient-to-r from-blue-500 to-purple-500/30 sticky w-full top-0 ">
  <div className="flex items-center justify-between p-5">

    {/* Logo */}
    <h1 className="text-4xl italic font-bold text-white">
      <button>Subash</button>
    </h1>

    {/* Menu */}
    <ul className="flex items-center space-x-8 text-white font-medium">
      <li className="cursor-pointer hover:text-yellow-300">Home</li>
      <li className="cursor-pointer hover:text-yellow-300">Product</li>
      <li className="cursor-pointer hover:text-yellow-300">Sub-Product</li>
      <li className="cursor-pointer hover:text-yellow-300">Footer</li>
    </ul>

    {/* Cart Button */}
    <button onClick={isopen} className="bg-white text-blue-600 px-4 py-2 rounded-lg font-semibold hover:bg-gray-200">
      Cart{count}
    </button>

  </div>
</nav>
  )
}

export default Navbar