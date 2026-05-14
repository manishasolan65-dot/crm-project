import { useEffect, useState } from 'react';
import api from '../utils/api';
import Navbar from '../components/Navbar';

export default function Leaves() {
  const [leaves, setLeaves] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [form, setForm] = useState({
    employee_id: '', leave_type: 'Casual', from_date: '', to_date: '', reason: ''
  });
  const [errors, setErrors] = useState({});

  const fetchLeaves = () => api.get('/leaves').then(res => setLeaves(res.data));
  const fetchEmployees = () => api.get('/employees').then(res => setEmployees(res.data));

  useEffect(() => {
    fetchLeaves();
    fetchEmployees();
  }, []);

  const validate = () => {
    const newErrors = {};
    if (!form.employee_id) newErrors.employee_id = 'Select employee';
    if (!form.from_date) newErrors.from_date = 'From date required';
    if (!form.to_date) newErrors.to_date = 'To date required';
    if (form.from_date && form.to_date && form.from_date > form.to_date) {
      newErrors.to_date = 'To date must be after from date';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    const selectedEmp = employees.find(emp => emp.id == form.employee_id);
    await api.post('/leaves', {...form, employee_name: selectedEmp.name });
    setForm({ employee_id: '', leave_type: 'Casual', from_date: '', to_date: '', reason: '' });
    setErrors({});
    fetchLeaves();
  };

  const updateStatus = async (id, status) => {
    await api.put(`/leaves/${id}`, { status });
    fetchLeaves();
  };

  const getStatusColor = (status) => {
    if (status === 'Approved') return 'text-green-500';
    if (status === 'Rejected') return 'text-red-500';
    return 'text-yellow-500';
  };

  return (
    <div className="min-h-screen">
      <div className="bg-blur"></div>
      <Navbar />
      <div className="p-6 grid lg:grid-cols-3 gap-6">
        <div className="bg-gray-900 backdrop-blur-md p-6 rounded-xl border border-gray-700 h-fit">
          <h2 className="text-xl font-bold text-white mb-4">Apply Leave</h2>
          <form onSubmit={handleSubmit} noValidate>
            <div className="mb-3">
              <label className="block text-sm text-gray-400 mb-1">Employee *</label>
              <select value={form.employee_id} onChange={e => setForm({...form, employee_id: e.target.value})}
                className={`w-full p-2 bg-gray-900/50 border rounded text-white ${errors.employee_id? 'border-red-500' : 'border-gray-700'}`}>
                <option value="">Select Employee</option>
                {employees.map(emp => (
                  <option key={emp.id} value={emp.id}>{emp.name} - {emp.department}</option>
                ))}
              </select>
              {errors.employee_id && <p className="text-red-500 text-xs mt-1">{errors.employee_id}</p>}
            </div>

            <div className="mb-3">
              <label className="block text-sm text-gray-400 mb-1">Leave Type</label>
              <select value={form.leave_type} onChange={e => setForm({...form, leave_type: e.target.value})}
                className="w-full p-2 bg-gray-900/50 border border-gray-700 rounded text-white">
                <option value="Casual">Casual Leave</option>
                <option value="Sick">Sick Leave</option>
                <option value="Annual">Annual Leave</option>
                <option value="Unpaid">Unpaid Leave</option>
              </select>
            </div>

            <div className="mb-3">
              <label className="block text-sm text-gray-400 mb-1">From Date *</label>
              <input type="date" value={form.from_date} onChange={e => setForm({...form, from_date: e.target.value})}
                className={`w-full p-2 bg-gray-900/50 border rounded text-white ${errors.from_date? 'border-red-500' : 'border-gray-700'}`} />
              {errors.from_date && <p className="text-red-500 text-xs mt-1">{errors.from_date}</p>}
            </div>

            <div className="mb-3">
              <label className="block text-sm text-gray-400 mb-1">To Date *</label>
              <input type="date" value={form.to_date} onChange={e => setForm({...form, to_date: e.target.value})}
                className={`w-full p-2 bg-gray-900/50 border rounded text-white ${errors.to_date? 'border-red-500' : 'border-gray-700'}`} />
              {errors.to_date && <p className="text-red-500 text-xs mt-1">{errors.to_date}</p>}
            </div>

            <div className="mb-3">
              <label className="block text-sm text-gray-400 mb-1">Reason</label>
              <textarea value={form.reason} onChange={e => setForm({...form, reason: e.target.value})}
                className="w-full p-2 bg-gray-900/50 border border-gray-700 rounded text-white"
                rows="3" placeholder="Reason for leave"></textarea>
            </div>

            <button className="w-full p-2 bg-yellow-500 hover:bg-yellow-600 text-black font-bold rounded">
              APPLY LEAVE
            </button>
          </form>
        </div>

        <div className="lg:col-span-2 bg-black/50 backdrop-blur-md p-6 rounded-xl border border-gray-700">
          <h2 className="text-lg font-bold text-white mb-4">All Leave Requests ({leaves.length})</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-800">
                  <th className="p-2 text-left text-yellow-500">Employee</th>
                  <th className="p-2 text-left text-yellow-500">Type</th>
                  <th className="p-2 text-left text-yellow-500">From</th>
                  <th className="p-2 text-left text-yellow-500">To</th>
                  <th className="p-2 text-left text-yellow-500">Status</th>
                  <th className="p-2 text-left text-yellow-500">Action</th>
                </tr>
              </thead>
              <tbody>
                {leaves.map(leave => (
                  <tr key={leave.id} className="border-b border-gray-800 hover:bg-gray-900/30">
                    <td className="p-2 text-white font-medium">{leave.employee_name}</td>
                    <td className="p-2 text-gray-300">{leave.leave_type}</td>
                    <td className="p-2 text-gray-300">{leave.from_date}</td>
                    <td className="p-2 text-gray-300">{leave.to_date}</td>
                    <td className={`p-2 font-bold ${getStatusColor(leave.status)}`}>{leave.status}</td>
                    <td className="p-2 flex gap-2">
                      {leave.status === 'Pending' && (
                        <>
                          <button onClick={() => updateStatus(leave.id, 'Approved')}
                            className="text-green-500 hover:text-green-400 text-xs font-bold">Approve</button>
                          <button onClick={() => updateStatus(leave.id, 'Rejected')}
                            className="text-red-500 hover:text-red-400 text-xs font-bold">Reject</button>
                        </>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}