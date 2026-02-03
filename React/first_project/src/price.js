import React from "react";
class PriceComp extends React.Component{
    constructor(props)
    {
          super(props);
          this.state={
            price:300
          }
    }
    changeprice()
    {
        this.setState({price:500})
    }
    render()
    {
        return(
            <div>
                <p>the price of component is {this.state.price}</p>
                <button onClick={()=>this.changeprice()}>update price</button>
            </div>
        )
    }
}
export default PriceComp