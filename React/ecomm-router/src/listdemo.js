import React from 'react';
import ReactDOM from 'react-dom';
import App from './App';
import './index.css';


function Studentlist(props)
{
    return(
        <div style={{ padding: 16 }}>
            <p>Student Name: {props.name} <span style={{ marginLeft: 20 }}> Age: {props.age}</span></p>
            <p>age: {props.age} <span style={{ marginLeft: 20 }}> Class: {props.classs}</span></p>
            <p>city: {props.city}</p>
        </div>
    );
}
function Traverselist(props)
{
    const studentdetails=studentdata.map((student)=><Studentlist name={student.name} age={student.age}  city={student.city} />)
    return(
        <div>
            {studentdetails}
        </div>
    );
}
const studentdata=[
    {
        name:"Jigar Jat",
        age:20,
        city:"Ahmedabad"
    },
    {
        name:"Raj Patel",
        age:22,
        city:"Mumbai"
    },
    {
        name:"Priya Sharma",
        age:21,
        city:"Delhi"
    }
];
ReactDOM.render(<Traverselist studentdata={studentdata} />,document.getElementById('root'));

 
// function Books(props){
//     const left = (
//         <ul>
//             {books.map((book) =>
//                 <li key={book.id}>
//                   {book.title}
//                 </li>
//             )}
//             </ul>
//     )
//     const right =  books.map((book) =>
//         <div key={book.id}>
//          <h2> {book.title} </h2>
//          <p>{book.content} </p>
//         </div>
//     )
//     return(
//         <div>
//             <div>{left} </div>
//             <br/>
//             <div>{right} </div>
//         </div>
//     )
// }
// const books = [
//     {
//         id:1,
//         title:"ABC",
//         content:"fiction book"
//     },
//     {
//         id:2,
//         title:"XYZ",
//         content:"mystrry book"
//     },
//     {
//         id:3,
//         title:"MNP",
//         content:"fiction book"
//     }
// ]
 
// ReactDOM.render(
//   <Books books={books} />,document.getElementById("root")
// );
 

// function ListDemo(props)
// {
//   const item=props.item;
//   return(
//     <li>{item}</li>
//   ) 
// }
// function NameListDemo(props)
// {
//     const myLists=props.myLists;
//    const list= myLists.map((item)=>{
//         return <ListDemo key={item} item={item}/>
//     })
//     return(
//        <div>
//         <h1>List of items</h1>
//         <ol>{list}</ol>
//        </div>
//     )
// }
// const myLists=['react','angular','vvue','emberjs']
// ReactDOM.render(<NameListDemo myLists={myLists}/>,document.getElementById('root'))

