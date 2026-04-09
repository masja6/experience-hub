'use client';
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  X, Info, GitBranch, Database, 
  Calendar, User, Maximize, Activity,
  Download, Share2, Edit3, Crown,
  CheckCircle, Clock, Image as ImageIcon
} from 'lucide-react';

const getStatusBadge = (status) => {
  const isApproved = status === 'Approved';
  return (
    <div style={{ 
      display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.65rem', fontWeight: 800, 
      color: isApproved ? 'var(--success-color)' : 'var(--warning-color)', 
      background: 'rgba(255,255,255,0.95)', padding: '0.25rem 0.6rem', borderRadius: '20px', 
      border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-sm)'
    }}>
        {isApproved ? <CheckCircle size={10} strokeWidth={3} /> : <Clock size={10} strokeWidth={3} />}
        {status.toUpperCase()}
    </div>
  );
};

export default function DamPropertiesPane({ asset, setPropertiesPaneAsset, router }) {
  const [activeTab, setActiveTab] = useState('details'); // 'details' | 'ancestry'
  const [childrenAssets, setChildrenAssets] = useState([]);

  useEffect(() => {
    setActiveTab('details');
    if (asset && asset.tier === 'Master') {
      fetch(`/api/assets`)
        .then(r => r.json())
        .then(data => {
           setChildrenAssets(data.filter(a => a.parentId === asset.id));
        })
        .catch(console.error);
    } else {
      setChildrenAssets([]);
    }
  }, [asset]);

  return (
    <AnimatePresence>
      {asset && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPropertiesPaneAsset(null)}
            style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.2)', backdropFilter: 'blur(4px)', zIndex: 100 }} 
          />
          
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            style={{ 
                position: 'fixed', top: 0, right: 0, bottom: 0, width: '460px', 
                background: 'rgba(255, 255, 255, 0.85)', 
                backdropFilter: 'blur(20px) saturate(160%)',
                boxShadow: '-10px 0 40px rgba(0,0,0,0.1)', zIndex: 101, 
                display: 'flex', flexDirection: 'column',
                borderLeft: '1px solid rgba(255,255,255,0.4)',
                overflow: 'hidden'
            }}
          >
            {/* Header */}
            <div style={{ padding: '1.5rem 2rem', borderBottom: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(255,255,255,0.5)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                  <div style={{ padding: '0.4rem', background: 'var(--primary-color)', borderRadius: '6px', color: 'white', display: 'flex' }}>
                    <Info size={16} />
                  </div>
                  <h2 style={{ margin: 0, fontSize: '1rem', color: 'var(--text-main)', fontWeight: 700 }}>Asset Intelligence</h2>
                </div>
                <button 
                  style={{ background: 'var(--bg-color)', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', padding: '0.4rem', borderRadius: '50%', display: 'flex', transition: 'all 0.2s' }} 
                  onClick={() => setPropertiesPaneAsset(null)}
                >
                  <X size={20} />
                </button>
            </div>

            {/* Quick Preview Card */}
            <div style={{ padding: '2rem', display: 'flex', gap: '1.5rem', alignItems: 'center', background: 'white', borderBottom: '1px solid var(--border-color)', position: 'relative' }}>
                <div style={{ width: '100px', height: '100px', background: 'var(--bg-color)', borderRadius: '12px', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: 'var(--shadow-md)' }}>
                   {asset.url ? (
                     <img src={asset.url} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                   ) : (
                     <div style={{ color: 'var(--text-muted)', opacity: 0.2 }}><ImageIcon size={40} /></div>
                   )}
                </div>
                <div style={{ flex: 1, overflow: 'hidden' }}>
                   <h3 style={{ margin: '0 0 0.4rem 0', fontSize: '1.1rem', color: 'var(--text-main)', fontWeight: 800, letterSpacing: '-0.02em' }}>{asset.name}</h3>
                   <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 500 }}>{asset.fileSize || '3.2 MB'} • {asset.type.toUpperCase()}</div>
                   <div style={{ marginTop: '0.8rem', display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
                      {getStatusBadge(asset.status || 'Draft')}
                      {asset.tier && asset.tier !== 'Flat' && (
                         <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.65rem', fontWeight: 800, color: 'var(--primary-color)', background: 'var(--primary-soft)', padding: '0.25rem 0.7rem', borderRadius: '20px' }}>
                            {asset.tier === 'Master' ? <Crown size={12} fill="currentColor" /> : <GitBranch size={12} />}
                            {asset.tier.toUpperCase()}
                         </div>
                      )}
                   </div>
                </div>
            </div>

            {/* Tabs */}
            <div style={{ display: 'flex', padding: '0 1rem', background: 'rgba(255,255,255,0.4)', gap: '0.5rem' }}>
                <button 
                  onClick={()=>setActiveTab('details')} 
                  style={{ 
                    padding: '1.2rem 1.5rem', border: 'none', background: 'transparent', 
                    color: activeTab==='details' ? 'var(--primary-color)' : 'var(--text-muted)', 
                    fontWeight: 700, cursor: 'pointer', 
                    borderBottom: activeTab==='details' ? '3px solid var(--primary-color)' : '3px solid transparent', 
                    transition: 'all 0.2s', fontSize: '0.8rem' 
                  }}
                >
                  Lineage & Meta
                </button>
                {asset.tier === 'Master' && (
                  <button 
                    onClick={()=>setActiveTab('ancestry')} 
                    style={{ 
                      padding: '1.2rem 1.5rem', border: 'none', background: 'transparent', 
                      color: activeTab==='ancestry' ? 'var(--primary-color)' : 'var(--text-muted)', 
                      fontWeight: 700, cursor: 'pointer', 
                      borderBottom: activeTab==='ancestry' ? '3px solid var(--primary-color)' : '3px solid transparent', 
                      transition: 'all 0.2s', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '0.5rem' 
                    }}
                  >
                    Creative Ancestry 
                    <span style={{ background: 'var(--primary-color)', color: 'white', padding: '0.1rem 0.5rem', borderRadius: '10px', fontSize: '0.65rem' }}>
                      {childrenAssets.length}
                    </span>
                  </button>
                )}
            </div>

            {/* Scroll Content */}
            <div style={{ flex: 1, overflowY: 'auto', padding: '2rem', background: 'transparent' }}>
                {activeTab === 'details' && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                    <SectionTitle icon={<Database size={14}/>} title="System Attributes" />
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem', marginBottom: '2.5rem' }}>
                       <DataRow label="Asset ID" value={asset.id} isCode />
                       <DataRow icon={<User size={14}/>} label="Ownership" value={asset.author || 'Senior Creative Team'} />
                       <DataRow icon={<Calendar size={14}/>} label="Ingested On" value={new Date(asset.uploadedAt).toLocaleDateString(undefined, {month: 'long', day: 'numeric', year: 'numeric'})} />
                    </div>

                    <SectionTitle icon={<Maximize size={14}/>} title="Canvas Geometry" />
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem', marginBottom: '2.5rem' }}>
                       <DataRow label="Dimensions" value={asset.dimensions || '1920 x 1080'} />
                       <DataRow label="Orientation" value={asset.orientation || 'Landscape'} capitalize />
                       {asset.parentId && (
                          <div onClick={() => router.push(`/dam?id=${asset.parentId}`)} style={{ display: 'flex', padding: '1rem', background: 'var(--primary-soft)', borderRadius: 'var(--radius-md)', cursor: 'pointer', gap: '0.8rem', alignItems: 'center', border: '1px solid hsla(var(--primary-h), var(--primary-s), var(--primary-l), 0.2)' }}>
                            <GitBranch size={16} color="var(--primary-color)" />
                            <div>
                              <div style={{ fontSize: '0.7rem', fontWeight: 800, color: 'var(--primary-color)', textTransform: 'uppercase' }}>Derived From</div>
                              <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-main)' }}>Master PSD #{asset.parentId}</div>
                            </div>
                          </div>
                       )}
                    </div>

                    <SectionTitle icon={<Activity size={14}/>} title="Platform Intelligence" />
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '2.5rem' }}>
                      <StatBlock label="Active Journeys" value={asset.usageMetrics?.journeys || '12'} />
                      <StatBlock label="DCO Variants" value={asset.usageMetrics?.templates || '4'} />
                    </div>
                  </motion.div>
                )}

                {activeTab === 'ancestry' && asset.tier === 'Master' && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                     <div style={{ background: 'var(--primary-soft)', padding: '1.25rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--primary-soft)' }}>
                        <p style={{ margin: '0 0 0.4rem 0', fontSize: '0.85rem', color: 'var(--primary-color)', fontWeight: 800 }}>DCO VARIANT ENGINE</p>
                        <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>lineage tracking for all auto-generated AI crops and localized variants spawned from this Master PSD.</p>
                     </div>
                     
                     {childrenAssets.length === 0 ? (
                       <div style={{ textAlign: 'center', padding: '3rem 0', color: 'var(--text-muted)', opacity: 0.5 }}>
                          <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>🧬</div>
                          No variants generated yet.
                       </div>
                     ) : (
                       <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                         {childrenAssets.map(child => (
                           <div 
                            key={child.id} 
                            onClick={() => setPropertiesPaneAsset(child)} 
                            style={{ 
                              display: 'flex', gap: '1rem', background: '#ffffff', border: '1px solid var(--border-color)', 
                              padding: '0.8rem', borderRadius: 'var(--radius-md)', cursor: 'pointer', transition: 'all 0.2s',
                              boxShadow: 'var(--shadow-sm)'
                            }}
                           >
                              <div style={{ width: '60px', height: '60px', background: 'var(--bg-color)', borderRadius: '6px', overflow: 'hidden' }}>
                                 <img src={child.url} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                              </div>
                              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                                 <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '0.2rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{child.name}</div>
                                 <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', display: 'flex', gap: '0.6rem', fontWeight: 600 }}>
                                    <span>{child.dimensions}</span>
                                    <span style={{ color: child.status === 'Approved' ? 'var(--success-color)' : 'var(--warning-color)' }}>• {child.status.toUpperCase()}</span>
                                 </div>
                              </div>
                           </div>
                         ))}
                       </div>
                     )}
                     <button className="btn btn-primary" style={{ width: '100%', padding: '1rem', gap: '0.6rem' }} onClick={() => router.push(`/dam/editor?id=${asset.id}`)}>
                        <Edit3 size={16} /> Manage Intent Zones
                     </button>
                  </motion.div>
                )}
            </div>

            {/* Footer Actions */}
            <div style={{ padding: '1.5rem 2rem', borderTop: '1px solid var(--border-color)', background: 'white', display: 'flex', gap: '1rem' }}>
                <button className="btn btn-primary" style={{ flex: 1, gap: '0.6rem' }}>
                   <Download size={16} /> Download
                </button>
                <button className="btn btn-secondary" style={{ background: 'var(--bg-color)', border: 'none' }}>
                   <Share2 size={16} />
                </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

const SectionTitle = ({ icon, title }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1.25rem', borderBottom: '1.5px solid var(--border-color)', paddingBottom: '0.6rem' }}>
    <div style={{ color: 'var(--primary-color)' }}>{icon}</div>
    <h4 style={{ margin: 0, color: 'var(--text-main)', fontSize: '0.75rem', textTransform: 'uppercase', fontWeight: 800, letterSpacing: '0.08em' }}>{title}</h4>
  </div>
);

const DataRow = ({ icon, label, value, isCode, capitalize }) => (
  <div style={{ display: 'grid', gridTemplateColumns: '130px 1fr', gap: '1rem', alignItems: 'center' }}>
    <label style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '0.5rem', opacity: 0.8 }}>
      {icon} {label}
    </label>
    <div style={{ 
      fontSize: '0.85rem', fontWeight: isCode ? 700 : 600, color: 'var(--text-main)', 
      fontFamily: isCode ? 'monospace' : 'inherit',
      background: isCode ? 'var(--bg-color)' : 'transparent',
      padding: isCode ? '0.2rem 0.5rem' : 0,
      borderRadius: '4px',
      textTransform: capitalize ? 'capitalize' : 'none',
      border: isCode ? '1px solid var(--border-color)' : 'none'
    }}>
      {value}
    </div>
  </div>
);

const StatBlock = ({ label, value }) => (
  <div style={{ background: 'white', padding: '1.25rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', textAlign: 'center', boxShadow: 'var(--shadow-sm)' }}>
    <div style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--primary-color)', letterSpacing: '-0.02em' }}>{value}</div>
    <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase', marginTop: '0.25rem' }}>{label}</div>
  </div>
);
