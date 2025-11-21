const Employee = require('../models/Employee');
const Department = require('../models/Department');

exports.createEmployee = async (req, res, next) => {
  try {
    const { first_name, last_name, email, salary, department } = req.body;

    // ensure department exists
    const dept = await Department.findById(department);
    if (!dept) return res.status(400).json({ message: 'Invalid department' });

    const emp = new Employee({ first_name, last_name, email, salary, department });
    await emp.save();
    res.status(201).json(emp);
  } catch (err) { next(err); }
};

exports.getEmployees = async (req, res, next) => {
  try {
    // optional filter by department id: ?department=xxx
    const filter = {};
    if (req.query.department) filter.department = req.query.department;

    const list = await Employee.find(filter).populate('department', 'name');
    res.json(list.map(e => ({
      _id: e._id,
      first_name: e.first_name,
      last_name: e.last_name,
      email: e.email,
      salary: e.salary,
      department: e.department
    })));
  } catch (err) { next(err); }
};

exports.getEmployee = async (req, res, next) => {
  try {
    const emp = await Employee.findById(req.params.id).populate('department', 'name');
    if (!emp) return res.status(404).json({ message: 'Employee not found' });
    res.json(emp);
  } catch (err) { next(err); }
};

exports.updateEmployee = async (req, res, next) => {
  try {
    const { first_name, last_name, email, salary, department } = req.body;

    // if department provided, validate it
    if (department) {
      const dept = await Department.findById(department);
      if (!dept) return res.status(400).json({ message: 'Invalid department' });
    }

    const emp = await Employee.findByIdAndUpdate(req.params.id, { first_name, last_name, email, salary, department }, { new: true, runValidators: true });
    if (!emp) return res.status(404).json({ message: 'Employee not found' });
    res.json(emp);
  } catch (err) { next(err); }
};

exports.deleteEmployee = async (req, res, next) => {
  try {
    const emp = await Employee.findByIdAndDelete(req.params.id);
    if (!emp) return res.status(404).json({ message: 'Employee not found' });
    res.json({ message: 'Employee deleted' });
  } catch (err) { next(err); }
};
