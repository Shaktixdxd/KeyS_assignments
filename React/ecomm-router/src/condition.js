import React,{useSate} from 'react'
function LoginStatus()
{
    const [isLoggedIn,setIsLoggedIn]=React.useState(false);
    return(
        <>
        <h2>user authentication</h2>
        {isLoggedIn ?(
        <>
        <h2>Logged In</h2>
        <button  onClick={()=>setIsLoggedIn(false)}>Logout</button></>
        
       ) : (
        <>
        <h2>Not Logged In</h2>
        <button  onClick={()=>setIsLoggedIn(true)}>Login</button></>
       )}
        </>
    )
}
export default LoginStatus;