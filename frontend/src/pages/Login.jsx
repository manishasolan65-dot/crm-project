import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const validate = () => {
    const newErrors = {};
    
    if (!form.email) {
      newErrors.email = 'Email required hai';
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      newErrors.email = 'Valid email daal';
    }
    
    if (!form.password) {
      newErrors.password = 'Password required hai';
    } else if (form.password.length < 6) {
      newErrors.password = 'Password minimum 6 characters ka hona chahiye';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});
    
    if (!validate()) return;
    
    setLoading(true);
    try {
      const res = await api.post('/auth/login', form);
      localStorage.setItem('token', res.data.token);
      navigate('/dashboard');
    } catch (err) {
      setErrors({ api: err.response?.data?.msg || 'Login failed' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative">
      <div className="bg-blur"></div>
      
      <div className="bg-pink-400 backdrop-blur-lg p-8 rounded-2xl border border-gray-700 w-96 shadow-2xl z-10">
        <h1 className="text-4xl font-bold text-center mb-6">
          <span className="text-blue-900">Admin</span><span className="text-white">Login</span>
        </h1>
        
        <form onSubmit={handleSubmit} autoComplete="off">
          <div className="mb-4">
            <label className=" font-bold  text-xl block text-blue-900 text-sm mb-2" htmlFor="email">
              Email Address
            </label>
            <input 
              id="email"
              type="email" 
              name="email"
              placeholder="e-mail" 
              value={form.email}
              onChange={e => setForm({...form, email: e.target.value})}
              className={` w-full p-3 bg-gray-900/50 border rounded-lg text-white placeholder-white outline-none focus:border-yellow-500 ${errors.email ? 'border-red-500' : 'border-gray-700'}`}
              autoComplete="off"
            />
            {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
          </div>
          
          <div className="mb-4">
            <label className=" font-bold  text-xl block text-blue-900 text-sm mb-2" htmlFor="password">
              Password
            </label>
            <input 
              id="password"
              type="password" 
              name="password"
              placeholder="••••••••" 
              value={form.password}
              onChange={e => setForm({...form, password: e.target.value})}
              className={`w-full p-3 bg-gray-900/50 border rounded-lg text-white placeholder-white outline-none focus:border-yellow-500 ${errors.password ? 'border-red-500' : 'border-gray-700'}`}
              autoComplete="new-password"
            />
            {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
          </div>
          
          {errors.api && <p className="text-red-500 text-sm mb-4 text-center">{errors.api}</p>}
          
          <button 
            type="submit"
            disabled={loading}
            className="w-full p-3 bg-blue-900 hover:bg-blue-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white font-bold rounded-lg transition"
          >
            {loading ? 'Logging in...' : 'LOGIN'}
          </button>
        </form>
        
      </div>
    </div>
  );
}