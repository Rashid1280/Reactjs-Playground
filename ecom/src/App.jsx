import React, { useState } from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Home from "./pages/Home";
import Cart from "./pages/Cart";
import Products from "./pages/Products";
import Navbar from './components/Navbar';

const App = () => {
    const [cartCount, setCartCount] = useState(0);
  return (
    <>
    <BrowserRouter>
    <Navbar cartCount={cartCount} />
    <Routes>
        <Route path="/" element={<Home onAddToCart={()=>setCartCount(cartCount+1)}/>}/>
        <Route path="/cart" element={<Cart/>}/>
        <Route path="/products" element={<Products onAddToCart={()=>setCartCount(cartCount+1)}/>}/>
    </Routes>
    </BrowserRouter>
    </>
  )
}

export default App