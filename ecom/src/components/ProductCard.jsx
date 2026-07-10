import React from 'react'

const ProductCard = ({name, price, image, onAddToCart}) => {
  return (
    <>
    <h2>{name}</h2>
    <p>{price}</p>
    <img src={image} alt="This is an image" />
    <button onClick={onAddToCart}>Add to cart</button>
    </>
  )
}

export default ProductCard