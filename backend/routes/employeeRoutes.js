import express from "express";
import Employee from "../models/Employee.js";

const router = express.Router();

// CREATE employee
router.post("/", async (req, res) => {
  try {
    const employee = new Employee(req.body);
    const saved = await employee.save();
    res.json(saved);
  } catch (err) {
    res.status(500).json(err);
  }
});

// GET all employees
router.get("/", async (req, res) => {
  const employees = await Employee.find();
  res.json(employees);
});

// UPDATE employee
router.put("/:id", async (req, res) => {
  const updated = await Employee.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(updated);
});

// DELETE employee
router.delete("/:id", async (req, res) => {
  await Employee.findByIdAndDelete(req.params.id);
  res.json({ message: "Employee deleted" });
});

export default router;