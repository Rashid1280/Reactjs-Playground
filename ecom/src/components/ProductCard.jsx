import React from 'react'

const ProductCard = ({name, price, image, onAddToCart}) => {
  return (
    <div className="card h-100 shadow-sm border-0">
    <img src={image} alt="This is an image" className="card-img-top object-fit-cover" style={{ height: '200px' }} />
    <div className="card-body d-flex flex-column">
    <h2 className="card-title h5 mb-2">{name}</h2>
    <p className="card-text text-primary fw-bold fs-5 mb-3">${price}</p>
    <button className="btn btn-primary mt-auto w-100" onClick={onAddToCart}>Add to cart</button>
    </div>
    </div>
  )
}

export default ProductCard
