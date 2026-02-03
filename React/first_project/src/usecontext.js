import React,{useContext} from "react";
let Numbercontext=React.createContext(2000);
let Plan=React.createContext("Basic");



function App2()
{
    return(
        <div>
        <Numbercontext.Provider value={{val1:3500,val2:20}}>
           <Cart/>
           <Dash/> 
        </Numbercontext.Provider>
        <Plan.Provider value={"premium"}>
            <Cart/>
        </Plan.Provider>
        <Productpage/>
        </div>
    )
}
function Cart(){
const value = useContext(Numbercontext);

    return(
            <div> The price in cart comp is {value.val1} and discount offred is {value.val2}</div>
    )
}
 
function Dash(){
    const value = useContext(Numbercontext);
    return(
         <div>
             The price in dashboard comp is {value.val1}
         </div>
    )
}
 function Productpage()
{
    return(
       <div>
        <Numbercontext.Consumer>{(value)=><h1>the value is product {value.val1}</h1>}</Numbercontext.Consumer>
        <Plan.Consumer>{(value)=><h1>the value is plan {value}</h1>}</Plan.Consumer>
</div>

    )
}
export default App2;
