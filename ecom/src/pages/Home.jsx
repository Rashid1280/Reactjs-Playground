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
   <div className="container py-5">
   <h1 className="display-4 fw-bold text-center mb-2">Welcome to My Store</h1>
   <p className="text-center text-muted mb-5">Discover our featured products</p>
   <div className="row row-cols-1 row-cols-md-3 g-4 mb-5">
   {products.map((product)=>(
    <div className="col" key={product.id}>
    <ProductCard name={product.title} price={product.price} image={product.thumbnail} onAddToCart={onAddToCart}/>
    </div>
   ))}
   </div>
   <div className="text-center">
   <Link className="btn btn-outline-primary btn-lg px-4" to={'/products'}>View All</Link>
   </div>
   </div>
  )
}

export default Home
