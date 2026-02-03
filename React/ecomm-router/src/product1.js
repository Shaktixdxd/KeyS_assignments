import React, { useState, useEffect } from 'react';
import { NavLink, useParams } from 'react-router-dom';
import axios from 'axios';

const Product1 = () => {
  const { id } = useParams();
  const [item, setItem] = useState({});
  

  useEffect(() => {
fetchProduct();}, [id]);
   const fetchProduct = async () => {
      try {
        const res = await axios.get(`https://fakestoreapi.com/products/${id}`);
       setItem(res.data);
          } catch (err) {
        console.error('Failed to fetch product', err);
        }
    };

  

  return (
    <div className="product-detail">
      <div>
        <img src={item.image} alt={item.title} className="prod-image" />
      </div>

      <div>
        <h1>{item.category}</h1>
        <h3>{item.title}</h3>
        <p>{item.description}</p>
        <p>
          <strong> Price: INR. {item.price}</strong>
        </p>
      </div>

      <div className="back">
        <NavLink to="/home"> Featured Products - Back</NavLink>
      </div>
    </div>
  );
};

export default Product1;
