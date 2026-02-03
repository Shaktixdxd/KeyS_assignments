import React from "react";
let Numbercontext=React.createContext(2000);
let Plan=React.createContext("Basic");

//value is standard syntax
// function App1()
// {
//     return(
//         <Numbercontext.Provider value={100}>"
//             <Display/>
//         </Numbercontext.Provider>

//     )
// }
// function Display()
// {
//     return(
//         <Numbercontext.Consumer>
//             {(value)=><h1>the value is {value}</h1>}
//         </Numbercontext.Consumer>
            
//     )
// }
// export default App1;
function App1()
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
function Cart()
{
    return(
        <div>
        <Numbercontext.Consumer>{(value)=><h1>the value is cart  {value.val1} and discount is {value.val2}</h1>}</Numbercontext.Consumer>
        <Plan.Consumer>{(value)=><h1>the value is plan {value}</h1>}</Plan.Consumer>
        </div>
    )
}
function Dash()
{
    return(
        <div>
        <Numbercontext.Consumer>{(value)=><h1>the value is Dash {value.val1}</h1>}</Numbercontext.Consumer>
        <Plan.Consumer>{(value)=><h1>the value is plan {value}</h1>}</Plan.Consumer>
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
export default App1;
