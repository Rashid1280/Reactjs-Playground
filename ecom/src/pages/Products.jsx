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
    <>
 {products.map((product) =>(
  <ProductCard key={product.id} name={product.title} price={product.price} image={product.thumbnail}onAddToCart={onAddToCart}/>
 ))}
    </>
  )
}

export default Products