import React from 'react';
const Hello=({name})=><h1>wellome {name}</h1>
function SimpleHoc(WrappedComponent){
    return class extends React.Component{
        render(){
            return <WrappedComponent {...this.props}/>
        }
    }
}
let NewComponent=SimpleHoc(Hello);
const AApp=()=><div><NewComponent name="jigajat"/></div>
export default AApp;