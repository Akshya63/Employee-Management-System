import React, { useEffect, useState, useCallback } from 'react';
import { departmentsAPI } from '../api/api';
import { Link } from 'react-router-dom';

export default function DepartmentsList() {
  const [depts, setDepts] = useState([]);
  const [name, setName] = useState('');
  const [budget, setBudget] = useState('');

  // load departments from API (non-async to avoid lint "floating promise" warning)
  const loadDepartments = useCallback(() => {
    departmentsAPI
      .list()
      .then((res) => setDepts(res.data))
      .catch((err) => {
        console.error('Failed to load departments', err);
      });
  }, []);

  // run once on mount
  useEffect(() => {
    loadDepartments();
  }, [loadDepartments]);

  const create = async (e) => {
    e.preventDefault();
    await departmentsAPI.create({ name, budget: parseFloat(budget || 0) });
    setName('');
    setBudget('');
    loadDepartments();
  };

  const remove = async (id) => {
    if (!confirm('Delete department and its employees?')) return;
    await departmentsAPI.remove(id);
    loadDepartments();
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
      {/* Left: list */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-800">Departments</h2>

        <ul className="space-y-3">
          {depts.map((d) => (
            <li
              key={d._id}
              className="p-4 bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition flex justify-between items-center"
            >
              <div>
                <Link
                  to={`/departments/${d._id}`}
                  className="font-medium text-gray-900 hover:text-indigo-600"
                >
                  {d.name}
                </Link>
                <div className="text-sm text-gray-500">
                  Budget:{' '}
                  <span className="font-semibold text-gray-900">₹{d.budget}</span>
                </div>
              </div>

              <button
                className="text-sm px-3 py-1 rounded-lg bg-red-100 text-red-600 hover:bg-red-200 transition"
                onClick={() => remove(d._id)}
              >
                Delete
              </button>
            </li>
          ))}

          {!depts.length && (
            <li className="text-gray-500 text-sm">
              No departments yet. Add one using the form on the right.
            </li>
          )}
        </ul>
      </div>

      {/* Right: form */}
      <div className="bg-white border border-gray-200 rounded-2xl shadow-lg p-5">
        <h3 className="font-semibold text-gray-800 mb-3">Add Department</h3>
        <form onSubmit={create} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Department Name
            </label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              placeholder="e.g. Engineering"
              className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Budget
            </label>
            <input
              type="number"
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              placeholder="e.g. 80000"
              className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <button
            type="submit"
            className="w-full py-2 rounded-lg bg-indigo-600 text-white font-medium hover:bg-indigo-700 transition"
          >
            Create Department
          </button>
        </form>
      </div>
    </div>
  );
}
