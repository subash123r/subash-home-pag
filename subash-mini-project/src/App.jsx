import { useMemo, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Navbar from './Components/Navbar'
import Home from './Components/Home'
import Product from './Components/Product'
import Cart from './Components/Cart'
import { useCallback } from 'react'
import Subpro from './Components/Subpro'
import Footer from './Components/Footer'

function App() {
     const [open,setopen]=useState(false)
     const [count,setcount]=useState(0)
     const [Cartitem,setCartitem]=useState([])
     const [cartinc,setcartinc]=useState(
       [
  {
    id: "1",
    name: "Royal Silk Saree",
    price: 199,
    category: "Traditional",
    image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=600",
    isNew: true,
    description: "Premium silk saree with elegant golden border, perfect for weddings and festive occasions.",
  },
  {
    id: "2",
    name: "Denim Jacket",
    price: 129,
    category: "Casual",
    image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=600",
    description: "Classic blue denim jacket with a modern fit for everyday fashion.",
  },
  {
    id: "3",
    name: "Men's Formal Suit",
    price: 399,
    category: "Formal",
    image: "https://images.unsplash.com/photo-1593032465171-8bd0f0e9d4c9?w=600",
    description: "Slim-fit formal suit designed for office meetings and special events.",
  },
  {
    id: "4",
    name: "Women's Hoodie",
    price: 99,
    category: "Winter",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600",
    description: "Soft cotton hoodie that keeps you warm and comfortable during winter.",
  },
  {
    id: "5",
    name: "Running Shoes",
    price: 149,
    category: "Footwear",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
    description: "Lightweight running shoes with breathable mesh and cushioned sole.",
  },
  {
    id: "6",
    name: "Leather Handbag",
    price: 179,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600",
    isNew: true,
    description: "Stylish genuine leather handbag with spacious compartments for daily use.",
  }
]
     )
     const [product , setproducts]=useState(
     [
   {
     id: '1',
     name: 'Elegant Evening Gown',
     price: 299,
     category: 'Evening',
     image: 'https://images.unsplash.com/photo-1678637803637-514841dd08e2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwZHJlc3MlMjBmYXNoaW9ufGVufDF8fHx8MTc2MTUyNDM4NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
     isNew: true,
     description: 'Stunning floor-length evening gown with intricate detailing. Perfect for formal events and special occasions.',
   },
   {
     id: '2',
     name: 'Summer Floral Dress',
     price: 89,
     category: 'Casual',
     image: 'https://images.unsplash.com/photo-1639504204952-77be258da9cc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdW1tZXIlMjBkcmVzcyUyMHdvbWFufGVufDF8fHx8MTc2MTU1Mjk3MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
     discount: 20,
     description: 'Light and breezy summer dress with beautiful floral patterns. Ideal for warm weather and outdoor events.',
   },
   {
     id: '3',
     name: 'Classic Black Gown',
     price: 349,
     category: 'Evening',
     image: 'https://images.unsplash.com/photo-1567409928336-730decd96b00?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxldmVuaW5nJTIwZ293bnxlbnwxfHx8fDE3NjE1NTA2MDF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
     description: 'Timeless black evening gown with elegant silhouette. A wardrobe essential for every sophisticated woman.',
   },
  
 ])

 const removev=(id)=>{
  setCartitem((prev)=>prev.filter((prod)=>prod.id !== id))
 }

 
 const incment=()=>{
  setcount(count + 1)
 }
 const addtocart=useCallback((item)=>{
   const cartalert= Cartitem.some((cart)=>cart.id === item.id)
    if(cartalert){
   alert("add")
  return
}
  setCartitem((prev)=>[...prev, item])
 },[Cartitem])

 const isopen=()=>{
  setopen(true)
 }

  const isclose=()=>{
  setopen(false)
 }

  return (
   <div className='bg-gray-300'>
     <Navbar  isopen={isopen} incment={incment} count={Cartitem.length} />
     <Home/>
     <Product product={product} setproducts={setproducts} addtocart={addtocart} incment={incment}/>
     {
      open && <Cart isclose={isclose} Cartitem={Cartitem} removev={removev} />
     }

     <Subpro setcartinc={setcartinc} cartinc={cartinc} addtocart={addtocart} incment={incment}/>
     <Footer/>
   </div>
  )
}

export default App
