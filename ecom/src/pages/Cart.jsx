import React from 'react'

const Cart = ({cartCount}) => {
  return (
   <div className="container py-5">
   <h1 className="display-5 fw-bold mb-4">Your Cart </h1>
   <div className="card shadow-sm border-0">
   <div className="card-body text-center py-5">
   <h2 className="h4 text-muted">{cartCount==0?`cart is empty`: `Items on your cart: ${cartCount}` }</h2>
   </div>
   </div>
   </div>
  )
}

export default Cart
