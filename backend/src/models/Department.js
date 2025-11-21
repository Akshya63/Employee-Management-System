const mongoose = require('mongoose');

const DepartmentSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true, trim: true },
  budget: { type: Number, default: 0 }
}, { timestamps: true });

DepartmentSchema.pre('remove', async function(next) {
  // cascading delete: remove employees that reference this department
  const Employee = mongoose.model('Employee');
  await Employee.deleteMany({ department: this._id });
  next();
});

module.exports = mongoose.model('Department', DepartmentSchema);
