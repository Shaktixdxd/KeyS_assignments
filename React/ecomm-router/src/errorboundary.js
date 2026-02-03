import React from 'react';
class MyErrorBoundary extends React.Component {
    constructor(props){
        super(props);
        this.state={
            errormessage:" "
        };
    }
    static getDerivedStateFromError(error){
        return{
            errormessage:"Something went wrong in this component"
        };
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
class NotBuggy extends React.Component {
    constructor(props){
        super(props)
        this.state={
            message:"No Error"
        }
    }
    render(){
        return(
            <div>
                <h2> {this.state.message} </h2>
            </div>
        )
    }

}
class BuggyCounter extends React.Component{
    constructor(props)
    {
    super(props)
 
    this.state = {
        greeting : "Welcome"
    }
    }
    componentDidMount(){
        throw new Error("An error occured in Buggy counter")
    }
    render(){
        return(
            <div>
                <h2> {this.state.greeting}</h2>
            </div>
        )
    }
}
function App1(){
    return(
        <div>
            <MyErrorBoundary>
                <BuggyCounter />
             </MyErrorBoundary>
 
               <MyErrorBoundary>
                <NotBuggy />
             </MyErrorBoundary>
        </div>
    )
}
export default App1;