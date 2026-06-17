import { LogOut, Plus, Save, Trash2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import api from '../services/api';

const projectInitial = {
  title: '',
  description: '',
  technologies: 'React.js, Node.js',
  githubLink: 'https://github.com/KETHANKRISHNA',
  demoLink: 'https://example.com',
  image: '/project-web.svg'
};
const certificationInitial = {
  title: '',
  organization: '',
  issueDate: new Date().toISOString().slice(0, 10),
  certificateLink: 'https://example.com',
  image: '/certificate.svg'
};

export default function AdminDashboard() {
  const [projects, setProjects] = useState([]);
  const [certifications, setCertifications] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [projectForm, setProjectForm] = useState(projectInitial);
  const [certificationForm, setCertificationForm] = useState(certificationInitial);
  const [editingProject, setEditingProject] = useState(null);
  const [editingCertification, setEditingCertification] = useState(null);
  const { logout } = useAuth();
  const { showToast } = useToast();

  const loadData = async () => {
    const [projectRes, certificationRes, contactRes] = await Promise.all([
      api.get('/projects'),
      api.get('/certifications'),
      api.get('/contact')
    ]);
    setProjects(projectRes.data);
    setCertifications(certificationRes.data);
    setContacts(contactRes.data);
  };

  useEffect(() => {
    loadData().catch(() => showToast('Unable to load dashboard data.', 'error'));
  }, []);

  const saveProject = async (event) => {
    event.preventDefault();
    const payload = {
      ...projectForm,
      technologies: projectForm.technologies.split(',').map((item) => item.trim()).filter(Boolean)
    };
    if (editingProject) await api.put(`/projects/${editingProject}`, payload);
    else await api.post('/projects', payload);
    setProjectForm(projectInitial);
    setEditingProject(null);
    showToast('Project saved.');
    loadData();
  };

  const saveCertification = async (event) => {
    event.preventDefault();
    if (editingCertification) await api.put(`/certifications/${editingCertification}`, certificationForm);
    else await api.post('/certifications', certificationForm);
    setCertificationForm(certificationInitial);
    setEditingCertification(null);
    showToast('Certification saved.');
    loadData();
  };

  const deleteItem = async (type, id) => {
    await api.delete(`/${type}/${id}`);
    showToast('Item deleted.');
    loadData();
  };

  const editProject = (project) => {
    setEditingProject(project._id);
    setProjectForm({ ...project, technologies: project.technologies.join(', ') });
  };

  const editCertification = (certification) => {
    setEditingCertification(certification._id);
    setCertificationForm({ ...certification, issueDate: new Date(certification.issueDate).toISOString().slice(0, 10) });
  };

  return (
    <section className="section">
      <div className="container-pad">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.18em] text-coral">Admin</p>
            <h1 className="mt-2 text-3xl font-black">Portfolio Dashboard</h1>
          </div>
          <button type="button" className="btn-secondary" onClick={logout}>
            <LogOut size={18} /> Logout
          </button>
        </div>

        <div className="grid gap-6 xl:grid-cols-2">
          <form onSubmit={saveProject} className="panel grid gap-3">
            <h2 className="text-xl font-black">{editingProject ? 'Update Project' : 'Add Project'}</h2>
            {['title', 'description', 'technologies', 'githubLink', 'demoLink', 'image'].map((field) => (
              <input
                key={field}
                className="input"
                placeholder={field}
                value={projectForm[field]}
                onChange={(event) => setProjectForm((current) => ({ ...current, [field]: event.target.value }))}
                required
              />
            ))}
            <button className="btn-primary justify-self-start">
              {editingProject ? <Save size={18} /> : <Plus size={18} />} Save Project
            </button>
          </form>

          <form onSubmit={saveCertification} className="panel grid gap-3">
            <h2 className="text-xl font-black">{editingCertification ? 'Update Certification' : 'Add Certification'}</h2>
            {['title', 'organization', 'issueDate', 'certificateLink', 'image'].map((field) => (
              <input
                key={field}
                type={field === 'issueDate' ? 'date' : 'text'}
                className="input"
                placeholder={field}
                value={certificationForm[field]}
                onChange={(event) => setCertificationForm((current) => ({ ...current, [field]: event.target.value }))}
                required
              />
            ))}
            <button className="btn-primary justify-self-start">
              {editingCertification ? <Save size={18} /> : <Plus size={18} />} Save Certification
            </button>
          </form>
        </div>

        <DashboardList title="Projects" items={projects} onEdit={editProject} onDelete={(id) => deleteItem('projects', id)} />
        <DashboardList
          title="Certifications"
          items={certifications}
          onEdit={editCertification}
          onDelete={(id) => deleteItem('certifications', id)}
        />

        <section className="mt-8">
          <h2 className="mb-4 text-2xl font-black">Contact Messages</h2>
          <div className="grid gap-4">
            {contacts.map((contact) => (
              <article key={contact._id} className="panel">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                  <h3 className="font-black">{contact.subject}</h3>
                  <span className="text-sm text-slate-500">{new Date(contact.createdAt).toLocaleString()}</span>
                </div>
                <p className="mt-2 text-sm font-semibold text-emerald">{contact.name} · {contact.email}</p>
                <p className="mt-3 text-slate-600 dark:text-slate-300">{contact.message}</p>
              </article>
            ))}
            {contacts.length === 0 && <p className="panel text-slate-600 dark:text-slate-300">No messages yet.</p>}
          </div>
        </section>
      </div>
    </section>
  );
}

function DashboardList({ title, items, onEdit, onDelete }) {
  return (
    <section className="mt-8">
      <h2 className="mb-4 text-2xl font-black">{title}</h2>
      <div className="grid gap-4 lg:grid-cols-2">
        {items.map((item) => (
          <article key={item._id} className="panel">
            <h3 className="font-black">{item.title}</h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              {item.description || item.organization}
            </p>
            <div className="mt-4 flex gap-2">
              <button type="button" className="btn-secondary py-2" onClick={() => onEdit(item)}>
                <Save size={16} /> Edit
              </button>
              <button type="button" className="btn-primary bg-coral py-2" onClick={() => onDelete(item._id)}>
                <Trash2 size={16} /> Delete
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
