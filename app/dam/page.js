'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Globe, Zap, ShieldCheck, Search, 
  Filter, Grid, List, Plus, 
  Trash2, Download, X, ChevronDown,
  Layout, Sparkles
} from 'lucide-react';
import useAssetsFilter from '@/hooks/useAssetsFilter';
import UnifiedSidebar from '@/components/Layout/UnifiedSidebar';
import DamAssetCard from '@/components/dam/DamAssetCard';
import DamPropertiesPane from '@/components/dam/DamPropertiesPane';
import CreativeBuilderDrawer from '@/components/CreativeBuilderDrawer';

export default function DamDashboard() {
  const router = useRouter();
  const { 
    assets, searchTerm, setSearchTerm, activeTab, setActiveTab, 
    filters, setFilters, sortBy, setSortBy 
  } = useAssetsFilter();
  
  const [selectedAssetIds, setSelectedAssetIds] = useState(new Set());
  const [propertiesPaneAsset, setPropertiesPaneAsset] = useState(null);
  const [hoveredAssetId, setHoveredAssetId] = useState(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [activeWorkspace, setActiveWorkspace] = useState('global');
  const [campaigns, setCampaigns] = useState([]);

  useEffect(() => {
    fetch('/api/campaigns')
      .then(res => res.json())
      .then(data => setCampaigns(data.filter(c => c.status === 'Active')))
      .catch(console.error);
  }, []);

  const activeCampaignObj = campaigns.find(c => c.id === activeWorkspace);

  const toggleSelection = (e, id) => {
    e.stopPropagation();
    const newSelected = new Set(selectedAssetIds);
    if (newSelected.has(id)) newSelected.delete(id);
    else newSelected.add(id);
    setSelectedAssetIds(newSelected);
  };

  const selectAll = () => {
    if (selectedAssetIds.size === assets.length) setSelectedAssetIds(new Set());
    else setSelectedAssetIds(new Set(assets.map(a => a.id)));
  };

  return (
    <div style={{ display: 'flex', height: '100vh', background: 'var(--bg-color)', overflow: 'hidden' }}>
      
      <UnifiedSidebar 
        router={router} 
        activeTab={activeTab} 
        filters={filters} 
        setFilters={setFilters} 
      />

      <main style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', position: 'relative' }}>
         
         {/* Workspace Context Bar - Premium Implementation */}
         <div style={{ 
           background: 'rgba(15, 23, 42, 0.95)', 
           backdropFilter: 'blur(10px)',
           color: 'white', 
           padding: '0.75rem 2rem', 
           display: 'flex', 
           justifyContent: 'space-between', 
           alignItems: 'center', 
           zIndex: 20,
           borderBottom: '1px solid rgba(255,255,255,0.1)'
         }}>
           <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
             <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: 'rgba(255,255,255,0.5)', fontSize: '0.7rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
               <Globe size={14} /> Campaign Space
             </div>
             <div style={{ position: 'relative' }}>
               <select 
                  value={activeWorkspace}
                  onChange={(e) => setActiveWorkspace(e.target.value)}
                  style={{ 
                    background: 'rgba(255,255,255,0.1)', 
                    color: 'white', 
                    border: '1px solid rgba(255,255,255,0.2)', 
                    padding: '0.4rem 2.5rem 0.4rem 1rem', 
                    borderRadius: '8px', 
                    fontSize: '0.85rem', 
                    fontWeight: 600,
                    outline: 'none', 
                    cursor: 'pointer', 
                    appearance: 'none',
                    minWidth: '240px'
                  }}>
                  <option value="global">Global (All Business Units)</option>
                  {campaigns.map(c => (
                     <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
               </select>
               <ChevronDown size={14} style={{ position: 'absolute', right: '0.8rem', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', opacity: 0.5 }} />
             </div>
           </div>

           <AnimatePresence>
             {activeWorkspace !== 'global' && activeCampaignObj && (
               <motion.div 
                initial={{ opacity: 0, x: 20 }} 
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}
               >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#a5f3fc', fontSize: '0.75rem', fontWeight: 600, padding: '0.3rem 0.8rem', background: 'rgba(255,255,255,0.05)', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.1)' }}>
                     <ShieldCheck size={14} />
                     Guardrails: <span style={{ color: 'white' }}>{activeCampaignObj.guardrailsProfile}</span>
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.6)', fontWeight: 500 }}>
                    Owner: <span style={{ color: 'white', fontWeight: 700 }}>{activeCampaignObj.creator}</span>
                  </div>
               </motion.div>
             )}
           </AnimatePresence>
         </div>

         {/* Content Header - Toolbar */}
         <header style={{ 
           padding: '1.5rem 2rem', 
           background: '#ffffff', 
           borderBottom: '1px solid var(--border-color)', 
           display: 'flex', 
           justifyContent: 'space-between', 
           alignItems: 'center', 
           zIndex: 5,
           boxShadow: '0 2px 10px rgba(0,0,0,0.02)'
         }}>
            <div style={{ display: 'flex', background: 'var(--bg-color)', borderRadius: '12px', padding: '0.3rem', gap: '0.3rem', border: '1px solid var(--border-color)' }}>
              {['all', 'photo', 'logo', 'video', 'template'].map(tab => (
                <button key={tab} 
                        onClick={() => setActiveTab(tab)}
                        style={{ 
                          padding: '0.5rem 1.5rem', 
                          background: activeTab === tab ? '#ffffff' : 'transparent', 
                          border: 'none', 
                          borderRadius: '8px', 
                          color: activeTab === tab ? 'var(--primary-color)' : 'var(--text-muted)', 
                          fontWeight: 700, 
                          boxShadow: activeTab===tab ? 'var(--shadow-sm)' : 'none', 
                          cursor: 'pointer', 
                          transition: 'all 0.2s', 
                          textTransform: 'capitalize', 
                          fontSize: '0.8rem',
                          letterSpacing: '0.02em'
                        }}>
                  {tab}
                </button>
              ))}
            </div>
            
            <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'center' }}>
              <div style={{ position: 'relative' }}>
                <Search size={16} style={{ position: 'absolute', left: '0.8rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                <input 
                  className="input-field" 
                  placeholder="Search assets..." 
                  value={searchTerm} 
                  onChange={e => setSearchTerm(e.target.value)} 
                  style={{ width: '280px', paddingLeft: '2.5rem', height: '40px' }} 
                />
              </div>
              
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <select className="input-field" value={sortBy} onChange={e => setSortBy(e.target.value)} style={{ width: '150px', height: '40px', fontSize: '0.8rem', fontWeight: 600 }}>
                  <option value="recent">Date Added</option>
                  <option value="usage">Most Used</option>
                  <option value="name">Alphabetic</option>
                </select>
                <button className="btn btn-secondary" style={{ padding: '0 0.75rem', height: '40px', background: 'white' }}>
                  <Filter size={16} />
                </button>
              </div>

              <div style={{ height: '24px', width: '1px', background: 'var(--border-color)' }} />
              
              <button 
                 className="btn btn-primary" 
                 onClick={() => setIsDrawerOpen(true)}
                 style={{ height: '40px', padding: '0 1.5rem', gap: '0.6rem', boxShadow: 'var(--shadow-md)' }}
              >
                 <Sparkles size={16} fill="white" /> 
                 <span>Create AI Template</span>
              </button>
            </div>
         </header>

         {/* Main Grid Area */}
         <div style={{ flex: 1, padding: '2rem', overflowY: 'auto', background: 'var(--bg-color)' }}>
           <div style={{ marginBottom: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
             <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
               <button 
                  onClick={selectAll} 
                  style={{ background: 'white', border: '1px solid var(--border-color)', padding: '0.4rem 1rem', borderRadius: '8px', cursor: 'pointer', fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', boxShadow: 'var(--shadow-sm)' }}
               >
                  {selectedAssetIds.size === assets.length && assets.length > 0 ? 'Deselect All' : 'Select Group'}
               </button>
               <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600, opacity: 0.7 }}>
                 Showing {assets.length} results
               </span>
             </div>
             
             <div style={{ display: 'flex', gap: '0.25rem', background: 'white', padding: '0.2rem', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
               <button style={{ padding: '0.4rem', borderRadius: '6px', background: 'var(--bg-color)', border: 'none', color: 'var(--primary-color)' }}><Grid size={16}/></button>
               <button style={{ padding: '0.4rem', borderRadius: '6px', background: 'transparent', border: 'none', color: 'var(--text-muted)' }}><List size={16}/></button>
             </div>
           </div>
           
           <motion.div 
              layout
              style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '2rem' }}
           >
             {assets.map(asset => (
               <DamAssetCard 
                 key={asset.id}
                 asset={asset}
                 isSelected={selectedAssetIds.has(asset.id)}
                 hoveredAssetId={hoveredAssetId}
                 setHoveredAssetId={setHoveredAssetId}
                 setPropertiesPaneAsset={setPropertiesPaneAsset}
                 toggleSelection={toggleSelection}
                 router={router}
               />
             ))}
           </motion.div>
           
           {assets.length === 0 && (
             <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ textAlign: 'center', padding: '8rem 0', color: 'var(--text-muted)' }}>
               <div style={{ background: 'white', width: '80px', height: '80px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem', boxShadow: 'var(--shadow-md)' }}>
                  <Search size={32} strokeWidth={1.5} opacity={0.3} />
               </div>
               <h3 style={{ margin: 0, fontSize: '1.2rem', fontWeight: 750, color: 'var(--text-main)' }}>No assets in this view</h3>
               <p style={{ marginTop: '0.5rem', fontSize: '0.9rem' }}>Try adjusting your filters or workspace context.</p>
             </motion.div>
           )}
         </div>

         {/* Floating Bulk Action Bar */}
         <AnimatePresence>
           {selectedAssetIds.size > 0 && (
             <motion.div 
               initial={{ y: 100, opacity: 0 }}
               animate={{ y: 0, opacity: 1 }}
               exit={{ y: 100, opacity: 0 }}
               style={{ 
                 position: 'absolute', bottom: '2.5rem', left: '50%', transform: 'translateX(-50%)', 
                 background: 'rgba(15, 23, 42, 0.9)', 
                 backdropFilter: 'blur(12px)',
                 color: 'white', padding: '0.75rem 2rem', borderRadius: '16px', 
                 display: 'flex', alignItems: 'center', gap: '2.5rem', 
                 boxShadow: '0 20px 50px rgba(0,0,0,0.3)', zIndex: 100,
                 border: '1px solid rgba(255,255,255,0.1)'
               }}
             >
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={{ background: 'var(--primary-color)', width: '28px', height: '28px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem', fontWeight: 800 }}>
                    {selectedAssetIds.size}
                  </div>
                  <span style={{ fontWeight: 700, fontSize: '0.85rem', letterSpacing: '-0.01em' }}>Assets Selected</span>
                </div>
                
                <div style={{ display: 'flex', gap: '0.8rem' }}>
                  <button className="btn btn-secondary" style={{ background: 'rgba(255,255,255,0.1)', color: 'white', border: 'none', padding: '0.5rem 1.25rem', gap: '0.5rem', fontSize: '0.8rem' }}>
                    <Download size={14} /> Bulk Export
                  </button>
                  <button className="btn btn-secondary" style={{ background: 'rgba(255,255,255,0.1)', color: 'white', border: 'none', padding: '0.5rem 1.25rem', gap: '0.5rem', fontSize: '0.8rem' }}>
                    <Layout size={14} /> Batch Map
                  </button>
                  <button className="btn btn-secondary" style={{ background: 'rgba(244, 63, 94, 0.2)', color: '#fda4af', border: 'none', padding: '0.5rem 1.25rem', gap: '0.5rem', fontSize: '0.8rem' }}>
                    <Trash2 size={14} /> Delete
                  </button>
                </div>
                
                <div style={{ width: '1px', height: '24px', background: 'rgba(255,255,255,0.2)' }} />
                
                <button 
                  style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.4)', cursor: 'pointer', display: 'flex', padding: '0.25rem' }} 
                  onClick={() => setSelectedAssetIds(new Set())}
                >
                  <X size={20} />
                </button>
             </motion.div>
           )}
         </AnimatePresence>
      </main>

      <DamPropertiesPane 
         asset={propertiesPaneAsset} 
         setPropertiesPaneAsset={setPropertiesPaneAsset} 
         router={router} 
      />

      <CreativeBuilderDrawer 
         isOpen={isDrawerOpen} 
         onClose={() => setIsDrawerOpen(false)} 
         onSave={() => alert('Saved to DCO Orchestrator!')} 
      />
    </div>
  );
}
