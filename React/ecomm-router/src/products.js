import React,{useState,useEffect} from "react";
import {NavLink}from 'react-router-dom';
import axios from 'axios';

const Product=()=>{
    const[productlist,setProductlist]=useState([]);
    useEffect(()=>{
        fetchproduct();
    },[]);

const fetchproduct=async()=>{
    const response=await axios.get("https://fakestoreapi.com/products").then((res)=>{
        console.log(res.data);
        setProductlist(res.data);
    })
    .catch((err)=>{
        console.log("error",err);
    })
    
}
    
 return (
    <div>
      <h2>Featured Products</h2>

      <div className="item-container">
        {productlist.map((product) => (
          <div className="card" key={product.id}>
            <img src={product.image} alt={product.title} />
            <h3>{product.title}</h3>
            <p>INR.{product.price}</p>
            <NavLink to={`/product/${product.id}`}>View Details</NavLink>
          </div>
        ))}
      </div>
    </div>
  );


}
 export default Product;