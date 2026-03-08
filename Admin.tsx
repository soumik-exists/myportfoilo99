import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { LayoutDashboard, FolderKanban, Settings as SettingsIcon, LogOut, Plus, Trash2, Edit2, Save, X, Image as ImageIcon, MessageSquareQuote, Star, Download, Upload, AlertCircle } from 'lucide-react';
import { useSettings } from './context/SettingsContext';
import { Project, Review } from './types';

const AdminLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('projects');

  const handleLogout = () => {
    localStorage.removeItem('portfolio_token');
    navigate('/admin/login');
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'projects': return <ProjectManager />;
      case 'reviews': return <ReviewManager />;
      case 'settings': return <SettingsManager />;
      default: return <ProjectManager />;
    }
  };

  return (
    <div className="min-h-screen bg-premium-black flex">
      {/* Sidebar */}
      <div className="w-64 bg-premium-navy border-r border-white/10 p-6 flex flex-col">
        <div className="text-2xl font-bold mb-12 px-4">Admin<span className="text-gold">.</span></div>
        <nav className="flex-1 space-y-2">
          <button
            onClick={() => setActiveTab('projects')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${activeTab === 'projects' ? 'bg-gold text-premium-black font-bold' : 'text-white/60 hover:bg-white/5'}`}
          >
            <FolderKanban size={20} /> Projects
          </button>
          <button
            onClick={() => setActiveTab('reviews')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${activeTab === 'reviews' ? 'bg-gold text-premium-black font-bold' : 'text-white/60 hover:bg-white/5'}`}
          >
            <MessageSquareQuote size={20} /> Reviews
          </button>
          <button
            onClick={() => setActiveTab('settings')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${activeTab === 'settings' ? 'bg-gold text-premium-black font-bold' : 'text-white/60 hover:bg-white/5'}`}
          >
            <SettingsIcon size={20} /> Settings
          </button>
        </nav>
        <button onClick={handleLogout} className="flex items-center gap-3 px-4 py-3 text-red-400 hover:bg-red-400/10 rounded-xl transition-colors mt-auto">
          <LogOut size={20} /> Logout
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 p-10 overflow-y-auto">
        {renderContent()}
      </div>
    </div>
  );
};

const ReviewManager = () => {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [isEditing, setIsEditing] = useState<Review | null>(null);
  const [isAdding, setIsAdding] = useState(false);

  const fetchReviews = () => fetch('/api/reviews').then(res => res.json()).then(setReviews);
  useEffect(() => { fetchReviews(); }, []);

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure?')) return;
    await fetch(`/api/reviews/${id}`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${localStorage.getItem('portfolio_token')}` }
    });
    fetchReviews();
  };

  const ReviewForm = ({ review, onCancel }: { review?: Partial<Review>, onCancel: () => void }) => {
    const [formData, setFormData] = useState(review || { clientName: '', clientRole: '', content: '', rating: 5, avatarUrl: '' });

    const handleSubmit = async (e: React.FormEvent) => {
      e.preventDefault();
      const method = review?.id ? 'PUT' : 'POST';
      const url = review?.id ? `/api/reviews/${review.id}` : '/api/reviews';
      
      await fetch(url, {
        method,
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('portfolio_token')}` 
        },
        body: JSON.stringify(formData)
      });
      fetchReviews();
      onCancel();
    };

    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-premium-black/80 backdrop-blur-sm">
        <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-premium-navy p-8 rounded-3xl w-full max-w-2xl border border-white/10 shadow-2xl">
          <h3 className="text-2xl font-bold mb-6">{review?.id ? 'Edit Review' : 'Add New Review'}</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <input value={formData.clientName} onChange={e => setFormData({ ...formData, clientName: e.target.value })} placeholder="Client Name" className="bg-white/5 border border-white/10 p-3 rounded-xl outline-none focus:border-gold" required />
              <input value={formData.clientRole} onChange={e => setFormData({ ...formData, clientRole: e.target.value })} placeholder="Client Role (e.g. CEO, Founder)" className="bg-white/5 border border-white/10 p-3 rounded-xl outline-none focus:border-gold" required />
            </div>
            <textarea value={formData.content} onChange={e => setFormData({ ...formData, content: e.target.value })} placeholder="Review Content" className="w-full bg-white/5 border border-white/10 p-3 rounded-xl outline-none focus:border-gold" rows={4} required />
            <input value={formData.avatarUrl} onChange={e => setFormData({ ...formData, avatarUrl: e.target.value })} placeholder="Avatar URL (Optional)" className="w-full bg-white/5 border border-white/10 p-3 rounded-xl outline-none focus:border-gold" />
            
            <div className="flex gap-4 pt-4">
              <button type="submit" className="flex-1 py-3 bg-gold text-premium-black font-bold rounded-xl hover:scale-[1.02] transition-transform">Save Review</button>
              <button type="button" onClick={onCancel} className="px-6 py-3 bg-white/5 text-white font-bold rounded-xl hover:bg-white/10">Cancel</button>
            </div>
          </form>
        </motion.div>
      </div>
    );
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-10">
        <h2 className="text-3xl font-bold">Review Management</h2>
        <button onClick={() => setIsAdding(true)} className="flex items-center gap-2 px-6 py-3 bg-gold text-premium-black font-bold rounded-xl hover:scale-105 transition-transform">
          <Plus size={20} /> Add Review
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {reviews.map(review => (
          <div key={review.id} className="glass-card p-6 rounded-2xl flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-full overflow-hidden border border-gold/20">
                  <img src={review.avatarUrl || `https://picsum.photos/seed/${review.clientName}/100/100`} alt={review.clientName} className="w-full h-full object-cover" />
                </div>
                <div>
                  <h4 className="font-bold">{review.clientName}</h4>
                  <p className="text-xs text-white/40">{review.clientRole}</p>
                </div>
              </div>
              <p className="text-sm text-white/70 italic mb-6">"{review.content}"</p>
            </div>
            <div className="flex gap-3 border-t border-white/10 pt-4">
              <button onClick={() => setIsEditing(review)} className="flex-1 flex items-center justify-center gap-2 py-2 bg-white/5 hover:bg-white/10 rounded-lg transition-colors text-sm"><Edit2 size={14} /> Edit</button>
              <button onClick={() => handleDelete(review.id)} className="flex-1 flex items-center justify-center gap-2 py-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-lg transition-colors text-sm"><Trash2 size={14} /> Delete</button>
            </div>
          </div>
        ))}
      </div>

      {(isAdding || isEditing) && (
        <ReviewForm 
          review={isEditing || undefined} 
          onCancel={() => { setIsAdding(false); setIsEditing(null); }} 
        />
      )}
    </div>
  );
};

const ProjectManager = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [isEditing, setIsEditing] = useState<Project | null>(null);
  const [isAdding, setIsAdding] = useState(false);

  const fetchProjects = () => fetch('/api/projects').then(res => res.json()).then(setProjects);
  useEffect(() => { fetchProjects(); }, []);

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure?')) return;
    await fetch(`/api/projects/${id}`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${localStorage.getItem('portfolio_token')}` }
    });
    fetchProjects();
  };

  const ProjectForm = ({ project, onCancel }: { project?: Partial<Project>, onCancel: () => void }) => {
    const [formData, setFormData] = useState(project || { title: '', description: '', category: '', imageUrl: '', link: '' });

    const handleSubmit = async (e: React.FormEvent) => {
      e.preventDefault();
      const method = project?.id ? 'PUT' : 'POST';
      const url = project?.id ? `/api/projects/${project.id}` : '/api/projects';
      
      await fetch(url, {
        method,
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('portfolio_token')}` 
        },
        body: JSON.stringify(formData)
      });
      fetchProjects();
      onCancel();
    };

    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-premium-black/80 backdrop-blur-sm">
        <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-premium-navy p-8 rounded-3xl w-full max-w-2xl border border-white/10 shadow-2xl">
          <h3 className="text-2xl font-bold mb-6">{project?.id ? 'Edit Project' : 'Add New Project'}</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <input value={formData.title} onChange={e => setFormData({ ...formData, title: e.target.value })} placeholder="Title" className="bg-white/5 border border-white/10 p-3 rounded-xl outline-none focus:border-gold" required />
              <input value={formData.category} onChange={e => setFormData({ ...formData, category: e.target.value })} placeholder="Category" className="bg-white/5 border border-white/10 p-3 rounded-xl outline-none focus:border-gold" required />
            </div>
            <textarea value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })} placeholder="Description" className="w-full bg-white/5 border border-white/10 p-3 rounded-xl outline-none focus:border-gold" rows={3} required />
            <input value={formData.imageUrl} onChange={e => setFormData({ ...formData, imageUrl: e.target.value })} placeholder="Image URL" className="w-full bg-white/5 border border-white/10 p-3 rounded-xl outline-none focus:border-gold" required />
            <input value={formData.link} onChange={e => setFormData({ ...formData, link: e.target.value })} placeholder="Project Link (Optional)" className="w-full bg-white/5 border border-white/10 p-3 rounded-xl outline-none focus:border-gold" />
            
            <div className="flex gap-4 pt-4">
              <button type="submit" className="flex-1 py-3 bg-gold text-premium-black font-bold rounded-xl hover:scale-[1.02] transition-transform">Save Project</button>
              <button type="button" onClick={onCancel} className="px-6 py-3 bg-white/5 text-white font-bold rounded-xl hover:bg-white/10">Cancel</button>
            </div>
          </form>
        </motion.div>
      </div>
    );
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-10">
        <h2 className="text-3xl font-bold">Project Management</h2>
        <button onClick={() => setIsAdding(true)} className="flex items-center gap-2 px-6 py-3 bg-gold text-premium-black font-bold rounded-xl hover:scale-105 transition-transform">
          <Plus size={20} /> Add Project
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map(project => (
          <div key={project.id} className="glass-card rounded-2xl overflow-hidden group">
            <div className="aspect-video relative">
              <img src={project.imageUrl} alt={project.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-premium-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                <button onClick={() => setIsEditing(project)} className="p-3 bg-white text-premium-black rounded-full hover:scale-110 transition-transform"><Edit2 size={18} /></button>
                <button onClick={() => handleDelete(project.id)} className="p-3 bg-red-500 text-white rounded-full hover:scale-110 transition-transform"><Trash2 size={18} /></button>
              </div>
            </div>
            <div className="p-5">
              <span className="text-gold text-[10px] font-bold uppercase tracking-widest">{project.category}</span>
              <h4 className="font-bold text-lg">{project.title}</h4>
            </div>
          </div>
        ))}
      </div>

      {(isAdding || isEditing) && (
        <ProjectForm 
          project={isEditing || undefined} 
          onCancel={() => { setIsAdding(false); setIsEditing(null); }} 
        />
      )}
    </div>
  );
};

const SettingsManager = () => {
  const { settings, refreshSettings } = useSettings();
  const [formData, setFormData] = useState<any>(settings || {});
  const [isExporting, setIsExporting] = useState(false);
  const [isImporting, setIsImporting] = useState(false);

  useEffect(() => { if (settings) setFormData(settings); }, [settings]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetch('/api/settings', {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('portfolio_token')}` 
      },
      body: JSON.stringify(formData)
    });
    alert('Settings saved!');
    refreshSettings();
  };

  const handleExport = async () => {
    setIsExporting(true);
    try {
      const response = await fetch('/api/admin/export', {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('portfolio_token')}` }
      });
      const data = await response.json();
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `portfolio_backup_${new Date().toISOString().split('T')[0]}.json`;
      a.click();
    } catch (error) {
      alert('Failed to export data');
    }
    setIsExporting(false);
  };

  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!confirm('This will OVERWRITE all current data. Are you sure?')) return;

    setIsImporting(true);
    const reader = new FileReader();
    reader.onload = async (event) => {
      try {
        const data = JSON.parse(event.target?.result as string);
        const response = await fetch('/api/admin/import', {
          method: 'POST',
          headers: { 
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${localStorage.getItem('portfolio_token')}` 
          },
          body: JSON.stringify(data)
        });
        if (response.ok) {
          alert('Data imported successfully! Refreshing...');
          window.location.reload();
        } else {
          throw new Error();
        }
      } catch (error) {
        alert('Failed to import data. Please check the file format.');
      }
      setIsImporting(false);
    };
    reader.readAsText(file);
  };

  return (
    <div className="max-w-4xl">
      <div className="flex justify-between items-center mb-10">
        <h2 className="text-3xl font-bold">Site Settings</h2>
        <div className="flex gap-3">
          <button 
            onClick={handleExport}
            disabled={isExporting}
            className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 rounded-xl transition-colors text-sm font-medium"
          >
            <Download size={16} /> {isExporting ? 'Exporting...' : 'Export Backup'}
          </button>
          <label className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 rounded-xl transition-colors text-sm font-medium cursor-pointer">
            <Upload size={16} /> {isImporting ? 'Importing...' : 'Import Backup'}
            <input type="file" accept=".json" onChange={handleImport} className="hidden" />
          </label>
        </div>
      </div>

      <div className="bg-gold/10 border border-gold/20 p-4 rounded-2xl mb-8 flex gap-4 items-start">
        <AlertCircle className="text-gold shrink-0 mt-1" size={20} />
        <p className="text-sm text-gold/80">
          <strong>Pro Tip:</strong> Since you are using free hosting, please download a backup after making major changes. If your data ever disappears, just use the "Import Backup" button to restore it instantly.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="glass-card p-8 rounded-3xl space-y-6">
          <h3 className="text-xl font-bold border-b border-white/10 pb-4">General Information</h3>
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-white/40 uppercase tracking-widest">Site Name</label>
              <input value={formData.site_name} onChange={e => setFormData({ ...formData, site_name: e.target.value })} className="w-full bg-white/5 border border-white/10 p-3 rounded-xl outline-none focus:border-gold" />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-white/40 uppercase tracking-widest">Site Logo URL</label>
              <input value={formData.site_logo} onChange={e => setFormData({ ...formData, site_logo: e.target.value })} placeholder="https://..." className="w-full bg-white/5 border border-white/10 p-3 rounded-xl outline-none focus:border-gold" />
            </div>
            <div className="col-span-2 space-y-2">
              <label className="text-xs font-bold text-white/40 uppercase tracking-widest">Tagline</label>
              <input value={formData.tagline} onChange={e => setFormData({ ...formData, tagline: e.target.value })} className="w-full bg-white/5 border border-white/10 p-3 rounded-xl outline-none focus:border-gold" />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-white/40 uppercase tracking-widest">Biography</label>
            <textarea value={formData.bio} onChange={e => setFormData({ ...formData, bio: e.target.value })} className="w-full bg-white/5 border border-white/10 p-3 rounded-xl outline-none focus:border-gold" rows={4} />
          </div>
        </div>

        <div className="glass-card p-8 rounded-3xl space-y-6">
          <h3 className="text-xl font-bold border-b border-white/10 pb-4">Appearance & Fonts</h3>
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-white/40 uppercase tracking-widest">English Font</label>
              <select value={formData.font_english} onChange={e => setFormData({ ...formData, font_english: e.target.value })} className="w-full bg-white/5 border border-white/10 p-3 rounded-xl outline-none focus:border-gold">
                <option value="Inter">Inter</option>
                <option value="Space Grotesk">Space Grotesk</option>
                <option value="Outfit">Outfit</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-white/40 uppercase tracking-widest">Bangla Font</label>
              <select value={formData.font_bangla} onChange={e => setFormData({ ...formData, font_bangla: e.target.value })} className="w-full bg-white/5 border border-white/10 p-3 rounded-xl outline-none focus:border-gold">
                <option value="Hind Siliguri">Hind Siliguri</option>
                <option value="Noto Sans Bengali">Noto Sans Bengali</option>
              </select>
            </div>
          </div>
        </div>

        <div className="glass-card p-8 rounded-3xl space-y-6">
          <h3 className="text-xl font-bold border-b border-white/10 pb-4">Social Links</h3>
          <div className="grid grid-cols-2 gap-6">
            {['whatsapp', 'facebook', 'instagram', 'behance', 'dribbble'].map(social => (
              <div key={social} className="space-y-2">
                <label className="text-xs font-bold text-white/40 uppercase tracking-widest">{social}</label>
                <input value={formData[social]} onChange={e => setFormData({ ...formData, [social]: e.target.value })} className="w-full bg-white/5 border border-white/10 p-3 rounded-xl outline-none focus:border-gold" />
              </div>
            ))}
          </div>
        </div>

        <button type="submit" className="w-full py-4 bg-gold text-premium-black font-bold rounded-2xl hover:scale-[1.01] transition-transform gold-glow">
          Save All Settings
        </button>
      </form>
    </div>
  );
};

export const AdminDashboard = () => {
  const token = localStorage.getItem('portfolio_token');
  const navigate = useNavigate();

  useEffect(() => {
    if (!token) navigate('/admin/login');
  }, [token, navigate]);

  if (!token) return null;

  return <AdminLayout>Dashboard</AdminLayout>;
};

export const AdminLogin = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    });
    const data = await res.json();
    if (data.token) {
      localStorage.setItem('portfolio_token', data.token);
      navigate('/admin');
    } else {
      setError(data.error || 'Login failed');
    }
  };

  return (
    <div className="min-h-screen bg-premium-black flex items-center justify-center p-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md glass-card p-10 rounded-3xl">
        <h2 className="text-3xl font-bold mb-2 text-center">Admin Login</h2>
        <p className="text-white/40 text-center mb-8">Enter your credentials to manage your portfolio.</p>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-bold text-white/40 uppercase tracking-widest">Username</label>
            <input value={username} onChange={e => setUsername(e.target.value)} className="w-full bg-white/5 border border-white/10 p-4 rounded-xl outline-none focus:border-gold" placeholder="admin" required />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-white/40 uppercase tracking-widest">Password</label>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} className="w-full bg-white/5 border border-white/10 p-4 rounded-xl outline-none focus:border-gold" placeholder="••••••••" required />
          </div>
          {error && <p className="text-red-400 text-sm text-center">{error}</p>}
          <button className="w-full py-4 bg-gold text-premium-black font-bold rounded-xl hover:scale-[1.02] transition-transform gold-glow">
            Login to Dashboard
          </button>
        </form>
      </motion.div>
    </div>
  );
};
