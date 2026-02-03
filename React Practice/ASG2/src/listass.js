import React from 'react';

function StudentCard(props) {
  return (
    <div style={{ padding: 16 }}>
      <p>
        Student Name: {props.studentName}
        <span style={{ marginLeft: 20 }}> Age: {props.studentAge}</span>
      </p>
      <p>
        age: {props.studentAge}
        <span style={{ marginLeft: 20 }}> Class: {props.studentClass}</span>
      </p>
      <p>city: {props.studentCity}</p>
    </div>
  );
}

function StudentTraversal(props) {
  const studentList = studentRecords.map((item) => (
    <StudentCard
      studentName={item.studentName}
      studentAge={item.studentAge}
      studentCity={item.studentCity}
    />
  ));

  return <div>{studentList}</div>;
}

const studentRecords = [
  {
    studentName: "Shakti Singh",
    studentAge: 20,
    studentCity: "Delhi"
  },
  {
    studentName: "Sheel",
    studentAge: 22,
    studentCity: "Mumbai"
  },
  {
    studentName: "Rachit Jain",
    studentAge: 22,
    studentCity: "Noida"
  }
];

React.render(
  <StudentTraversal studentRecords={studentRecords} />,
  document.getElementById('root')
);
