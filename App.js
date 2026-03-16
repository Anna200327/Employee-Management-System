import React from "react";
import AddEmployee from "./components/AddEmployee";
import EmployeeList from "./components/EmployeeList";

function App() {

return (

<div style={{textAlign:"center"}}>

<h1>Employee Management System</h1>

<AddEmployee/>

<EmployeeList/>

</div>

);

}

export default App;