import { Link, useNavigate } from 'react-router-dom';

export default function Navbar() {
  const navigate = useNavigate();
  const logout = () => {
    localStorage.removeItem('token');
    navigate('/');
  };

  return (
    <nav className="bg-gray-900 backdrop-blur-md border-b border-gray-800 px-6 py-5">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-yellow-500">Office<span className="text-white">CRM</span></h1>
        <div className="flex gap-6 items-center text-mg flex-wrap">
          <Link to="/dashboard" className="text-gray-300 hover:text-yellow-500">Dashboard</Link>
          <Link to="/employees" className="text-gray-300 hover:text-yellow-500">Employees</Link>
          <Link to="/leaves" className="text-gray-300 hover:text-yellow-500">Leaves</Link>
          <Link to="/attendance" className="text-gray-300 hover:text-yellow-500">Attendance</Link>
          <Link to="/tasks" className="text-gray-300 hover:text-yellow-500">Tasks</Link>
          <button onClick={logout} className="text-red-500 hover:text-red-400">Logout</button>
        </div>
      </div>
    </nav>
  );
}