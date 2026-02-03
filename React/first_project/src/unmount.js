import React from "react";
class Componentwillunmount extends React.Component{
    constructor(props)
    {
            super(props);
            this.state={show:true}
    }
    render()
    {

        return(
            <div>
                <p>{this.state.show ?<Child />:null}</p>
                <button onClick={()=>{
                    this.setState({show:!this.state.show})
                }}>toggel</button>
            </div>
        )
    }
}
class Child extends React.Component{
    componentWillUnmount()
    {
        alert("component will unmounting")
    }
    render()
    {
        return(
            <div>
                <h2>child component</h2>
            </div>
        )
    }
}
export default Componentwillunmount;