import { Send } from 'lucide-react';
import { useState } from 'react';
import SectionHeader from '../components/SectionHeader';
import { useToast } from '../context/ToastContext';
import api from '../services/api';

const initialForm = { name: '', email: '', subject: '', message: '' };

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const { showToast } = useToast();

  const validate = () => {
    const next = {};
    if (form.name.trim().length < 2) next.name = 'Enter your name.';
    if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = 'Enter a valid email.';
    if (form.subject.trim().length < 3) next.subject = 'Enter a subject.';
    if (form.message.trim().length < 10) next.message = 'Message must be at least 10 characters.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    try {
      await api.post('/contact', form);
      setForm(initialForm);
      showToast('Message sent successfully.');
    } catch (error) {
      showToast(error.response?.data?.message || 'Unable to send message.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const update = (event) => setForm((current) => ({ ...current, [event.target.name]: event.target.value }));

  return (
    <section className="section">
      <div className="container-pad">
        <SectionHeader
          eyebrow="Contact"
          title="Let’s build something useful"
          description="Send a message for internships, collaborations, project ideas, or software engineering opportunities."
        />
        <form onSubmit={handleSubmit} className="mx-auto grid max-w-3xl gap-4">
          {['name', 'email', 'subject'].map((field) => (
            <label key={field}>
              <input
                name={field}
                className="input"
                placeholder={field[0].toUpperCase() + field.slice(1)}
                value={form[field]}
                onChange={update}
              />
              {errors[field] && <p className="mt-1 text-sm text-coral">{errors[field]}</p>}
            </label>
          ))}
          <label>
            <textarea
              name="message"
              rows="6"
              className="input resize-y"
              placeholder="Message"
              value={form.message}
              onChange={update}
            />
            {errors.message && <p className="mt-1 text-sm text-coral">{errors.message}</p>}
          </label>
          <button className="btn-primary justify-self-start" disabled={submitting}>
            <Send size={18} /> {submitting ? 'Sending...' : 'Send Message'}
          </button>
        </form>
      </div>
    </section>
  );
}
