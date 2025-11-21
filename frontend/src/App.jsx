import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import DepartmentsList from './pages/DepartmentsList';
import DepartmentShow from './pages/DepartmentShow';
import EmployeesList from './pages/EmployeesList';
import EmployeeForm from './pages/EmployeeForm';
import Nav from './components/Nav';

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50">
        <Nav />
        <main className="container mx-auto p-4">
          <Routes>
            <Route path="/" element={<Navigate to="/departments" replace />} />
            <Route path="/departments" element={<DepartmentsList />} />
            <Route path="/departments/:id" element={<DepartmentShow />} />
            <Route path="/employees" element={<EmployeesList />} />
            <Route path="/employees/new" element={<EmployeeForm />} />
            <Route path="/employees/:id/edit" element={<EmployeeForm />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}
