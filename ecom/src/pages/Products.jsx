import React from 'react'
import { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';

const Products = ({onAddToCart}) => {

  const [products, setProducts] = useState([]);

async function prod() {

  try {
   const response = await fetch("https://dummyjson.com/products?limit=5");
  const data = await response.json();
  setProducts(data.products);
 } catch (error) {
  console.log(error);
 }
}
 
  useEffect(()=>{
prod();
  },[]);

  return (
    <div className="container py-5">
    <h1 className="display-5 fw-bold mb-2">All Products</h1>
    <p className="text-muted mb-4">Browse our complete collection</p>
    <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-3 g-4">
 {products.map((product) =>(
  <div className="col" key={product.id}>
  <ProductCard name={product.title} price={product.price} image={product.thumbnail}onAddToCart={onAddToCart}/>
  </div>
 ))}
    </div>
    </div>
  )
}

export default Products
