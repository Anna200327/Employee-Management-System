import React, { useEffect, useState } from "react";
import axios from "axios";

function EmployeeList(){

const [employees,setEmployees] = useState([]);

useEffect(()=>{

fetchEmployees();

},[]);

const fetchEmployees = async ()=>{

const res = await axios.get("http://localhost:5000/api/employees");

setEmployees(res.data);

};

const deleteEmployee = async(id)=>{

await axios.delete(`http://localhost:5000/api/employees/${id}`);

fetchEmployees();

};

return(

<div style={styles.container}>

<h2>Employee List</h2>

{employees.map(emp => (

<div key={emp._id} style={styles.card}>

<h3>{emp.name}</h3>

<p>Role: {emp.role}</p>
<p>Department: {emp.department}</p>
<p>Salary: ${emp.salary}</p>

<button
style={styles.deleteBtn}
onClick={()=>deleteEmployee(emp._id)}
>
Delete
</button>

</div>

))}

</div>

);

}

const styles = {

container:{
width:"500px",
margin:"20px auto"
},

card:{
background:"#fff",
padding:"15px",
marginBottom:"15px",
borderRadius:"10px",
boxShadow:"0 0 10px rgba(0,0,0,0.2)"
},

deleteBtn:{
background:"red",
color:"white",
border:"none",
padding:"8px 12px",
borderRadius:"5px",
cursor:"pointer"
}

};

export default EmployeeList;