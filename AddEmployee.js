import React, { useState } from "react";
import axios from "axios";

function AddEmployee() {

const [employee, setEmployee] = useState({
name:"",
role:"",
department:"",
salary:""
});

const handleChange = (e) => {

setEmployee({
...employee,
[e.target.name]: e.target.value
});

};

const handleSubmit = async (e) => {

e.preventDefault();

try{

await axios.post("http://localhost:5000/api/employees", employee);

alert("Employee Added Successfully");

setEmployee({
name:"",
role:"",
department:"",
salary:""
});

}catch(error){

console.error(error);

}

};

return(

<div style={styles.container}>

<h2>Add Employee</h2>

<form onSubmit={handleSubmit}>

<input
type="text"
name="name"
placeholder="Name"
value={employee.name}
onChange={handleChange}
/>

<input
type="text"
name="role"
placeholder="Role"
value={employee.role}
onChange={handleChange}
/>

<input
type="text"
name="department"
placeholder="Department"
value={employee.department}
onChange={handleChange}
/>

<input
type="number"
name="salary"
placeholder="Salary"
value={employee.salary}
onChange={handleChange}
/>

<button type="submit">Add Employee</button>

</form>

</div>

);

}

const styles = {

container:{
background:"#fff",
padding:"20px",
borderRadius:"10px",
width:"400px",
margin:"20px auto",
boxShadow:"0 0 10px rgba(0,0,0,0.2)"
}

};

export default AddEmployee;