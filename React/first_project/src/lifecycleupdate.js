import React from "react";
class Musicomp extends React.Component{
    constructor(props)
    {
          super(props);
          this.state={
            music:"classical"
          }

    }
   shouldComponentUpdate()  // a method enabled to prevent the component from updating
   {
        return true;
   }

   changeMusic()
   {
        this.setState({music:"jazz"})
   }
   getSnapshotBeforeUpdate(prevProps,prevState)
   {
        document.getElementById("c1").innerHTML="previous music:"+prevState.music;
   }
   componentDidUpdate()
   {
        document.getElementById("c2").innerHTML="updated music:"+this.state.music;
   }
    render()
    {
        return(
            <div>
                <p>the music of component is {this.state.music}</p>
                <button onClick={()=>this.changeMusic()}>change music</button>
                <p id="c1"></p>
                <p id="c2"></p>
            </div>
        )
    }
}
export default Musicomp;

    
    