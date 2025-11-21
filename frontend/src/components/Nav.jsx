import { Link } from 'react-router-dom';

export default function Nav() {
  return (
    <nav className="bg-gradient-to-r from-blue-600 to-indigo-600 shadow-lg">
      <div className="container mx-auto p-4 flex justify-between items-center">

        {/* Logo / Brand */}
        <Link
          to="/"
          className="text-white text-xl font-bold tracking-wide hover:text-gray-200 transition"
        >
          Employee Manager
        </Link>

        {/* Menu Items */}
        <div className="flex space-x-4">

          {/* Departments Button */}
          <Link
            to="/departments"
            className="px-4 py-2 bg-white text-blue-700 font-medium rounded-lg shadow hover:bg-blue-100 transition duration-200"
          >
            Departments
          </Link>

          {/* Employees Button */}
          <Link
            to="/employees"
            className="px-4 py-2 bg-white text-indigo-700 font-medium rounded-lg shadow hover:bg-indigo-100 transition duration-200"
          >
            Employees
          </Link>

        </div>
      </div>
    </nav>
  );
}
