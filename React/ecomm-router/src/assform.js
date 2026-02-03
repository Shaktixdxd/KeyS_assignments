
import React, { useState } from 'react';


function ControlledForm({ onSubmit }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    age: '',
    course: '',
    gender: '',
  });
  const [agree, setAgree] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === 'age') {
      if (value < 0) {
        alert('Age cannot be negative');
        return;
      }
    }

    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleAgree = (e) => {
    setAgree(e.target.checked);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

   
    if (typeof onSubmit === 'function') {
      onSubmit(formData);
    }

   
    setFormData({
      name: '',
      email: '',
      age: '',
      course: '',
      gender: '',
    });
    setAgree(false);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        name="name"
        value={formData.name}
        onChange={handleChange}
        placeholder="Name"
      />
      <input
        type="email"
        name="email"
        value={formData.email}
        onChange={handleChange}
        placeholder="Email"
      />
      <input
        type="number"
        name="age"
        value={formData.age}
        onChange={handleChange}
        placeholder="Age"
      />

      <select name="course" value={formData.course} onChange={handleChange}>
        <option value="">Select Course</option>
        <option value="React">React</option>
        <option value="Angular">Angular</option>
        <option value="Java">Java</option>
      </select>

      <label>
        <input
          type="radio"
          name="gender"
          value="Male"
          checked={formData.gender === 'Male'}
          onChange={handleChange}
        />{' '}
        Male
      </label>
      <label>
        <input
          type="radio"
          name="gender"
          value="Female"
          checked={formData.gender === 'Female'}
          onChange={handleChange}
        />{' '}
        Female
      </label>
      <label>
        <input
          type="radio"
          name="gender"
          value="Other"
          checked={formData.gender === 'Other'}
          onChange={handleChange}
        />{' '}
        Other
      </label>

      <label>
        <input type="checkbox" checked={agree} onChange={handleAgree} /> I Agree
      </label>

      <button type="submit" disabled={!agree}>
        Submit
      </button>
    </form>
  );
}


function Card({ data }) {
  return (
    <div className="card-container">
      {data.map((item, index) => (
        <div key={index} className="card">
          <h3>{item.name}</h3>
          <p>
            <strong>Email:</strong> {item.email}
          </p>
          <p>
            <strong>Age:</strong> {item.age}
          </p>
          <p>
            <strong>Course:</strong> {item.course}
          </p>
          <p>
            <strong>Gender:</strong> {item.gender}
          </p>
        </div>
      ))}
    </div>
  );
}


function AppFormCard() {
  const [cardData, setCardData] = useState([]);

  const handleFormSubmit = (formData) => {
    setCardData((prev) => [...prev, formData]);
    console.log('Form Data:', formData);
  };

  return (
    <div className="app-container">
      <h1>Student Registration Form</h1>
      <ControlledForm onSubmit={handleFormSubmit} />
      <Card data={cardData} />
    </div>
  );
}

export default AppFormCard;
