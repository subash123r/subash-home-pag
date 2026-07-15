import React, { useState } from 'react'

function Product({product,addtocart,incment}) {
 


  return (
    
  <div className="p-8">
    
  <h1 className="text-3xl font-bold text-center mb-8">
    Shop by Category
  </h1>

  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

{product.map((products)=>(
<div key={products.id} className="border rounded-lg shadow-lg p-4 hover:shadow-xl transition" >
      <img src={products.image} alt={products.title} />
      <h2 className='text-black items-center'>{products.name}</h2>
      <p className="text-gray-600">{products.description}</p>
      <p className="bg-red"> rs:-{products.price}</p>
      <button   onClick={() => {
    addtocart(products);
    incment();
  
  }}  className="mt-4 w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">
        View Products
      </button>
    </div>
))}
    

    

  </div>
</div>
  )
}

export default Product