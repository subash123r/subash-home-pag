import React from 'react'


function Home() {
  return (
   <div
  className="bg-cover bg-center h-screen flex  flex-col items-center justify-center"
  style={{
    backgroundImage:
      "url('https://img.magnific.com/free-photo/empty-boutique-shopping-centre_482257-78792.jpg?semt=ais_hybrid&w=740&q=80')",
  }}
>
  <div className="bg-black/50 p-8 rounded-lg flex flex-col">
    <h1 className="text-white text-5xl font-bold">
      Welcome to My Store
    </h1>
  </div>
  <div className='mt-5 p-5 text-xl text-bold  bg-gray-100/30  rounded-2xl'>
    <h2 className='bg-gradient-to-r from-yellow-700 to-pink-700 bg-clip-text text-transparent'>Discover elegant dresses for every occasion. Timeless style meets modern sophistication.</h2>
    </div>

    <div className='mt-5 bg-white italic text-xl rounded-xl hover:bg-gray-500 hover:text-white '>
      <button className='w-full p-3  '>shop now</button>
    </div>

  
</div>
  )
  }

export default Home