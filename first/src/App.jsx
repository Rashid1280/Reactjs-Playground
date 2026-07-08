import ProductCard from "./ProductCard";
import { useState } from "react";

function App(){
     const [count, setCount] = useState(0);
    return (
        <>
            {/* <h1>My Store With Props</h1>
           <ProductCard name='bag' price={999}/>
           <ProductCard name='comb' price={100}/>
           <ProductCard name='pods' price={250}/> */}

          <h1>Add, Remove and Reset Items In Cart</h1>
          <h2>Items in the Carts are {count}</h2>
          <span><button onClick={()=>setCount(count+1)}>Add Items</button></span>
          <br />
          <span><button onClick={()=>{
            if(count>0)setCount(count-1)
          }}>Remove Items</button></span>
          <br />
          <span><button onClick={()=>setCount(0)}>Clear Items</button></span>

        </>
    );
}

export default App;