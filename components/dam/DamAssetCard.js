'use client';
import React from 'react';
import { 
  ImageIcon, Box, Film, Check, Database, Settings, Eye, Crown, GitBranch
} from 'lucide-react';

const getStatusBadge = (status) => {
  const isApproved = status === 'Approved';
  return (
    <div style={{ 
      display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.65rem', fontWeight: 800, 
      color: isApproved ? 'var(--success-color)' : 'var(--warning-color)', 
      background: 'rgba(255,255,255,0.95)', padding: '0.25rem 0.6rem', borderRadius: '20px', 
      border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-sm)',
      backdropFilter: 'blur(4px)'
    }}>
        {isApproved ? <Check size={10} strokeWidth={3} /> : <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--warning-color)' }} />}
        {status.toUpperCase()}
    </div>
  );
};

const getPreviewIcon = (type) => {
  switch (type) {
    case 'template': return <Box size={32} strokeWidth={1.5} />;
    case 'video': return <Film size={32} strokeWidth={1.5} />;
    case 'photo': return <ImageIcon size={32} strokeWidth={1.5} />;
    case 'logo': return <Crown size={32} strokeWidth={1.5} />;
    default: return <Database size={32} strokeWidth={1.5} />;
  }
};

export default function DamAssetCard({ 
  asset, 
  isSelected, 
  hoveredAssetId, 
  setHoveredAssetId, 
  setPropertiesPaneAsset, 
  toggleSelection, 
  router 
}) {
  return (
    <div 
         onMouseEnter={() => setHoveredAssetId(asset.id)}
         onMouseLeave={() => setHoveredAssetId(null)}
         onClick={() => setPropertiesPaneAsset(asset)}
         style={{ 
           background: '#ffffff', 
           borderRadius: 'var(--radius-lg)', 
           overflow: 'hidden', 
           cursor: 'pointer', 
           transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)', 
           border: isSelected ? '2px solid var(--primary-color)' : '1px solid var(--border-color)',
           boxShadow: isSelected ? 'var(--shadow-premium)' : (hoveredAssetId === asset.id ? 'var(--shadow-lg)' : 'var(--shadow-md)'),
           transform: hoveredAssetId === asset.id ? 'translateY(-4px)' : 'none',
           position: 'relative'
         }}>
      
      <div style={{ height: '160px', background: 'var(--bg-color)', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden' }}>
        {asset.type === 'video' ? (
          <video src={asset.url} style={{ width: '100%', height: '100%', objectFit: 'cover' }} muted loop onMouseOver={e=>e.target.play()} onMouseOut={e=>e.target.pause()} />
        ) : asset.url ? (
          <img src={asset.url} alt={asset.name} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }} className={hoveredAssetId === asset.id ? 'scale-img' : ''} />
        ) : (
          <div style={{ color: 'var(--text-muted)', opacity: 0.3 }}>{getPreviewIcon(asset.type)}</div>
        )}
        
        <div style={{ position: 'absolute', top: '0.75rem', left: '0.75rem', zIndex: 2 }}>
           <input type="checkbox" checked={isSelected} onChange={(e) => toggleSelection(e, asset.id)} onClick={e => e.stopPropagation()} style={{ width: '18px', height: '18px', cursor: 'pointer', accentColor: 'var(--primary-color)' }} />
        </div>
        <div style={{ position: 'absolute', top: '0.75rem', right: '0.75rem', zIndex: 2 }}>
           {getStatusBadge(asset.status || 'Draft')}
        </div>

          <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(3.5px)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '0.6rem', zIndex: 3 }}>
             <div style={{ display: 'flex', gap: '0.6rem' }}>
                <button className="btn btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.75rem', gap: '0.4rem' }} onClick={(e) => { e.stopPropagation(); setPropertiesPaneAsset(asset); }}>
                  <Eye size={14} /> View
                </button>
                {asset.type === 'template' && (
                  <button className="btn btn-secondary" style={{ padding: '0.5rem 1rem', fontSize: '0.75rem', border: 'none', gap: '0.4rem', background: '#ffffff', color: 'var(--primary-color)' }} onClick={(e) => { e.stopPropagation(); router.push(`/dam/editor?id=${asset.id}`); }}>
                    <Settings size={14} /> Configure DCO
                  </button>
                )}
             </div>
             {asset.type !== 'template' && (
                <button className="btn btn-secondary" style={{ padding: '0.5rem 1.5rem', fontSize: '0.75rem', border: 'none', background: 'rgba(255,255,255,0.2)', color: 'white' }} onClick={(e) => { e.stopPropagation(); alert('Quick Export Coming Soon'); }}>
                   Quick Export
                </button>
             )}
          </div>
        
        <div style={{ position: 'absolute', bottom: '0.75rem', left: '0.75rem', background: 'rgba(255,255,255,0.9)', padding: '0.25rem 0.6rem', borderRadius: '20px', fontSize: '0.6rem', textTransform: 'uppercase', color: 'var(--text-muted)', fontWeight: 800, border: '1px solid var(--border-color)', letterSpacing: '0.05em' }}>
          {asset.type}
        </div>
        
        {asset.tier && asset.tier !== 'Flat' && (
           <div style={{ position: 'absolute', bottom: '0.75rem', right: '0.75rem', background: asset.tier === 'Master' ? 'var(--primary-color)' : 'rgba(255,255,255,0.9)', color: asset.tier === 'Master' ? 'white' : 'var(--text-muted)', padding: '0.25rem 0.6rem', borderRadius: '20px', fontSize: '0.65rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '0.4rem', boxShadow: 'var(--shadow-sm)' }}>
              {asset.tier === 'Master' ? <Crown size={12} fill="white" /> : <GitBranch size={12} />}
              {asset.tier.toUpperCase()}
           </div>
        )}
      </div>

      <div style={{ padding: '1.25rem' }}>
        <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '0.95rem', fontWeight: 800, color: 'var(--text-main)', lineHeight: 1.4, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{asset.name}</h3>
        <div style={{ fontSize: '0.8rem', color: 'var(--text-main)', display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', fontWeight: 600, opacity: 0.9 }}>
          <span>{asset.dimensions || '1200 x 600'} • {asset.fileSize || '3.2 MB'}</span>
          <span style={{ color: 'var(--primary-color)', fontWeight: 800 }}>v{asset.versions?.[asset.versions.length - 1]?.version || '1.0'}</span>
        </div>
        
        {asset.smartTags && asset.smartTags.length > 0 && (
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
             {asset.smartTags.slice(0, 2).map((tag, i) => (
                <span key={i} style={{ background: 'var(--bg-color)', color: 'var(--text-main)', fontSize: '0.7rem', padding: '0.3rem 0.8rem', borderRadius: '20px', fontWeight: 700, border: '1px solid var(--border-color)' }}>#{tag}</span>
             ))}
             {asset.smartTags.length > 2 && <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 800, paddingLeft: '0.2rem' }}>+{asset.smartTags.length - 2}</span>}
          </div>
        )}
      </div>
      <style>{`.scale-img { transform: scale(1.05); } @keyframes fadeIn { from { opacity:0; } to { opacity:1; } }`}</style>
    </div>
  );
}
