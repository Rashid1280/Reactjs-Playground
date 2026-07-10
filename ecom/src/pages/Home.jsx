import React from 'react'
import { useState, useEffect } from 'react'
import ProductCard from '../components/ProductCard';
import { Link } from 'react-router-dom';
const Home = ({onAddToCart}) => {

  const [products, setProducts] = useState([]);

  async function prod() {
    const response = await fetch("https://dummyjson.com/products?limit=3");
    const data = await response.json();
    setProducts(data.products);
  }

  useEffect(()=>{
    prod();
  },[])
  return (
   <>
   <h1>Welcome to My Store</h1>
   {products.map((product)=>(
    <ProductCard key={product.id} name={product.title} price={product.price} onAddToCart={onAddToCart}/>
   ))}
<br />
<Link to={'/products'}>View All</Link>

   </>
  )
}

export default Home