import { useEffect, useState } from 'react';
import api from '../utils/api';
import Navbar from '../components/Navbar';

export default function Employees() {
  const [employees, setEmployees] = useState([]);
  const [form, setForm] = useState({
    name: '', email: '', phone: '', department: '',
    designation: '', joining_date: '', salary: ''
  });
  const [errors, setErrors] = useState({});
  const [showModal, setShowModal] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [deleteName, setDeleteName] = useState('');

  const fetchEmployees = () => api.get('/employees').then(res => setEmployees(res.data));
  useEffect(() => { fetchEmployees() }, []);

  const validate = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = 'Name is required';
    
    if (!form.email.trim()) newErrors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) newErrors.email = 'Invalid email';
    
    if (form.phone && !/^[0-9]{10}$/.test(form.phone)) {
      newErrors.phone = 'Phone must be 10 digits';
    }
    
    if (!form.department.trim()) newErrors.department = 'Department is required';
    
    if (form.salary && form.salary < 0) {
      newErrors.salary = 'Salary cannot be negative';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    try {
      await api.post('/employees', form);
      setForm({ name: '', email: '', phone: '', department: '', designation: '', joining_date: '', salary: '' });
      setErrors({});
      fetchEmployees();
    } catch (err) {
      alert(err.response?.data?.msg || 'Failed to add employee');
    }
  };

  const openDeleteModal = (id, name) => {
    setDeleteId(id);
    setDeleteName(name);
    setShowModal(true);
  };

  const confirmDelete = async () => {
    await api.delete(`/employees/${deleteId}`);
    fetchEmployees();
    setShowModal(false);
  };

  return (
    <div className="min-h-screen">
      <div className="bg-blur"></div>
      <Navbar />
      <div className="p-6 grid lg:grid-cols-3 gap-6">
        <div className="bg-gray-900 backdrop-blur-md p-6 rounded-xl border border-gray-300 h-fit">
          <h2 className="text-2xl font-bold text-white mb-4">Add Employee</h2>
          <form onSubmit={handleSubmit} noValidate>
            <div className="mb-3">
              <label className="block text-sm text-gray-400 mb-1">Full Name *</label>
              <input value={form.name} onChange={e => setForm({...form, name: e.target.value})}
                className={`w-full p-2 bg-gray-900/50 border rounded text-white ${errors.name? 'border-red-500' : 'border-gray-700'}`} />
              {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
            </div>

            <div className="mb-3">
              <label className="block text-sm text-gray-400 mb-1">Email *</label>
              <input type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})}
                className={`w-full p-2 bg-gray-900/50 border rounded text-white ${errors.email? 'border-red-500' : 'border-gray-700'}`} />
              {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
            </div>

            <div className="mb-3">
              <label className="block text-sm text-gray-400 mb-1">Phone</label>
              <input 
                type="tel"
                maxLength="10"
                value={form.phone} 
                onChange={e => setForm({...form, phone: e.target.value.replace(/\D/g, '')})}
                placeholder="phone no"
                className={`w-full p-2 bg-gray-900/50 border rounded text-white ${errors.phone? 'border-red-500' : 'border-gray-700'}`} />
              {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
            </div>

            <div className="mb-3">
              <label className="block text-sm text-gray-400 mb-1">Department *</label>
              <select value={form.department} onChange={e => setForm({...form, department: e.target.value})}
                className={`w-full p-2 bg-gray-900/50 border rounded text-white ${errors.department? 'border-red-500' : 'border-gray-700'}`}>
                <option value="">Select Department</option>
                <option value="IT">IT</option>
                <option value="HR">HR</option>
                <option value="Sales">Sales</option>
                <option value="Marketing">Marketing</option>
                <option value="Accounts">Accounts</option>
              </select>
              {errors.department && <p className="text-red-500 text-xs mt-1">{errors.department}</p>}
            </div>

            <div className="mb-3">
              <label className="block text-sm text-gray-400 mb-1">Designation</label>
              <input value={form.designation} onChange={e => setForm({...form, designation: e.target.value})}
                className="w-full p-2 bg-gray-900/50 border border-gray-700 rounded text-white" />
            </div>

            <div className="mb-3">
              <label className="block text-sm text-gray-400 mb-1">Joining Date</label>
              <input type="date" value={form.joining_date} onChange={e => setForm({...form, joining_date: e.target.value})}
                className="w-full p-2 bg-gray-900/50 border border-gray-700 rounded text-white" />
            </div>

            <div className="mb-3">
              <label className="block text-sm text-gray-400 mb-1">Salary</label>
              <input 
                type="number" 
                min="0"
                value={form.salary} 
                onChange={e => setForm({...form, salary: e.target.value})}
                className={`w-full p-2 bg-gray-900/50 border rounded text-white ${errors.salary? 'border-red-500' : 'border-gray-700'}`} />
              {errors.salary && <p className="text-red-500 text-xs mt-1">{errors.salary}</p>}
            </div>

            <button className="w-full p-2 bg-yellow-500 hover:bg-yellow-600 text-black font-bold rounded">
              ADD EMPLOYEE
            </button>
          </form>
        </div>

        <div className="lg:col-span-2 bg-black/50 backdrop-blur-md p-6 rounded-xl border border-gray-700">
          <h2 className="text-2xl font-bold text-white mb-4">All Employees ({employees.length})</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-800">
                  <th className="p-2 text-left text-yellow-500">Name</th>
                  <th className="p-2 text-left text-yellow-500">Email</th>
                  <th className="p-2 text-left text-yellow-500">Department</th>
                  <th className="p-2 text-left text-yellow-500">Designation</th>
                  <th className="p-2 text-left text-yellow-500">Action</th>
                </tr>
              </thead>
              <tbody>
                {employees.map(emp => (
                  <tr key={emp.id} className="border-b border-gray-800 hover:bg-gray-900/30">
                    <td className="p-2 text-white font-medium">{emp.name}</td>
                    <td className="p-2 text-gray-300">{emp.email}</td>
                    <td className="p-2 text-gray-300">{emp.department}</td>
                    <td className="p-2 text-gray-300">{emp.designation || '-'}</td>
                    <td className="p-2">
                      <button onClick={() => openDeleteModal(emp.id, emp.name)}
                        className="text-red-500 hover:text-red-400 text-xs font-bold">Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50">
          <div className="bg-gray-900 border border-gray-700 rounded-lg p-6 w-96">
            <h3 className="text-xl font-bold text-white mb-2">Delete Employee?</h3>
            <p className="text-gray-400 mb-6">Are you sure you want to delete <span className="text-yellow-500">{deleteName}</span>?</p>
            <div className="flex gap-3 justify-end">
              <button onClick={() => setShowModal(false)} className="px-4 py-2 bg-gray-800 text-white rounded">Cancel</button>
              <button onClick={confirmDelete} className="px-4 py-2 bg-red-600 text-white rounded font-bold">Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}