import ProductCard from "./ProductCard";

function App(){
    return (
        <>
            <h1>My Store</h1>
           <ProductCard name='bag' price={999}/>
           <ProductCard name='comb' price={100}/>
           <ProductCard name='pods' price={250}/>
        </>
    );
}

export default App;