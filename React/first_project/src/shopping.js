import React from "react";
function Shopping()
{
   
        return(
               <div>
                 <h2>shopping component</h2>
                 <Product name="watch" price="150" brand="keysight" nname="micro" pprice="200"/>
               </div>
        )
    
}
function Product (props)
{
    
        return(
          <div>
            <h2>product list</h2>
            <Watch name={props.name} price={props.price} brand={props.brand}/>
            <Micro name={props.nname} price={props.pprice}/>
          </div>     
        )
   
}
function Watch(props) 
{
   
        return(
          <div>
            <h3>product detail {props.name}</h3>
            <p>watch name {props.name}</p>
            <p>watch price {props.price}</p>
            <p>watch brand {props.brand}</p>

          </div>     
        )
    
}
function Micro (props)
{
   
        return(
          <div>
            <h3>product detail {props.name}</h3>
            <p>micro name {props.name}</p>
            <p>micro price {props.price}</p>
            

          </div>     
        )
    
}


export default Shopping;