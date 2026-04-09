'use client';
import React from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { 
  Plus, Upload, Layout, Database, CheckCircle, 
  Monitor, Smartphone, Square, Image as ImageIcon,
  ChevronLeft, Inbox, PieChart, ShieldCheck,
  FolderOpen
} from 'lucide-react';

export default function UnifiedSidebar({ router, activeTab, filters, setFilters }) {
  const pathname = usePathname();
  const isDamPath = pathname?.startsWith('/dam');

  const navItems = [
    { name: 'Dashboard', href: '/creative-hub', icon: <PieChart size={18} /> },
    { name: 'Approval Inbox', href: '/creative-hub/inbox', icon: <Inbox size={18} />, badge: 3 },
    { name: 'Ingest & Upload', href: '/creative-hub/upload', icon: <Upload size={18} /> },
  ];

  const libraryItems = [
    { name: 'Content DAM', href: '/dam', icon: <FolderOpen size={18} /> },
    { name: 'Campaign Spaces', href: '/creative-hub/campaigns', icon: <Database size={18} /> },
    { name: 'Brand Guardrails', href: '/creative-hub/guardrails', icon: <ShieldCheck size={18} /> },
  ];

  const renderLink = (item) => {
    const isActive = pathname === item.href;
    return (
      <Link 
        key={item.href} 
        href={item.href}
        style={{ 
          padding: '0.7rem 1.25rem', 
          borderRadius: 'var(--radius-md)', 
          fontSize: '0.85rem', 
          display: 'flex', 
          alignItems: 'center', 
          gap: '0.8rem',
          textDecoration: 'none',
          background: isActive ? 'var(--primary-soft)' : 'transparent',
          color: isActive ? 'var(--primary-color)' : 'var(--text-main)',
          fontWeight: isActive ? 700 : 500,
          opacity: isActive ? 1 : 0.8,
          transition: 'all 0.2s'
        }}
      >
        <div style={{ opacity: isActive ? 1 : 0.7 }}>{item.icon}</div>
        <span>{item.name}</span>
        {item.badge && (
          <span style={{ background: 'var(--danger-color)', color: 'white', padding: '0.1rem 0.4rem', borderRadius: '10px', fontSize: '0.65rem', fontWeight: 800, marginLeft: 'auto' }}>
            {item.badge}
          </span>
        )}
      </Link>
    );
  };

  return (
    <aside style={{ 
      width: '280px', 
      borderRight: '1px solid var(--border-color)', 
      background: 'rgba(255, 255, 255, 0.4)', 
      backdropFilter: 'blur(10px)',
      display: 'flex', 
      flexDirection: 'column', 
      zIndex: 10,
      height: '100vh'
    }}>
      <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
        <div style={{ padding: '0.5rem', background: 'var(--primary-color)', borderRadius: '8px', color: 'white', display: 'flex' }}>
          <Layout size={20} strokeWidth={2.5} />
        </div>
        <div>
          <h2 style={{ fontSize: '1.1rem', color: 'var(--text-main)', margin: 0, fontWeight: 800, letterSpacing: '-0.02em' }}>
            Creative Hub
          </h2>
          <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Experience Automation
          </div>
        </div>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', padding: '1.25rem' }}>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', marginBottom: '2rem' }}>
          {navItems.map(renderLink)}
        </div>

        <div style={{ marginBottom: '2rem' }}>
          <h3 style={{ fontSize: '0.7rem', color: 'var(--text-dim)', textTransform: 'uppercase', fontWeight: 800, letterSpacing: '0.1em', marginBottom: '0.8rem', paddingLeft: '0.5rem' }}>Libraries</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
            {libraryItems.map(renderLink)}
          </div>
        </div>

        {/* DAM Specific Filters - Only shown if on DAM page and control is provided */}
        {isDamPath && setFilters && (
          <div style={{ marginTop: '0.5rem', paddingTop: '1.5rem', borderTop: '1px solid var(--border-color)', display: 'flex', flexDirection: 'column', gap: '1.8rem' }}>
            <div>
              <span style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '0.8rem', display: 'block', paddingLeft: '0.5rem' }}>Categories</span>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
                {['all', 'Backgrounds', 'Brand', 'Hotels', 'Flights'].map(cat => (
                  <div 
                    key={cat} 
                    onClick={() => setFilters({...filters, category: cat})}
                    style={{ 
                      padding: '0.6rem 1rem', 
                      borderRadius: 'var(--radius-md)', 
                      fontSize: '0.85rem', 
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.8rem',
                      background: filters.category === cat ? 'var(--primary-soft)' : 'transparent',
                      color: filters.category === cat ? 'var(--primary-color)' : 'var(--text-main)',
                      fontWeight: filters.category === cat ? 750 : 500,
                      opacity: filters.category === cat ? 1 : 0.8,
                      transition: 'all 0.2s'
                    }}
                  >
                    <div style={{ opacity: filters.category === cat ? 1 : 0.6 }}>
                       <ImageIcon size={16} />
                    </div>
                    {cat.charAt(0).toUpperCase() + cat.slice(1)}
                  </div>
                ))}
              </div>
            </div>

            <div>
              <span style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '0.8rem', display: 'block', paddingLeft: '0.5rem' }}>Status Polarity</span>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
                {['all', 'Approved', 'Draft'].map(st => (
                  <div 
                    key={st} 
                    onClick={() => setFilters({...filters, status: st})}
                    style={{ 
                      padding: '0.6rem 1rem', 
                      borderRadius: 'var(--radius-md)', 
                      fontSize: '0.85rem', 
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.8rem',
                      background: filters.status === st ? 'var(--primary-soft)' : 'transparent',
                      color: filters.status === st ? 'var(--primary-color)' : 'var(--text-main)',
                      fontWeight: filters.status === st ? 750 : 500,
                      opacity: filters.status === st ? 1 : 0.8,
                      transition: 'all 0.2s'
                    }}
                  >
                    <CheckCircle size={16} style={{ opacity: filters.status === st ? 1 : 0.6 }} />
                    {st.charAt(0).toUpperCase() + st.slice(1)}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
      
      <div style={{ padding: '1.25rem 1.5rem', borderTop: '1px solid var(--border-color)', background: 'rgba(255,255,255,0.2)' }}>
         <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '1.25rem' }}>
           <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'var(--text-main)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: '0.75rem' }}>JD</div>
           <div>
             <div style={{ fontSize: '0.85rem', fontWeight: 800, color: 'var(--text-main)' }}>Jane Designer</div>
             <div style={{ fontSize: '0.7rem', color: 'var(--text-dim)', fontWeight: 600 }}>Lead Creative</div>
           </div>
         </div>
         <button 
          style={{ background: 'none', border: 'none', color: 'var(--text-main)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.6rem', fontWeight: 800, fontSize: '0.8rem', width: '100%', padding: '0.5rem' }} 
          onClick={() => router.push('/')}
        >
            <ChevronLeft size={16} strokeWidth={2.5} /> Exit Workspace
         </button>
      </div>
    </aside>
  );
}
