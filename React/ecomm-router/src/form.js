import React from 'react';
class Form extends React.Component{
    constructor(props)
    {
        super(props);
        this.state={
            roll_no:null,
            participate:''
        }
    }
     ChangeHandler=(event)=>
     {
        let name=event.target.name;
        let value=event.target.value;
        if(name==="roll_no")
        {
            if(!Number(value))
            {
                alert("Invalid Roll Number");
            }
           
        }
         this.setState({[name]:value});

     }
    render()
    {
        return(
            <form>
                <h2>hello!! {this.state.participate}</h2>
                <p>register your name:</p>
                <input type="text" name="participate" onChange={this.ChangeHandler} />
                <p>register your roll number:</p>
                <input type="text" name="roll_no" onChange={this.ChangeHandler} />
            </form>
        )
    }
}
export default Form;