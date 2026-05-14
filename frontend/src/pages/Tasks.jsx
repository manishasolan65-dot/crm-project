import { useEffect, useState } from 'react';
import api from '../utils/api';
import Navbar from '../components/Navbar';

export default function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [form, setForm] = useState({
    employee_id: '', title: '', description: '', priority: 'Medium', due_date: ''
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  
  // Custom Modal States
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteTaskData, setDeleteTaskData] = useState({ id: null, title: '' });
  const [toast, setToast] = useState({ show: false, message: '', type: '' });

  const fetchData = () => {
    api.get('/tasks').then(res => setTasks(res.data));
    api.get('/employees').then(res => setEmployees(res.data));
  };

  useEffect(() => { fetchData() }, []);

  const showToast = (message, type = 'success') => {
    setToast({ show: true, message, type });
    setTimeout(() => setToast({ show: false, message: '', type: '' }), 3000);
  };

  const validate = () => {
    const newErrors = {};
    if (!form.employee_id) newErrors.employee_id = 'Employee select karo';
    if (!form.title.trim()) newErrors.title = 'Title required hai';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    
    setLoading(true);
    try {
      const selectedEmp = employees.find(emp => emp.id == form.employee_id);
      await api.post('/tasks', {...form, employee_name: selectedEmp.name });
      setForm({ employee_id: '', title: '', description: '', priority: 'Medium', due_date: '' });
      setErrors({});
      fetchData();
      showToast('Task successfully created!');
    } catch (err) {
      showToast(err.response?.data?.msg || 'Failed to add task', 'error');
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await api.put(`/tasks/${id}`, { status });
      fetchData();
      showToast(`Task marked as ${status}`);
    } catch (err) {
      showToast('Failed to update task', 'error');
    }
  };

  const openDeleteModal = (id, title) => {
    setDeleteTaskData({ id, title });
    setShowDeleteModal(true);
  };

  const confirmDelete = async () => {
    try {
      await api.delete(`/tasks/${deleteTaskData.id}`);
      fetchData();
      showToast('Task deleted successfully');
    } catch (err) {
      showToast('Failed to delete task', 'error');
    } finally {
      setShowDeleteModal(false);
    }
  };

  const getPriorityColor = (p) => {
    if (p === 'High') return 'text-red-500';
    if (p === 'Medium') return 'text-yellow-500';
    return 'text-green-500';
  };

  const getStatusColor = (s) => {
    if (s === 'Completed') return 'bg-green-500/20 text-green-500';
    if (s === 'In Progress') return 'bg-blue-500/20 text-blue-500';
    return 'bg-gray-500/20 text-gray-500';
  };

  return (
    <div className="min-h-screen">
      <div className="bg-blur"></div>
      <Navbar />
      
      {/* Toast Notification */}
      {toast.show && (
        <div className={`fixed top-6 right-6 px-6 py-3 rounded-lg shadow-lg z-50 ${
          toast.type === 'error' ? 'bg-red-600' : 'bg-green-600'
        } text-white font-medium animate-slide-in`}>
          {toast.message}
        </div>
      )}

      <div className="p-6 grid lg:grid-cols-3 gap-6">
        <div className="bg-gray-900 backdrop-blur-md p-6 rounded-xl border border-gray-700 h-fit">
          <h2 className="text-xl font-bold text-white mb-4">Create Task</h2>
          <form onSubmit={handleSubmit} noValidate>
            <div className="mb-3">
              <label className="block text-sm text-gray-400 mb-1">Assign To *</label>
              <select 
                value={form.employee_id} 
                onChange={e => setForm({...form, employee_id: e.target.value})}
                className={`w-full p-2 bg-gray-900/50 border rounded text-white ${errors.employee_id ? 'border-red-500' : 'border-gray-700'}`}>
                <option value="">Select Employee</option>
                {employees.map(emp => (
                  <option key={emp.id} value={emp.id}>{emp.name}</option>
                ))}
              </select>
              {errors.employee_id && <p className="text-red-500 text-xs mt-1">{errors.employee_id}</p>}
            </div>

            <div className="mb-3">
              <label className="block text-sm text-gray-400 mb-1">Title *</label>
              <input 
                value={form.title} 
                onChange={e => setForm({...form, title: e.target.value})}
                className={`w-full p-2 bg-gray-900/50 border rounded text-white ${errors.title ? 'border-red-500' : 'border-gray-700'}`} />
              {errors.title && <p className="text-red-500 text-xs mt-1">{errors.title}</p>}
            </div>

            <div className="mb-3">
              <label className="block text-sm text-gray-400 mb-1">Description</label>
              <textarea 
                value={form.description} 
                onChange={e => setForm({...form, description: e.target.value})}
                className="w-full p-2 bg-gray-900/50 border border-gray-700 rounded text-white" 
                rows="3"></textarea>
            </div>

            <div className="mb-3">
              <label className="block text-sm text-gray-400 mb-1">Priority</label>
              <select 
                value={form.priority} 
                onChange={e => setForm({...form, priority: e.target.value})}
                className="w-full p-2 bg-gray-900/50 border border-gray-700 rounded text-white">
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
            </div>

            <div className="mb-3">
              <label className="block text-sm text-gray-400 mb-1">Due Date</label>
              <input 
                type="date" 
                value={form.due_date} 
                onChange={e => setForm({...form, due_date: e.target.value})}
                className="w-full p-2 bg-gray-900/50 border border-gray-700 rounded text-white" />
            </div>

            <button 
              disabled={loading}
              className="w-full p-2 bg-yellow-500 hover:bg-yellow-600 disabled:bg-gray-600 text-black font-bold rounded transition">
              {loading ? 'Creating...' : 'CREATE TASK'}
            </button>
          </form>
        </div>

        <div className="lg:col-span-2 bg-black/50 backdrop-blur-md p-6 rounded-xl border border-gray-700">
          <h2 className="text-lg font-bold text-white mb-4">All Tasks ({tasks.length})</h2>
          <div className="space-y-3">
            {tasks.length === 0 ? (
              <p className="text-gray-500 text-center py-8">No tasks yet. Create your first task!</p>
            ) : tasks.map(task => (
              <div key={task.id} className="bg-gray-900/50 p-4 rounded-lg border border-gray-800">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="text-white font-bold">{task.title}</h3>
                    <p className="text-gray-400 text-sm">Assigned to: {task.employee_name}</p>
                  </div>
                  <span className={`px-2 py-1 rounded text-xs font-bold ${getStatusColor(task.status)}`}>
                    {task.status}
                  </span>
                </div>
                <p className="text-gray-300 text-sm mb-3">{task.description}</p>
                <div className="flex justify-between items-center">
                  <div className="flex gap-3 text-xs">
                    <span className={getPriorityColor(task.priority)}>● {task.priority}</span>
                    {task.due_date && <span className="text-gray-400">Due: {new Date(task.due_date).toLocaleDateString()}</span>}
                  </div>
                  <div className="flex gap-2">
                    {task.status !== 'Completed' && (
                      <button 
                        onClick={() => updateStatus(task.id, task.status === 'Todo' ? 'In Progress' : 'Completed')}
                        className="text-blue-500 hover:text-blue-400 text-xs font-bold">
                        {task.status === 'Todo' ? 'Start' : 'Complete'}
                      </button>
                    )}
                    <button 
                      onClick={() => openDeleteModal(task.id, task.title)}
                      className="text-red-500 hover:text-red-400 text-xs font-bold">Delete</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-gray-900 border border-gray-700 rounded-xl p-6 w-96 shadow-2xl">
            <h3 className="text-xl font-bold text-white mb-2">Delete Task?</h3>
            <p className="text-gray-400 mb-6">
              Are you sure you want to delete <span className="text-yellow-500 font-bold">"{deleteTaskData.title}"</span>? This action cannot be undone.
            </p>
            <div className="flex gap-3 justify-end">
              <button 
                onClick={() => setShowDeleteModal(false)} 
                className="px-4 py-2 bg-gray-800 hover:bg-gray-700 text-white rounded transition">
                Cancel
              </button>
              <button 
                onClick={confirmDelete} 
                className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded font-bold transition">
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}