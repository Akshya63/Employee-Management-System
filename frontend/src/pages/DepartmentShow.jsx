import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { departmentsAPI } from '../api/api';

export default function DepartmentShow() {
  const { id } = useParams();
  const [dept, setDept] = useState(null);

  useEffect(() => {
    async function load() {
      const res = await departmentsAPI.get(id);
      setDept(res.data);
    }
    load();
  }, [id]);

  if (!dept) return <div className="text-center text-gray-500 mt-10">Loading...</div>;

  return (
    <div className="max-w-3xl mx-auto bg-white p-6 shadow-xl rounded-2xl border border-gray-200 mt-8">

      {/* Header Section */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-5 rounded-xl shadow mb-6">
        <h2 className="text-2xl font-bold">{dept.department.name}</h2>
        <p className="text-blue-100 text-sm mt-1">
          Department Budget: <span className="font-semibold">₹{dept.department.budget}</span>
        </p>
      </div>

      {/* Employees Section */}
      <h3 className="text-xl font-semibold text-gray-800 mb-3">Employees</h3>

      <ul className="space-y-3">
        {dept.employees.length ? (
          dept.employees.map((emp) => (
            <li
              key={emp._id}
              className="p-4 bg-gray-50 border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition shadow-sm"
            >
              <p className="text-gray-800 font-medium">
                {emp.first_name} {emp.last_name}
              </p>
              <p className="text-sm text-gray-600">
                Salary: <span className="font-semibold text-gray-900">₹{emp.salary}</span>
              </p>
            </li>
          ))
        ) : (
          <li className="text-gray-500 text-sm">No employees in this department.</li>
        )}
      </ul>
    </div>
  );
}
