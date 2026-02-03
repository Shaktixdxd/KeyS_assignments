import React,{useState,useMemo} from "react";
function Product()
{
    const [price]=useState(1000);
    const [discount]=useState(10);
    const [quantity,setQuantity]=useState(1);
    const finalprice=useMemo(()=>{
        console.log("calculating final price");
        return price-(price*discount/100);
    },[price,discount]); //memo will run only when price or discount changes
    return(
        <div>
            <h2>Final Price: {finalprice}</h2>
            <h3>Quantity:{quantity}</h3>
            <button onClick={()=>setQuantity(quantity+1)}>Increase quantity</button>
        </div>
    )
}
export default Product;