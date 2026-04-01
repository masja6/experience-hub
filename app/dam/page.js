'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function DamDashboard() {
  const router = useRouter();
  const [assets, setAssets] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('all');
  const [filters, setFilters] = useState({ category: 'all', status: 'all', orientation: 'all' });
  const [sortBy, setSortBy] = useState('recent');
  
  // Selection and Action States
  const [selectedAssetIds, setSelectedAssetIds] = useState(new Set());
  const [propertiesPaneAsset, setPropertiesPaneAsset] = useState(null);
  const [hoveredAssetId, setHoveredAssetId] = useState(null);

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      fetchAssets();
    }, 300);
    return () => clearTimeout(delayDebounceFn);
  }, [activeTab, filters, searchTerm, sortBy]);

  const fetchAssets = () => {
    const params = new URLSearchParams();
    if (activeTab !== 'all') params.append('type', activeTab);
    if (filters.category !== 'all') params.append('category', filters.category);
    if (filters.status !== 'all') params.append('status', filters.status);
    if (filters.orientation !== 'all') params.append('orientation', filters.orientation);
    if (searchTerm) params.append('search', searchTerm);
    params.append('sortBy', sortBy);

    fetch(`/api/assets?${params.toString()}`)
      .then(res => res.json())
      .then(data => setAssets(Array.isArray(data) ? data : []))
      .catch(console.error);
  };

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

  const getStatusBadge = (status) => {
    const color = status === 'Approved' ? 'var(--success-color)' : '#f39c12';
    return (
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.7rem', fontWeight: 600, color: 'var(--text-primary)', background: '#fff', padding: '0.2rem 0.5rem', borderRadius: '12px', border: '1px solid var(--border-color)', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
         <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: color }} />
         {status.toUpperCase()}
      </div>
    );
  };

  const getPreviewIcon = (type) => {
    switch (type) {
      case 'template': return '📄';
      case 'video': return '🎥';
      case 'photo': return '🖼️';
      case 'logo': return '✨';
      default: return '📁';
    }
  };

  return (
    <div style={{ display: 'flex', height: '100vh', background: '#e9ecef', overflow: 'hidden' }}>
      
      {/* Faceted Filter Sidebar */}
      <aside style={{ width: '280px', borderRight: '1px solid var(--border-color)', background: '#ffffff', display: 'flex', flexDirection: 'column', zIndex: 10 }}>
         <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--border-color)' }}>
            <h2 style={{ fontSize: '1.2rem', color: 'var(--text-primary)', margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span style={{color: 'var(--primary-color)'}}>✦</span> Assets Manager
            </h2>
         </div>

         <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem', borderBottom: '1px solid var(--border-color)' }}>
            <button className="btn btn-primary" onClick={() => router.push('/dam/editor')} style={{ width: '100%', padding: '0.7rem' }}>+ Create Template</button>
            <button className="btn btn-secondary" style={{ width: '100%', padding: '0.7rem' }} onClick={() => alert('File upload endpoint pending integration.')}>↑ Upload Asset</button>
         </div>

         <div style={{ padding: '1.5rem', flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
           
           {/* Folder / Category Facet */}
           <div>
             <h3 style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.8rem' }}>Asset Category</h3>
             <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
               {['all', 'Backgrounds', 'Brand', 'Hotels', 'Flights'].map(cat => (
                 <label key={cat} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', color: filters.category === cat ? 'var(--primary-color)' : 'var(--text-primary)', fontWeight: filters.category === cat ? 600 : 400, cursor: 'pointer' }}>
                   <input type="radio" checked={filters.category === cat} onChange={() => setFilters({...filters, category: cat})} style={{ accentColor: 'var(--primary-color)' }} />
                   {cat.charAt(0).toUpperCase() + cat.slice(1)}
                 </label>
               ))}
             </div>
           </div>

           {/* Status Facet */}
           <div>
             <h3 style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.8rem' }}>Status</h3>
             <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
               {['all', 'Approved', 'Draft'].map(st => (
                 <label key={st} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', color: filters.status === st ? 'var(--primary-color)' : 'var(--text-primary)', cursor: 'pointer' }}>
                   <input type="radio" checked={filters.status === st} onChange={() => setFilters({...filters, status: st})} style={{ accentColor: 'var(--primary-color)' }} />
                   {st.charAt(0).toUpperCase() + st.slice(1)}
                 </label>
               ))}
             </div>
           </div>

           {/* Orientation Facet */}
           <div>
             <h3 style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.8rem' }}>Orientation</h3>
             <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
               {['all', 'landscape', 'portrait', 'square'].map(ori => (
                 <label key={ori} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', color: filters.orientation === ori ? 'var(--primary-color)' : 'var(--text-primary)', cursor: 'pointer' }}>
                   <input type="radio" checked={filters.orientation === ori} onChange={() => setFilters({...filters, orientation: ori})} style={{ accentColor: 'var(--primary-color)' }} />
                   {ori.charAt(0).toUpperCase() + ori.slice(1)}
                 </label>
               ))}
             </div>
           </div>

         </div>
         
         <div style={{ padding: '1.5rem', borderTop: '1px solid var(--border-color)', background: '#f8f9fa' }}>
            <button style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 500, fontSize: '0.85rem' }} onClick={() => router.push('/')}>
               ← Back to Node Builder
            </button>
         </div>
      </aside>

      {/* Main Grid View Area */}
      <main style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', position: 'relative' }}>
         
         {/* Top Data Bar */}
         <header style={{ padding: '1.5rem 2rem', background: '#ffffff', borderBottom: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', zIndex: 5 }}>
            <div style={{ display: 'flex', background: '#f4f5f7', borderRadius: '6px', padding: '0.2rem', gap: '0.2rem', border: '1px solid var(--border-color)' }}>
              {['all', 'photo', 'logo', 'video', 'template'].map(tab => (
                <button key={tab} 
                        onClick={() => setActiveTab(tab)}
                        style={{ padding: '0.4rem 1.25rem', background: activeTab === tab ? '#ffffff' : 'transparent', border: 'none', borderRadius: '4px', color: activeTab === tab ? 'var(--primary-color)' : 'var(--text-secondary)', fontWeight: activeTab === tab ? 600 : 500, boxShadow: activeTab===tab ? '0 1px 3px rgba(0,0,0,0.1)' : 'none', cursor: 'pointer', transition: 'all 0.2s', textTransform: 'capitalize', fontSize: '0.85rem' }}>
                  {tab}
                </button>
              ))}
            </div>
            
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{assets.length} items</span>
              <div style={{ height: '24px', width: '1px', background: 'var(--border-color)' }} />
              <select className="input-field" value={sortBy} onChange={e => setSortBy(e.target.value)} style={{ width: '160px', padding: '0.5rem', fontSize: '0.85rem' }}>
                <option value="recent">Sort: Newest</option>
                <option value="usage">Sort: Popularity</option>
                <option value="name">Sort: Name</option>
              </select>
              <input className="input-field" placeholder="Search..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} style={{ width: '220px', padding: '0.5rem', fontSize: '0.85rem' }} />
            </div>
         </header>

         {/* Grid Scroll Area */}
         <div style={{ flex: 1, padding: '2rem', overflowY: 'auto', background: '#f4f5f7' }}>
           
           <div style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
             <button onClick={selectAll} style={{ background: 'transparent', border: '1px solid var(--border-color)', padding: '0.4rem 0.8rem', borderRadius: '4px', cursor: 'pointer', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                {selectedAssetIds.size === assets.length && assets.length > 0 ? 'Deselect All' : 'Select All'}
             </button>
           </div>
           
           <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '1.5rem' }}>
             {assets.map(asset => {
               const isSelected = selectedAssetIds.has(asset.id);
               return (
                 <div key={asset.id} 
                      onMouseEnter={() => setHoveredAssetId(asset.id)}
                      onMouseLeave={() => setHoveredAssetId(null)}
                      onClick={() => setPropertiesPaneAsset(asset)}
                      style={{ 
                        background: '#ffffff', borderRadius: '6px', overflow: 'hidden', cursor: 'pointer', transition: 'all 0.2s', 
                        border: isSelected ? '2px solid var(--primary-color)' : '1px solid var(--border-color)',
                        boxShadow: isSelected ? '0 4px 12px rgba(81,45,168,0.1)' : '0 2px 5px rgba(0,0,0,0.02)',
                        position: 'relative'
                      }}>
                   
                   {/* Card Action Header inside image */}
                   <div style={{ height: '150px', background: '#e9ecef', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', borderBottom: '1px solid var(--border-color)' }}>
                     {asset.type === 'video' ? (
                       <video src={asset.url} style={{ width: '100%', height: '100%', objectFit: 'cover' }} muted loop onMouseOver={e=>e.target.play()} onMouseOut={e=>e.target.pause()} />
                     ) : asset.url ? (
                       <img src={asset.url} alt={asset.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                     ) : (
                       <div style={{ fontSize: '3rem', opacity: 0.2 }}>{getPreviewIcon(asset.type)}</div>
                     )}
                     
                     {/* Overlay elements */}
                     <div style={{ position: 'absolute', top: '0.5rem', left: '0.5rem', zIndex: 2 }}>
                        <input type="checkbox" checked={isSelected} onChange={(e) => toggleSelection(e, asset.id)} onClick={e => e.stopPropagation()} style={{ width: '18px', height: '18px', cursor: 'pointer', accentColor: 'var(--primary-color)' }} />
                     </div>
                     <div style={{ position: 'absolute', top: '0.5rem', right: '0.5rem', zIndex: 2 }}>
                        {getStatusBadge(asset.status || 'Draft')}
                     </div>

                     {/* Hover Quick Actions Scrim */}
                     {hoveredAssetId === asset.id && !isSelected && (
                       <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.8rem', zIndex: 3 }}>
                          <button className="btn btn-primary" style={{ padding: '0.4rem 0.8rem', fontSize: '0.75rem' }} onClick={(e) => { e.stopPropagation(); setPropertiesPaneAsset(asset); }}>View</button>
                          {asset.type === 'template' && (
                             <button className="btn btn-secondary" style={{ padding: '0.4rem 0.8rem', fontSize: '0.75rem', background: '#fff' }} onClick={(e) => { e.stopPropagation(); router.push(`/dam/editor?id=${asset.id}`); }}>Edit</button>
                          )}
                       </div>
                     )}
                     
                     {/* Asset Type Icon Bottom Left */}
                     <div style={{ position: 'absolute', bottom: '0.5rem', left: '0.5rem', background: 'rgba(255,255,255,0.9)', padding: '0.2rem 0.4rem', borderRadius: '4px', fontSize: '0.65rem', textTransform: 'uppercase', color: 'var(--text-secondary)', fontWeight: 600, border: '1px solid var(--border-color)' }}>
                       {asset.type}
                     </div>
                   </div>

                   {/* Card Metadata */}
                   <div style={{ padding: '1rem' }}>
                     <h3 style={{ margin: '0 0 0.4rem 0', fontSize: '0.95rem', color: 'var(--text-primary)', lineHeight: 1.3, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{asset.name}</h3>
                     <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', display: 'flex', justifyContent: 'space-between', marginBottom: '0.8rem' }}>
                       <span>{asset.dimensions || 'N/A'} • {asset.fileSize || 'Unknown'}</span>
                       <span>v{asset.versions?.[asset.versions.length - 1]?.version || 1}</span>
                     </div>
                     
                     {/* Smart Tags Preview (Max 2) */}
                     {asset.smartTags && asset.smartTags.length > 0 && (
                       <div style={{ display: 'flex', gap: '0.3rem', flexWrap: 'wrap' }}>
                          {asset.smartTags.slice(0, 2).map((tag, i) => (
                             <span key={i} style={{ background: '#f4f5f7', color: 'var(--text-secondary)', fontSize: '0.65rem', padding: '0.15rem 0.4rem', borderRadius: '2px', border: '1px solid var(--border-color)' }}>#{tag}</span>
                          ))}
                          {asset.smartTags.length > 2 && <span style={{ fontSize: '0.65rem', color: 'var(--text-secondary)' }}>+{asset.smartTags.length - 2}</span>}
                       </div>
                     )}
                   </div>
                 </div>
               );
             })}
           </div>
           
           {assets.length === 0 && (
             <div style={{ textAlign: 'center', padding: '5rem', color: 'var(--text-secondary)' }}>
               <div style={{ fontSize: '3rem', marginBottom: '1rem', opacity: 0.2 }}>🔍</div>
               No assets found matching criteria.
             </div>
           )}
         </div>

         {/* Floating Bulk Action Bar */}
         {selectedAssetIds.size > 0 && (
           <div style={{ position: 'absolute', bottom: '2rem', left: '50%', transform: 'translateX(-50%)', background: '#333333', color: 'white', padding: '1rem 2rem', borderRadius: '50px', display: 'flex', alignItems: 'center', gap: '2rem', boxShadow: '0 10px 25px rgba(0,0,0,0.2)', zIndex: 10 }}>
              <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>{selectedAssetIds.size} Assets Selected</span>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <button style={{ background: 'white', color: '#333', border: 'none', padding: '0.5rem 1.2rem', borderRadius: '30px', fontWeight: 600, cursor: 'pointer', fontSize: '0.85rem' }}>Download Bulk</button>
                <button style={{ background: 'transparent', color: '#ff7675', border: '1px solid #ff7675', padding: '0.5rem 1.2rem', borderRadius: '30px', fontWeight: 600, cursor: 'pointer', fontSize: '0.85rem' }}>Delete</button>
              </div>
              <button style={{ background: 'none', border: 'none', color: '#aaa', cursor: 'pointer', fontSize: '1.5rem', padding: 0, marginLeft: '1rem' }} onClick={() => setSelectedAssetIds(new Set())}>×</button>
           </div>
         )}
      </main>

      {/* AEM-Style Right Sliding Properties Pane */}
      <div style={{ 
          position: 'fixed', top: 0, right: 0, bottom: 0, width: '420px', background: '#ffffff', 
          boxShadow: '-5px 0 25px rgba(0,0,0,0.1)', zIndex: 20, 
          transform: propertiesPaneAsset ? 'translateX(0)' : 'translateX(100%)', 
          transition: 'transform 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
          display: 'flex', flexDirection: 'column',
          borderLeft: '1px solid var(--border-color)'
      }}>
         {propertiesPaneAsset && (
           <>
             {/* Header */}
             <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#f8f9fa' }}>
                <h2 style={{ margin: 0, fontSize: '1.1rem', color: 'var(--text-primary)', fontWeight: 600 }}>Asset Properties</h2>
                <button style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', fontSize: '1.5rem', display: 'flex' }} onClick={() => setPropertiesPaneAsset(null)}>×</button>
             </div>

             {/* Preview Header Area */}
             <div style={{ padding: '1.5rem', background: '#ffffff', borderBottom: '1px solid var(--border-color)', display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <div style={{ width: '80px', height: '80px', background: '#e9ecef', borderRadius: '6px', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                   {propertiesPaneAsset.url ? (
                     <img src={propertiesPaneAsset.url} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                   ) : (
                     <div style={{ fontSize: '2rem', opacity: 0.3 }}>{getPreviewIcon(propertiesPaneAsset.type)}</div>
                   )}
                </div>
                <div style={{ flex: 1, overflow: 'hidden' }}>
                   <h3 style={{ margin: '0 0 0.3rem 0', fontSize: '1rem', color: 'var(--text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{propertiesPaneAsset.name}</h3>
                   <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{propertiesPaneAsset.fileSize || 'N/A'} • {propertiesPaneAsset.type.toUpperCase()}</div>
                   <div style={{ marginTop: '0.4rem' }}>{getStatusBadge(propertiesPaneAsset.status || 'Draft')}</div>
                </div>
             </div>

             {/* Tab Content Area */}
             <div style={{ flex: 1, overflowY: 'auto', padding: '1.5rem' }}>
                
                {/* Basic Section */}
                <h4 style={{ color: 'var(--text-primary)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '1rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>Basic Info</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', marginBottom: '2rem' }}>
                   <div style={{ display: 'grid', gridTemplateColumns: '120px 1fr', fontSize: '0.85rem' }}>
                     <span style={{ color: 'var(--text-secondary)' }}>Asset ID</span>
                     <span style={{ color: 'var(--text-primary)', wordBreak: 'break-all' }}>{propertiesPaneAsset.id}</span>
                   </div>
                   <div style={{ display: 'grid', gridTemplateColumns: '120px 1fr', fontSize: '0.85rem' }}>
                     <span style={{ color: 'var(--text-secondary)' }}>Author</span>
                     <span style={{ color: 'var(--text-primary)' }}>{propertiesPaneAsset.author || 'System'}</span>
                   </div>
                   <div style={{ display: 'grid', gridTemplateColumns: '120px 1fr', fontSize: '0.85rem' }}>
                     <span style={{ color: 'var(--text-secondary)' }}>Category</span>
                     <span style={{ color: 'var(--text-primary)' }}>{propertiesPaneAsset.category}</span>
                   </div>
                   <div style={{ display: 'grid', gridTemplateColumns: '120px 1fr', fontSize: '0.85rem' }}>
                     <span style={{ color: 'var(--text-secondary)' }}>Uploaded</span>
                     <span style={{ color: 'var(--text-primary)' }}>{new Date(propertiesPaneAsset.uploadedAt).toLocaleString()}</span>
                   </div>
                </div>

                {/* Advanced Metadata Section */}
                <h4 style={{ color: 'var(--text-primary)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '1rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>Metadata Details</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', marginBottom: '2rem' }}>
                   <div style={{ display: 'grid', gridTemplateColumns: '120px 1fr', fontSize: '0.85rem' }}>
                     <span style={{ color: 'var(--text-secondary)' }}>Dimensions</span>
                     <span style={{ color: 'var(--text-primary)' }}>{propertiesPaneAsset.dimensions || 'Unknown'}</span>
                   </div>
                   <div style={{ display: 'grid', gridTemplateColumns: '120px 1fr', fontSize: '0.85rem' }}>
                     <span style={{ color: 'var(--text-secondary)' }}>Orientation</span>
                     <span style={{ color: 'var(--text-primary)', textTransform: 'capitalize' }}>{propertiesPaneAsset.orientation || 'Unknown'}</span>
                   </div>
                </div>

                {/* Automation & Tags */}
                <h4 style={{ color: 'var(--text-primary)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '1rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>Smart Tags (AI)</h4>
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
                  {propertiesPaneAsset.smartTags?.map((tag, i) => (
                    <span key={i} style={{ background: '#e3f2fd', color: '#1565c0', fontSize: '0.75rem', padding: '0.3rem 0.6rem', borderRadius: '4px', border: '1px solid #90caf9', fontWeight: 500 }}>{tag}</span>
                  ))}
                  {(!propertiesPaneAsset.smartTags || propertiesPaneAsset.smartTags.length === 0) && (
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>No smart tags extracted.</span>
                  )}
                </div>

                {/* Usage Analytics */}
                <h4 style={{ color: 'var(--text-primary)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '1rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>Analytics & Usage</h4>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '2rem' }}>
                  <div style={{ background: '#f8f9fa', padding: '1rem', borderRadius: '6px', border: '1px solid var(--border-color)', textAlign: 'center' }}>
                    <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--primary-color)' }}>{propertiesPaneAsset.usageMetrics?.journeys || 0}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>Active Journeys</div>
                  </div>
                  <div style={{ background: '#f8f9fa', padding: '1rem', borderRadius: '6px', border: '1px solid var(--border-color)', textAlign: 'center' }}>
                    <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--primary-color)' }}>{propertiesPaneAsset.usageMetrics?.templates || 0}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>Templates Bound</div>
                  </div>
                </div>
             </div>

             {/* Footer Actions */}
             <div style={{ padding: '1.5rem', borderTop: '1px solid var(--border-color)', background: '#f8f9fa', display: 'flex', gap: '1rem' }}>
                {propertiesPaneAsset.type === 'template' && (
                  <button className="btn btn-primary" style={{ flex: 1 }} onClick={() => router.push(`/dam/editor?id=${propertiesPaneAsset.id}`)}>Edit Layout</button>
                )}
                {propertiesPaneAsset.type !== 'template' && (
                  <button className="btn btn-primary" style={{ flex: 1 }}>Download Original</button>
                )}
                <button className="btn btn-secondary">Share</button>
             </div>
           </>
         )}
      </div>

    </div>
  );
}
