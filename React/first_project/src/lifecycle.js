import React from "react";
class MusicComp extends React.Component{
    constructor(props)
    {
          super(props);
          this.state={
            music:"classical"
          }

    }
    // static getDerivedStateFromProps(props,state)
    // {
    //     return {music:props.new}
    // }
    componentDidMount(){
        setTimeout(()=>{
            this.setState({music:"rock"})
        },3000)
    }
    render()
    {
        return(
            <div>
                <p>the music of component is {this.state.music}</p>
            </div>
        )
    }
}
export default MusicComp;

    
    