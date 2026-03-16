const express = require("express");
const router = express.Router();
const Employee = require("../models/Employee");


router.get("/employees", async (req,res)=>{

const employees = await Employee.find();

res.json(employees);

});


router.post("/employees", async (req,res)=>{

const employee = new Employee(req.body);

await employee.save();

res.json(employee);

});


router.delete("/employees/:id", async (req,res)=>{

await Employee.findByIdAndDelete(req.params.id);

res.json({message:"Employee deleted"});

});

module.exports = router;