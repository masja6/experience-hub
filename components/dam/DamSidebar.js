'use client';
import React from 'react';
import { 
  Plus, Upload, Layout, Database, CheckCircle, 
  Monitor, Smartphone, Square, Image as ImageIcon,
  ChevronLeft
} from 'lucide-react';

export default function DamSidebar({ router, activeTab, filters, setFilters }) {
  return (
    <aside style={{ 
      width: '280px', 
      borderRight: '1px solid var(--border-color)', 
      background: 'rgba(255, 255, 255, 0.4)', 
      backdropFilter: 'blur(10px)',
      display: 'flex', 
      flexDirection: 'column', 
      zIndex: 10 
    }}>
      <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
        <div style={{ padding: '0.5rem', background: 'var(--primary-color)', borderRadius: '8px', color: 'white', display: 'flex' }}>
          <Layout size={20} strokeWidth={2.5} />
        </div>
        <h2 style={{ fontSize: '1.1rem', color: 'var(--text-main)', margin: 0, fontWeight: 700, letterSpacing: '-0.02em' }}>
          Creative Hub
        </h2>
      </div>

      <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.8rem', borderBottom: '1px solid var(--border-color)' }}>
        <button className="btn btn-primary" onClick={() => router.push('/dam/editor')} style={{ width: '100%', gap: '0.6rem' }}>
          <Plus size={18} /> Create Template
        </button>
        <button className="btn btn-secondary" style={{ width: '100%', gap: '0.6rem' }} onClick={() => router.push('/creative-hub/upload')}>
          <Upload size={18} /> Ingest Asset
        </button>
      </div>

      <div style={{ padding: '1.5rem', flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1.8rem' }}>
        <div>
          <h3 style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 800, letterSpacing: '0.1em', marginBottom: '1rem' }}>Library Filters</h3>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '0.3rem', display: 'block' }}>Categories</span>
            {['all', 'Backgrounds', 'Brand', 'Hotels', 'Flights'].map(cat => (
              <div 
                key={cat} 
                onClick={() => setFilters({...filters, category: cat})}
                style={{ 
                  padding: '0.6rem 0.8rem', 
                  borderRadius: 'var(--radius-md)', 
                  fontSize: '0.85rem', 
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.8rem',
                  background: filters.category === cat ? 'var(--primary-soft)' : 'transparent',
                  color: filters.category === cat ? 'var(--primary-color)' : 'var(--text-main)', /* Changed from text-muted */
                  fontWeight: filters.category === cat ? 700 : 500,
                  transition: 'all 0.2s',
                  opacity: filters.category === cat ? 1 : 0.8 /* Suble opacity for inactive instead of pale gray */
                }}
              >
                <div style={{ opacity: filters.category === cat ? 1 : 0.6 }}>
                  {cat === 'all' ? <Database size={16} /> : <ImageIcon size={16} />}
                </div>
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </div>
            ))}
          </div>
        </div>

        <div>
           <span style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '0.8rem', display: 'block' }}>Status Polarity</span>
           <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
             {['all', 'Approved', 'Draft'].map(st => (
               <div 
                key={st} 
                onClick={() => setFilters({...filters, status: st})}
                style={{ 
                  padding: '0.6rem 0.8rem', 
                  borderRadius: 'var(--radius-md)', 
                  fontSize: '0.85rem', 
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.8rem',
                  background: filters.status === st ? 'var(--primary-soft)' : 'transparent',
                  color: filters.status === st ? 'var(--primary-color)' : 'var(--text-main)', /* Changed from text-muted */
                  fontWeight: filters.status === st ? 700 : 500,
                  transition: 'all 0.2s',
                  opacity: filters.status === st ? 1 : 0.8
                }}
              >
                <CheckCircle size={16} style={{ opacity: filters.status === st ? 1 : 0.6 }} />
                {st.charAt(0).toUpperCase() + st.slice(1)}
              </div>
             ))}
           </div>
        </div>

        <div>
           <span style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '0.8rem', display: 'block' }}>Canvas Ratio</span>
           <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
             {['landscape', 'portrait', 'square'].map(ori => (
               <button 
                key={ori} 
                onClick={() => setFilters({...filters, orientation: ori})}
                title={ori}
                style={{ 
                  width: '42px',
                  height: '42px',
                  borderRadius: 'var(--radius-md)', 
                  border: '1.5px solid var(--border-color)',
                  background: filters.orientation === ori ? 'var(--primary-color)' : 'white',
                  color: filters.orientation === ori ? 'white' : 'var(--text-main)',
                  opacity: filters.orientation === ori ? 1 : 0.8,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'all 0.2s',
                  boxShadow: filters.orientation === ori ? 'var(--shadow-sm)' : 'none'
                }}
              >
                {ori === 'landscape' && <Monitor size={20} />}
                {ori === 'portrait' && <Smartphone size={20} />}
                {ori === 'square' && <Square size={20} />}
              </button>
             ))}
           </div>
        </div>
      </div>
      
      <div style={{ padding: '1.25rem 1.5rem', borderTop: '1px solid var(--border-color)', background: 'rgba(255,255,255,0.2)' }}>
         <button 
          style={{ background: 'none', border: 'none', color: 'var(--text-main)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.6rem', fontWeight: 800, fontSize: '0.85rem' }} 
          onClick={() => router.push('/')}
        >
            <ChevronLeft size={18} strokeWidth={2.5} /> Exit to Platform
         </button>
      </div>
    </aside>
  );
}
