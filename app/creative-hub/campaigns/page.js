'use client';
import { useState, useEffect } from 'react';

export default function CampaignWorkspaces() {
  const [campaigns, setCampaigns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  
  // Form State
  const [newName, setNewName] = useState('');
  const [newProfile, setNewProfile] = useState('Standard');
  const [creating, setCreating] = useState(false);

  const fetchCampaigns = async () => {
    setLoading(true);
    const res = await fetch('/api/campaigns');
    const data = await res.json();
    setCampaigns(data);
    setLoading(false);
  };

  useEffect(() => { fetchCampaigns(); }, []);

  const handleCreate = async () => {
    if (!newName) return;
    setCreating(true);
    await fetch('/api/campaigns', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: newName, guardrailsProfile: newProfile, creator: 'Current Admin' })
    });
    setNewName('');
    setShowModal(false);
    setCreating(false);
    fetchCampaigns();
  };

  const handleToggleStatus = async (id, currentStatus) => {
    const newStatus = currentStatus === 'Active' ? 'Archived' : 'Active';
    await fetch('/api/campaigns', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, status: newStatus })
    });
    fetchCampaigns();
  };

  return (
    <div style={{ padding: '2.5rem', maxWidth: '1000px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem' }}>
        <div>
          <h1 style={{ fontSize: '1.75rem', color: '#2c3e50', margin: '0 0 0.5rem 0' }}>Campaign Workspaces</h1>
          <p style={{ color: '#7f8c8d', margin: 0 }}>Establish isolated environments to govern assets, templates, and strict brand guardrails per campaign.</p>
        </div>
        <button 
           className="btn btn-primary"
           onClick={() => setShowModal(true)}
           style={{ background: '#3498db', color: 'white', border: 'none', padding: '0.8rem 1.5rem', borderRadius: '4px', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
           <span>➕</span> Create Workspace
        </button>
      </div>

      <div style={{ background: '#ffffff', borderRadius: '8px', border: '1px solid #e0e6ed', overflow: 'hidden', boxShadow: '0 4px 6px rgba(0,0,0,0.02)', minHeight: '300px' }}>
         <div style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid #e0e6ed', background: '#fafbfc', display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr 1fr 1fr', gap: '1rem', fontWeight: 600, color: '#2c3e50', fontSize: '0.85rem', textTransform: 'uppercase' }}>
            <div>Workspace Name</div>
            <div>Status</div>
            <div>Assets</div>
            <div>Templates</div>
            <div>Guardrail Strictness</div>
            <div style={{ textAlign: 'right' }}>Actions</div>
         </div>
         
         {loading ? (
            <div style={{ padding: '2rem', textAlign: 'center', color: '#7f8c8d' }}>Loading workspaces...</div>
         ) : campaigns.length === 0 ? (
            <div style={{ padding: '3rem', textAlign: 'center', color: '#7f8c8d' }}>No workspaces found. Create one.</div>
         ) : (
           campaigns.map(c => (
             <div key={c.id} style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid #f1f2f6', display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr 1fr 1fr', gap: '1rem', alignItems: 'center', fontSize: '0.9rem', color: '#34495e', opacity: c.status === 'Archived' ? 0.6 : 1, transition: 'background 0.2s' }} className="table-row">
                <div>
                   <div style={{ fontWeight: 600, color: '#2980b9' }}>{c.name}</div>
                   <div style={{ fontSize: '0.75rem', color: '#7f8c8d', marginTop: '0.2rem' }}>Created by {c.creator}</div>
                </div>
                <div>
                   <span style={{ padding: '0.2rem 0.6rem', background: c.status === 'Active' ? '#e1ffc7' : '#e0e6ed', color: c.status === 'Active' ? '#27ae60' : '#7f8c8d', borderRadius: '12px', fontSize: '0.75rem', fontWeight: 600 }}>{c.status}</span>
                </div>
                <div style={{ fontWeight: 600 }}>{c.assets}</div>
                <div style={{ fontWeight: 600 }}>{c.templates}</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                   <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: c.guardrailsProfile === 'Strict' ? '#e74c3c' : (c.guardrailsProfile === 'Standard' ? '#f39c12' : '#2ecc71') }} />
                   {c.guardrailsProfile}
                </div>
                <div style={{ textAlign: 'right', display: 'flex', justifyContent: 'flex-end', gap: '1rem' }}>
                   <button onClick={() => handleToggleStatus(c.id, c.status)} style={{ background: 'transparent', border: 'none', color: c.status === 'Active' ? '#e74c3c' : '#2ecc71', cursor: 'pointer', fontWeight: 600, fontSize: '0.8rem' }}>
                     {c.status === 'Active' ? 'Archive' : 'Restore'}
                   </button>
                </div>
             </div>
           ))
         )}
      </div>

      {showModal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
           <div style={{ background: 'white', borderRadius: '8px', width: '500px', padding: '2rem', boxShadow: '0 20px 40px rgba(0,0,0,0.2)', animation: 'slideDown 0.3s ease' }}>
              <h2 style={{ margin: '0 0 1.5rem 0', color: '#2c3e50' }}>Create New Workspace</h2>
              
              <div style={{ marginBottom: '1.5rem' }}>
                 <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.5rem', color: '#34495e' }}>Campaign / Workspace Name</label>
                 <input autoFocus value={newName} onChange={e=>setNewName(e.target.value)} placeholder="e.g. Winter Getaways 2026" style={{ width: '100%', padding: '0.8rem', border: '1px solid #dcdde1', borderRadius: '4px', fontSize: '1rem', outline: 'none' }} />
              </div>
              
              <div style={{ marginBottom: '2rem' }}>
                 <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.5rem', color: '#34495e' }}>Guardrail Strictness Profile</label>
                 <select value={newProfile} onChange={e=>setNewProfile(e.target.value)} style={{ width: '100%', padding: '0.8rem', border: '1px solid #dcdde1', borderRadius: '4px', fontSize: '1rem', outline: 'none', background: 'white' }}>
                    <option value="Strict">Strict (Flights, Legal Heavy)</option>
                    <option value="Standard">Standard (General Offers)</option>
                    <option value="Relaxed">Relaxed (Social Media Exploratory)</option>
                 </select>
              </div>
              
              <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
                 <button onClick={() => setShowModal(false)} style={{ background: '#ecf0f1', color: '#34495e', border: 'none', padding: '0.8rem 1.5rem', borderRadius: '4px', fontWeight: 600, cursor: 'pointer' }}>Cancel</button>
                 <button onClick={handleCreate} disabled={!newName || creating} style={{ background: '#3498db', color: 'white', border: 'none', padding: '0.8rem 1.5rem', borderRadius: '4px', fontWeight: 600, cursor: 'pointer', opacity: !newName ? 0.6 : 1 }}>
                   {creating ? 'Creating...' : 'Launch Workspace'}
                 </button>
              </div>
           </div>
        </div>
      )}

      <style>{`.table-row:hover { background: #fdfdfd !important; } @keyframes slideDown { from { transform: translateY(-20px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }`}</style>
    </div>
  );
}
