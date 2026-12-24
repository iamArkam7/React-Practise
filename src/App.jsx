function Product(props) {
    return( 
         <div>
          <h2>  Name:{props.name}</h2>,
           <h2> Price:{props.price}</h2>,
          <h2>Brand:{props.brand}</h2>
         </div>
    ); 
}

function App(){
   return (
    <div>
      <Product name="Laptop" 
       price= {5000} 
       brand="Lenovo"/>
      
      <Product name="Mobile" 
      price={20000} 
      brand="SAMSUNG"/>

      <Product name="Headphones"
      price={3000}
      brand="BOAT"/>
                   


    </div>

   );
}

export default App;