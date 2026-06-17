import { LogIn } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import SectionHeader from '../components/SectionHeader';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

export default function AdminLogin() {
  const [form, setForm] = useState({ username: 'admin', password: 'admin12345' });
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const submit = async (event) => {
    event.preventDefault();
    setLoading(true);
    try {
      await login(form);
      showToast('Logged in successfully.');
      navigate('/admin');
    } catch (error) {
      showToast(error.response?.data?.message || 'Login failed.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="section">
      <div className="container-pad">
        <SectionHeader eyebrow="Admin" title="Dashboard Login" description="Manage portfolio content and contact messages." />
        <form onSubmit={submit} className="panel mx-auto grid max-w-md gap-4">
          <input
            className="input"
            placeholder="Username or email"
            value={form.username}
            onChange={(event) => setForm((current) => ({ ...current, username: event.target.value }))}
          />
          <input
            className="input"
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={(event) => setForm((current) => ({ ...current, password: event.target.value }))}
          />
          <button className="btn-primary" disabled={loading}>
            <LogIn size={18} /> {loading ? 'Signing in...' : 'Login'}
          </button>
        </form>
      </div>
    </section>
  );
}
