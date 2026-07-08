import ProductCard from "./ProductCard";
import { useState } from "react";

function App(){
     const [count, setCount] = useState(0);
      const products = [
  { id: 1, name: "Leather Bag", price: 999 },
  { id: 2, name: "Wallet", price: 499 },
  { id: 3, name: "Belt", price: 299 },
  { id: 4, name: "Comb", price: 49 },
];
    return (
        <>
            {/* <h1>My Store With Props</h1>
           <ProductCard name='bag' price={999}/>
           <ProductCard name='comb' price={100}/>
           <ProductCard name='pods' price={250}/> */}


          {/* <h1>Add, Remove and Reset Items In Cart</h1>
          <h2>Items in the Carts are {count}</h2>
          <span><button onClick={()=>setCount(count+1)}>Add Items</button></span>
          <br />
          <span><button onClick={()=>{
            if(count>0)setCount(count-1)
          }}>Remove Items</button></span>
          <br />
          <span><button onClick={()=>setCount(0)}>Clear Items</button></span> */}
           <h1>My store</h1>
           <h2>Items in cart: {count}</h2>
         

        {
          products.map(product =>(
            <div key={product.id}>Mystore
            <h2>{product.name}</h2>
            <p>{product.price}</p>
            <button onClick={()=>setCount(count+1)}>Add to cart</button>
            <br /></div>
          ))
        }


        </>
    );
}

export default App;