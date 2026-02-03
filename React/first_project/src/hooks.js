import React,{useState,useEffect} from "react";
function Countapp()
{
    const[count,setCount]=useState(0);
    const[name,setName]=useState({firstname:"Jigar",lastname:"Jat"});
    const[title]=useState("trainer");
    // useEffect(()=>{
        
    //     setName({firstname:"jay",lastname:"patel"})
    // },[]);
     useEffect(()=>{
        
        const timer=setTimeout(() => {
          setName({firstname:"jay",lastname:"patel"})  
        }, 3000)
        return()=>clearTimeout(timer);
    },[]);
    return(
        <div>
            I clicked {count} times
            <button onClick={()=>{setCount(count+1)}}>click me</button>
            <h3>Title:{title}</h3>
            <h3>{name.firstname} {name.lastname}</h3>
            </div>
    )
}
export default Countapp;
