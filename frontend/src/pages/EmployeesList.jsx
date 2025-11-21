import React, { useEffect, useState, useCallback } from 'react';
import { employeesAPI, departmentsAPI } from '../api/api';
import { Link } from 'react-router-dom';

export default function EmployeesList() {
  const [emps, setEmps] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [filterDept, setFilterDept] = useState('');

  // load employees
  const loadEmployees = useCallback(() => {
    const params = filterDept ? { department: filterDept } : {};

    employeesAPI
      .list(params)
      .then((res) => setEmps(res.data))
      .catch((err) => console.error('Failed to load employees', err));
  }, [filterDept]);

  // load departments once
  useEffect(() => {
    departmentsAPI
      .list()
      .then((res) => setDepartments(res.data))
      .catch((err) => console.error('Failed to load departments', err));
  }, []);

  // reload on filter change
  useEffect(() => {
    loadEmployees();
  }, [loadEmployees]);

  const remove = async (id) => {
    if (!confirm('Delete employee?')) return;
    await employeesAPI.remove(id);
    loadEmployees();
  };

  return (
    <div className="mt-8 bg-slate-50 min-h-[calc(100vh-6rem)]">
      <div className="max-w-5xl mx-auto space-y-5 px-3 md:px-0">
        {/* Header + Actions */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div>
            <h2 className="text-2xl font-semibold text-gray-900">Employees</h2>
            <p className="text-sm text-gray-500">
              View, filter, and manage all employees in the company.
            </p>
          </div>

          <Link
            to="/employees/new"
            className="inline-flex items-center justify-center px-4 py-2 rounded-xl bg-indigo-600 text-white text-sm font-medium shadow hover:bg-indigo-700 hover:shadow-md transition"
          >
            + Add Employee
          </Link>
        </div>

        {/* Filter Bar */}
        <div className="bg-white rounded-2xl shadow-md border border-gray-200 p-4 flex flex-col sm:flex-row sm:items-end gap-4">
          <div className="flex-1">
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
              Filter by Department
            </label>
            <select
              value={filterDept}
              onChange={(e) => setFilterDept(e.target.value)}
              className="w-full sm:w-72 p-2.5 border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="">All Departments</option>
              {departments.map((d) => (
                <option key={d._id} value={d._id}>
                  {d.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Employees List */}
        <div className="bg-white rounded-2xl shadow-md border border-gray-200 overflow-hidden">
          {emps.length === 0 ? (
            <div className="p-6 text-center text-gray-500 text-sm">
              No employees found for this filter.
            </div>
          ) : (
            <ul className="divide-y divide-gray-100">
              {emps.map((e) => (
                <li
                  key={e._id}
                  className="p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 hover:bg-slate-50 transition"
                >
                  <div>
                    <div className="font-semibold text-gray-900">
                      {e.first_name} {e.last_name}
                    </div>

                    <div className="text-sm text-gray-500">
                      {e.email}
                      {e.department?.name && (
                        <>
                          {' · '}
                          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-indigo-50 text-indigo-700">
                            {e.department.name}
                          </span>
                        </>
                      )}
                    </div>

                    <div className="text-sm text-gray-600 mt-1">
                      Salary:{' '}
                      <span className="font-semibold text-gray-900">
                        ₹{e.salary}
                      </span>
                    </div>
                  </div>

                  <div className="flex gap-2 justify-end">
                    <Link
                      to={`/employees/${e._id}/edit`}
                      className="px-3 py-1.5 rounded-lg text-sm bg-blue-50 text-blue-700 hover:bg-blue-100 transition"
                    >
                      Edit
                    </Link>
                    <button
                      onClick={() => remove(e._id)}
                      className="px-3 py-1.5 rounded-lg text-sm bg-red-50 text-red-600 hover:bg-red-100 transition"
                    >
                      Delete
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
