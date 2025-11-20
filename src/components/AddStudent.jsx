import { useState } from "react";
import axios from "axios";

function AddStudent() {
  const [formData, setFormData] = useState({
    name: "",
    department: "",
    email: "",
  });

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.post("http://localhost:8080/students", formData)
      .then(() => {
        alert("Student added successfully!");
        setFormData({ name: "", department: "", email: "" });
      })
      .catch((err) => console.error("Error adding student:", err));
  };

  return (
    <div>
      <h2>Add Student</h2>
      <form onSubmit={handleSubmit}>
        <input name="name" value={formData.name} placeholder="Name" onChange={handleChange} required />
        <input name="department" value={formData.department} placeholder="Department" onChange={handleChange} required />
        <input name="email" value={formData.email} placeholder="Email" onChange={handleChange} required />
        <button type="submit">Add</button>
      </form>
    </div>
  );
}

export default AddStudent;
