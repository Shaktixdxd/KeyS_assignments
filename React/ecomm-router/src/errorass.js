import React from 'react';
class MyErrorBoundary extends React.Component {
    constructor(props){
        super(props);
        this.state={
            errormessage:" "
        };
    }
    static getDerivedStateFromError(error){
        return {errormessage: error.toString()};
    }
    componentDidCatch(error,info){
        this.logErrorToService(error.toString(),info.componentstack);
    }
   logErrorToService=console.log;
   render()
   {
    if(this.state.errormessage!==" "){
        return(
            <h1>{this.state.errormessage}</h1>
        );
    }
    return this.props.children;
   }
}
 class Errocomp1 extends React.Component {
    constructor(){
        super();
        this.state={
            text:"you doing well"
        }
    }
    componentDidMount()
    {
        throw new Error("An error occured in Errorcomp1")
    }
    render(){
        return(
            <div>
                <h2> {this.state.text} </h2>
            </div>
        )
    }
 }
 class Comp2 extends React.Component {
    constructor(){
        super();
        this.state={
            text:"you doing well"
        }
    }
    componentDidMount()
    {
       
    }
    render(){
        return(
            <div>
                <h2> {this.state.text} </h2>
            </div>
        )
    }
 }
 class Errocomp3 extends React.Component {
    constructor(){
        super();
        this.state={
            text:"you doing well"
        }
    }
    componentDidMount()
    {
        throw new Error("An error occured in Errorcomp3")
    }
    render(){
        return(
            <div>
                <h2> {this.state.text} </h2>
            </div>
        )
    }
 }
 function App2()
 {
    return(
        <div>
            <MyErrorBoundary>
                <Errocomp1 />
            </MyErrorBoundary>
            <MyErrorBoundary>
                <Comp2 />
            </MyErrorBoundary>
            <MyErrorBoundary>
                <Errocomp3 />
            </MyErrorBoundary>
        </div>
    )
 }
 export default App2;