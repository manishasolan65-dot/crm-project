import { useEffect, useState } from 'react';
import api from '../utils/api';
import Navbar from '../components/Navbar';

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalEmployees: 0,
    pendingLeaves: 0,
    todayAttendance: 0,
    pendingTasks: 0
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [emp, leaves, att, tasks] = await Promise.all([
          api.get('/employees'),
          api.get('/leaves'),
          api.get('/attendance?date=' + new Date().toISOString().split('T')[0]),
          api.get('/tasks')
        ]);

        setStats({
          totalEmployees: emp.data.length,
          pendingLeaves: leaves.data.filter(l => l.status === 'Pending').length,
          todayAttendance: att.data.filter(a => a.status === 'Present').length,
          pendingTasks: tasks.data.filter(t => t.status!== 'Completed').length
        });
      } catch (err) {
        console.log(err);
      }
    };
    fetchStats();
  }, []);

  return (
    <div className="min-h-screen">
      <div className="bg-blur"></div>
      <Navbar />
      <div className="p-6">
        <h1 className="text-4xl font-bold text-yellow-600 mb-6">Dashboard</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

          <div className="bg-gray-900 backdrop-blur-md p-6 rounded-xl border border-gray-500">
            <h3 className="text-gray-400 text-sm mb-2">Total Employees</h3>
            <p className="text-4xl font-bold text-yellow-500">{stats.totalEmployees}</p>
          </div>

          <div className="bg-gray-900 backdrop-blur-md p-6 rounded-xl border border-gray-500">
            <h3 className="text-gray-400 text-sm mb-2">Pending Leaves</h3>
            <p className="text-4xl font-bold text-orange-500">{stats.pendingLeaves}</p>
          </div>

          <div className="bg-gray-900 backdrop-blur-md p-6 rounded-xl border border-gray-500">
            <h3 className="text-gray-400 text-sm mb-2">Today Present</h3>
            <p className="text-4xl font-bold text-green-500">{stats.todayAttendance}</p>
          </div>

          <div className="bg-gray-900 backdrop-blur-md p-6 rounded-xl border border-gray-500">
            <h3 className="text-gray-400 text-sm mb-2">Pending Tasks</h3>
            <p className="text-4xl font-bold text-blue-500">{stats.pendingTasks}</p>
          </div>

        </div>
      </div>
    </div>
  );
}