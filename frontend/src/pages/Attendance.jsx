import { useEffect, useState } from 'react';
import api from '../utils/api';
import Navbar from '../components/Navbar';

export default function Attendance() {
  const [attendance, setAttendance] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);

  const fetchData = () => {
    api.get('/employees').then(res => setEmployees(res.data));
    api.get(`/attendance?date=${selectedDate}`).then(res => setAttendance(res.data));
  };

  useEffect(() => { fetchData() }, [selectedDate]);

  const markAttendance = async (emp, status) => {
    const now = new Date().toTimeString().split(' ')[0];
    await api.post('/attendance', {
      employee_id: emp.id,
      employee_name: emp.name,
      date: selectedDate,
      status: status,
      check_in: status === 'Present'? now : null,
      check_out: null
    });
    fetchData();
  };

  const getEmpStatus = (empId) => {
    const record = attendance.find(a => a.employee_id === empId);
    return record? record.status : null;
  };

  return (
    <div className="min-h-screen">
      <div className="bg-blur"></div>
      <Navbar />
      <div className="p-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-white">Attendance</h1>
          <input type="date" value={selectedDate} onChange={e => setSelectedDate(e.target.value)}
            className="p-2 bg-black/50 backdrop-blur-md border border-gray-700 rounded text-white" />
        </div>

        <div className="bg-gray-700 backdrop-blur-md p-6 rounded-xl border border-gray-700">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-800 text-xl">
                <th className="p-2 text-left text-yellow-500">Employee</th>
                <th className="p-2 text-left text-yellow-500">Department</th>
                <th className="p-2 text-left text-yellow-500">Status</th>
                <th className="p-2 text-left text-yellow-500">Action</th>
              </tr>
            </thead>
            <tbody>
              {employees.map(emp => {
                const status = getEmpStatus(emp.id);
                return (
                  <tr key={emp.id} className="border-b border-gray-800">
                    <td className="p-2 text-white font-medium">{emp.name}</td>
                    <td className="p-2 text-gray-300">{emp.department}</td>
                    <td className="p-2">
                      <span className={`px-2 py-1 rounded text-xs font-bold ${
                        status === 'Present'? 'bg-green-500/20 text-green-500' :
                        status === 'Absent'? 'bg-red-500/20 text-red-500' :
                        status === 'Half Day'? 'bg-yellow-500/20 text-yellow-500' :
                        'bg-gray-500/20 text-gray-500'
                      }`}>
                        {status || 'Not Marked'}
                      </span>
                    </td>
                    <td className="p-2 flex gap-2">
                      <button onClick={() => markAttendance(emp, 'Present')}
                        className="text-green-500 hover:text-green-400 text-xs font-bold">Present</button>
                      <button onClick={() => markAttendance(emp, 'Absent')}
                        className="text-red-500 hover:text-red-400 text-xs font-bold">Absent</button>
                      <button onClick={() => markAttendance(emp, 'Half Day')}
                        className="text-yellow-500 hover:text-yellow-400 text-xs font-bold">Half Day</button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}