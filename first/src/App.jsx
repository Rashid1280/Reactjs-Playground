// import ProductCard from "./ProductCard";
// import { useState, useEffect  } from "react";

// function App(){
//      const [count, setCount] = useState(0);
//       const products = [
//   { id: 1, name: "Leather Bag", price: 999 },
//   { id: 2, name: "Wallet", price: 499 },
//   { id: 3, name: "Belt", price: 299 },
//   { id: 4, name: "Comb", price: 49 },
// ];

// const [products, setProducts] = useState([]);

// const [loading, setLoading] = useState(true);
// useEffect(() => {
//     fetch("https://dummyjson.com/products?limit=5")
//       .then(res => res.json())
//       .then(data => {setProducts(data.products)
//        setLoading(false)});
       
//   }, []);

// const [cartCount, setCartCount] = useState(0)
//     return (
//         <>
//             <h1>My Store With Props</h1>
//            <ProductCard name='bag' price={999}/>
//            <ProductCard name='comb' price={100}/>
//            <ProductCard name='pods' price={250}/>


//           <h1>Add, Remove and Reset Items In Cart</h1>
//           <h2>Items in the Carts are {count}</h2>
//           <span><button onClick={()=>setCount(count+1)}>Add Items</button></span>
//           <br />
//           <span><button onClick={()=>{
//             if(count>0)setCount(count-1)
//           }}>Remove Items</button></span>
//           <br />
//           <span><button onClick={()=>setCount(0)}>Clear Items</button></span>
          


//            <h2>Items in cart: {count}</h2>
         
//         {
//           products.map(product =>(
//             <div key={product.id}>Mystore
//             <h2>{product.name}</h2>
//             <p>{product.price}</p>
//             <button onClick={()=>setCount(count+1)}>Add to cart</button>
//             <br /></div>
//           ))
//         }




// {loading?(
//   <h2>Loading...</h2>
// ) : (

// products.map(product => (

//         <div key={product.id}>
//           <h2>{product.title}</h2>
//           <p>₹{product.price}</p>
//         </div>
//       )))}

//  {cartCount == 0 && <p>You have is empty</p>}
//       {cartCount > 0 && <p>You have {cartCount} items</p>}
//       <br />
//       <button onClick={()=>setCartCount(cartCount+1)}>Add Items in cart</button>

//         </>
//     );
// }

// export default App;









import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./Home";
import About from "./About";
import Products from "./Products";

function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Home</Link> | 
        <Link to="/about">About</Link> |
        <Link to="./Products">Products</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/Products" element={<Products/>}/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;