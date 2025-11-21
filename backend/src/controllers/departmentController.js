const Department = require('../models/Department');
const Employee = require('../models/Employee');

exports.createDepartment = async (req, res, next) => {
  try {
    const { name, budget } = req.body;
    const dept = new Department({ name, budget });
    await dept.save();
    res.status(201).json(dept);
  } catch (err) { next(err); }
};

exports.getDepartments = async (req, res, next) => {
  try {
    const list = await Department.find().sort('name');
    res.json(list);
  } catch (err) { next(err); }
};

exports.getDepartment = async (req, res, next) => {
  try {
    const dept = await Department.findById(req.params.id);
    if (!dept) return res.status(404).json({ message: 'Department not found' });

    const employees = await Employee.find({ department: dept._id }).select('first_name last_name salary email');
    res.json({ department: dept, employees });
  } catch (err) { next(err); }
};

exports.updateDepartment = async (req, res, next) => {
  try {
    const { name, budget } = req.body;
    const dept = await Department.findByIdAndUpdate(req.params.id, { name, budget }, { new: true, runValidators: true });
    if (!dept) return res.status(404).json({ message: 'Department not found' });
    res.json(dept);
  } catch (err) { next(err); }
};

exports.deleteDepartment = async (req, res, next) => {
  try {
    const dept = await Department.findById(req.params.id);
    if (!dept) return res.status(404).json({ message: 'Department not found' });

    // Cascading delete: remove employees belonging to this department
    await Employee.deleteMany({ department: dept._id });
    await dept.deleteOne(); // delete the department
    res.json({ message: 'Department and its employees deleted' });
  } catch (err) { next(err); }
};
