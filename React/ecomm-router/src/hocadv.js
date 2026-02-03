import React,{useState,useEffect}from 'react';
function withDataFetch(WrappedComponent,fetchData){
    return function(props)
    {
        const [data,setData]=useState(null);
        const[isLoading,setLoading]=useState(true);
        const[error,setError]=useState(null);
        useEffect(()=>{
            const fetchWrap=async()=>{
                try{
                    const data=await fetchData(props);
                    setData(data);
                    setLoading(false);
                }
                catch(err)
                {
                   setError(err);
                   setLoading(false);
                }
            }
            fetchWrap();
        },[props])
        return(
            <WrappedComponent {...props}
            data={data}
            isLoading={isLoading}
            error={error}
            />
        )
    }
    
}
const fetchProducts=async()=>{
        const response=await fetch('https://fakestoreapi.com/products');
        const data=await response.json();
        return data;
    }
const postsComponent=({
    data,isLoading,error
})=>{
    if(isLoading) return <div>Loading...</div>;
    if(error) return <div>Error: {error.message}</div>;
    return(<ul>
        {data.map(post=>(
            <li key={post.id}>{post.title}</li>
        ))}
    </ul>);
}
const posts=withDataFetch(postsComponent,fetchProducts);
const App4=()=><div><h1>HOC Data Fetching Example</h1><posts/></div>
export default App4;