import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('projects');
  const [projects, setProjects] = useState([]);
  const [messages, setMessages] = useState([]);
  const [newProject, setNewProject] = useState({
    title: '', description: '', technologies: '', githubLink: '', liveLink: '', image: '', category: 'Web Development'
  });
  const navigate = useNavigate();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [projRes, msgRes] = await Promise.all([
        api.get('/projects'),
        api.get('/contact')
      ]);
      setProjects(projRes.data);
      setMessages(msgRes.data);
    } catch (err) {
      if (err.response?.status === 401) {
        localStorage.removeItem('token');
        navigate('/login');
      }
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  const handleAddProject = async (e) => {
    e.preventDefault();
    try {
      const techList = newProject.technologies.split(',').map(t => t.trim());
      await api.post('/projects', { ...newProject, technologies: techList });
      setNewProject({ title: '', description: '', technologies: '', githubLink: '', liveLink: '', image: '', category: 'Web Development' });
      fetchData();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteProject = async (id) => {
    try {
      await api.delete(`/projects/${id}`);
      fetchData();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <section className="admin-section">
      <div className="admin-sidebar glass-card">
        <h2 className="admin-logo gradient-text">Admin Panel</h2>
        <div className="admin-nav">
          <button className={`admin-tab ${activeTab === 'projects' ? 'active' : ''}`} onClick={() => setActiveTab('projects')}>Manage Projects</button>
          <button className={`admin-tab ${activeTab === 'messages' ? 'active' : ''}`} onClick={() => setActiveTab('messages')}>Inbox Messages</button>
        </div>
        <button className="btn btn-outline admin-logout" onClick={handleLogout}>Logout</button>
      </div>

      <div className="admin-content">
        <h2 className="content-title">{activeTab === 'projects' ? 'Projects Management' : 'Inbox Messages'}</h2>
        
        {activeTab === 'projects' && (
          <div className="admin-projects">
            <div className="add-project-card glass-card">
              <h3>Add New Project</h3>
              <form onSubmit={handleAddProject} className="admin-form">
                <input type="text" placeholder="Title" required value={newProject.title} onChange={e=>setNewProject({...newProject, title: e.target.value})} />
                <input type="text" placeholder="Description" required value={newProject.description} onChange={e=>setNewProject({...newProject, description: e.target.value})} />
                <input type="text" placeholder="Technologies (comma separated)" required value={newProject.technologies} onChange={e=>setNewProject({...newProject, technologies: e.target.value})} />
                <input type="text" placeholder="Image URL" required value={newProject.image} onChange={e=>setNewProject({...newProject, image: e.target.value})} />
                <input type="text" placeholder="GitHub Link" value={newProject.githubLink} onChange={e=>setNewProject({...newProject, githubLink: e.target.value})} />
                <input type="text" placeholder="Live Link" value={newProject.liveLink} onChange={e=>setNewProject({...newProject, liveLink: e.target.value})} />
                <select value={newProject.category} onChange={e=>setNewProject({...newProject, category: e.target.value})}>
                  <option>Web Development</option>
                  <option>Full Stack</option>
                  <option>AI/ML</option>
                  <option>Python</option>
                  <option>Hackathon Projects</option>
                </select>
                <button type="submit" className="btn btn-primary">Save Project</button>
              </form>
            </div>

            <div className="project-list glass-card">
              <h3>Existing Projects</h3>
              <table className="admin-table">
                <thead><tr><th>Title</th><th>Category</th><th>Action</th></tr></thead>
                <tbody>
                  {projects.map(p => (
                    <tr key={p.id}>
                      <td>{p.title}</td><td>{p.category}</td>
                      <td><button onClick={() => handleDeleteProject(p.id)} className="btn-delete">Delete</button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'messages' && (
          <div className="admin-messages glass-card">
            <table className="admin-table">
              <thead><tr><th>Date</th><th>Name</th><th>Email</th><th>Subject</th><th>Message</th></tr></thead>
              <tbody>
                {messages.map(m => (
                  <tr key={m.id}>
                    <td>{new Date(m.timestamp).toLocaleDateString()}</td>
                    <td>{m.name}</td><td>{m.email}</td><td>{m.subject}</td><td>{m.message}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
};

export default AdminDashboard;
