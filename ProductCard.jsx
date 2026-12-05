import React  from "react";
import './Product.css'

export default function Pruduct(){
    const culcdiscuot=(price,discount)=>price-(price*discount/100)
    const product={nameProduct:'iPhone' ,price:1200}
    const {nameProduct,price}=product   
    const discount=10
   
    const relatedProducts=['Phone','smartwatch','headphone']

    return(
        <>
        <h1 style={{marginLeft:'650px'}}> Task</h1>
        <div className="continer">
           
            <div className="product">        
             <h1 className="header">Product:{nameProduct}</h1>
             <p>Price: {culcdiscuot(price,discount)}</p>  
           </div> 
           <div className="icon">👉🏻</div>
           <div className="child"> 
        <ul>{relatedProducts.map(item=><li key={item}>{item}</li> )}</ul>   
        </div> 
        
        </div>
        </>

    )
}