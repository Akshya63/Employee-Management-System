import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { employeesAPI, departmentsAPI } from '../api/api';

export default function EmployeeForm() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [departments, setDepartments] = useState([]);
  const [form, setForm] = useState({
    first_name: '',
    last_name: '',
    email: '',
    salary: '',
    department: '',
  });

  // load departments + employee (edit mode)
  useEffect(() => {
    const load = async () => {
      try {
        const d = await departmentsAPI.list();
        setDepartments(d.data);

        if (id) {
          const res = await employeesAPI.get(id);
          const e = res.data;
          setForm({
            first_name: e.first_name || '',
            last_name: e.last_name || '',
            email: e.email || '',
            salary: e.salary || '',
            department: e.department?._id || '',
          });
        }
      } catch (err) {
        console.error('Failed to load form data', err);
      }
    };

    load();
  }, [id]);

  const submit = async (e) => {
    e.preventDefault();

    const payload = {
      ...form,
      salary: parseFloat(form.salary),
    };

    if (id) {
      await employeesAPI.update(id, payload);
    } else {
      await employeesAPI.create(payload);
    }

    navigate('/employees');
  };

  return (
    <div className="max-w-xl mx-auto mt-10">
      {/* Card */}
      <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-indigo-600 to-blue-600 px-6 py-4">
          <h2 className="text-xl md:text-2xl font-semibold text-white">
            {id ? 'Edit Employee' : 'Create New Employee'}
          </h2>
          <p className="text-indigo-100 text-sm mt-1">
            {id
              ? 'Update the details of this employee.'
              : 'Fill in the details to add a new employee.'}
          </p>
        </div>

        {/* Body / Form */}
        <div className="px-6 py-5">
          <form onSubmit={submit} className="space-y-4">
            {/* First Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                First Name
              </label>
              <input
                required
                value={form.first_name}
                onChange={(e) =>
                  setForm({ ...form, first_name: e.target.value })
                }
                placeholder="e.g. John"
                className="w-full p-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            {/* Last Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Last Name
              </label>
              <input
                required
                value={form.last_name}
                onChange={(e) =>
                  setForm({ ...form, last_name: e.target.value })
                }
                placeholder="e.g. Doe"
                className="w-full p-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email
              </label>
              <input
                required
                type="email"
                value={form.email}
                onChange={(e) =>
                  setForm({ ...form, email: e.target.value })
                }
                placeholder="john.doe@example.com"
                className="w-full p-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            {/* Salary */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Salary
              </label>
              <input
                required
                type="number"
                value={form.salary}
                onChange={(e) =>
                  setForm({ ...form, salary: e.target.value })
                }
                placeholder="e.g. 50000"
                className="w-full p-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            {/* Department */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Department
              </label>
              <select
                required
                value={form.department}
                onChange={(e) =>
                  setForm({ ...form, department: e.target.value })
                }
                className="w-full p-2.5 border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="">Select Department</option>
                {departments.map((d) => (
                  <option key={d._id} value={d._id}>
                    {d.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                type="submit"
                className="flex-1 px-4 py-2.5 rounded-lg bg-indigo-600 text-white font-medium hover:bg-indigo-700 transition text-center"
              >
                {id ? 'Update Employee' : 'Create Employee'}
              </button>

              <button
                type="button"
                onClick={() => navigate(-1)}
                className="flex-1 px-4 py-2.5 rounded-lg bg-gray-100 text-gray-700 font-medium hover:bg-gray-200 transition text-center"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
