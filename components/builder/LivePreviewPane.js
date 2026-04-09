import React, { useState } from 'react';

export default function LivePreviewPane({ 
  selectedTemplate, 
  loadingPreview, 
  previewUrl, 
  renderPreview 
}) {
  const [renditionView, setRenditionView] = useState('all'); // 'all', '1:1', '9:16', '16:9'

  const RenderBox = ({ ratio, label, dimensions, width, height }) => (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem', margin: '1rem', width: width, height: '100%', justifyContent: 'center' }}>
       <div style={{ 
          width: '100%', 
          aspectRatio: ratio, 
          border: '1px solid #dcdde1', 
          borderRadius: '8px', 
          overflow: 'hidden', 
          position: 'relative',
          background: '#f1f2f6',
          boxShadow: '0 10px 20px rgba(0,0,0,0.08)'
       }}>
          <div style={{ 
             width: '100%', 
             height: '100%', 
             backgroundImage: `url(${previewUrl})`,
             backgroundSize: 'cover', // Simulating smart crop
             backgroundPosition: 'center',
             transition: 'all 0.3s ease'
          }} />
       </div>
       <div style={{ textAlign: 'center' }}>
         <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)' }}>{label}</div>
         <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>{dimensions}</div>
       </div>
    </div>
  );

  return (
    <div style={{ flex: 1, padding: '2rem', background: '#f5f7fa', display: 'flex', flexDirection: 'column' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', borderBottom: '1px solid #e0e6ed', paddingBottom: '1rem' }}>
        <div>
           <h2 style={{ fontSize: '1.2rem', color: '#2c3e50', margin: '0 0 0.3rem 0' }}>Omnichannel Renditions (DCO)</h2>
           <div style={{ fontSize: '0.8rem', color: '#7f8c8d' }}>AI Auto-resizing for multi-platform delivery</div>
        </div>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <div style={{ display: 'flex', background: '#ffffff', border: '1px solid #dfe6e9', borderRadius: '4px', overflow: 'hidden' }}>
             <button onClick={()=>setRenditionView('all')} style={{ padding: '0.5rem 1rem', border: 'none', background: renditionView==='all' ? '#eef2f5' : 'transparent', fontWeight: renditionView==='all'?600:400, cursor: 'pointer', fontSize: '0.8rem', color: '#34495e', borderRight: '1px solid #dfe6e9' }}>All Networks</button>
             <button onClick={()=>setRenditionView('1:1')} style={{ padding: '0.5rem 1rem', border: 'none', background: renditionView==='1:1' ? '#eef2f5' : 'transparent', fontWeight: renditionView==='1:1'?600:400, cursor: 'pointer', fontSize: '0.8rem', color: '#34495e', borderRight: '1px solid #dfe6e9' }}>1:1 (Insta)</button>
             <button onClick={()=>setRenditionView('9:16')} style={{ padding: '0.5rem 1rem', border: 'none', background: renditionView==='9:16' ? '#eef2f5' : 'transparent', fontWeight: renditionView==='9:16'?600:400, cursor: 'pointer', fontSize: '0.8rem', color: '#34495e', borderRight: '1px solid #dfe6e9' }}>9:16 (Story)</button>
             <button onClick={()=>setRenditionView('16:9')} style={{ padding: '0.5rem 1rem', border: 'none', background: renditionView==='16:9' ? '#eef2f5' : 'transparent', fontWeight: renditionView==='16:9'?600:400, cursor: 'pointer', fontSize: '0.8rem', color: '#34495e' }}>16:9 (Web)</button>
          </div>
          <button className="btn btn-primary" style={{ padding: '0.5rem 1.25rem', fontSize: '0.85rem', background: '#3498db' }} onClick={renderPreview} disabled={!selectedTemplate || loadingPreview}>
            {loadingPreview ? 'Evaluating Renditions...' : '🔄 Generate All Crops'}
          </button>
        </div>
      </div>

      <div style={{ flex: 1, border: '1px solid var(--border-color)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'auto', background: '#ffffff', minHeight: '400px' }}>
        {!selectedTemplate && (
          <div style={{ color: 'var(--text-secondary)', zIndex: 1, textAlign: 'center' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem', opacity: 0.3 }}>📏</div>
            <div>Select a base master template to begin yielding variants</div>
          </div>
        )}
        {selectedTemplate && !previewUrl && !loadingPreview && (
          <div style={{ color: '#8e44ad', zIndex: 1, textAlign: 'center', padding: '2rem', border: '1px dashed #9b59b6', borderRadius: '4px', background: 'rgba(155, 89, 182, 0.05)' }}>
            <div>Master Template loaded.<br/>Map variables, then click <strong>Generate All Crops</strong> to process Auto-resizing.</div>
          </div>
        )}
        {loadingPreview && (
          <div style={{ color: 'var(--text-primary)', zIndex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
             <div style={{ width: '40px', height: '40px', border: '4px solid #f1f2f6', borderTopColor: '#3498db', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
             <div style={{ fontSize: '0.9rem', color: '#7f8c8d', fontWeight: 600 }}>CALCULATING SMART CROPS...</div>
          </div>
        )}
        {previewUrl && !loadingPreview && (
          <div style={{ display: 'flex', flexWrap: 'nowrap', gap: '2rem', padding: '2rem', alignItems: 'center', height: '100%', justifyContent: 'center' }}>
             {(renditionView === 'all' || renditionView === '1:1') && (
                <RenderBox ratio="1/1" label="Instagram Square" dimensions="1080 x 1080" width={renditionView==='all' ? '240px' : '400px'} />
             )}
             {(renditionView === 'all' || renditionView === '9:16') && (
                <RenderBox ratio="9/16" label="WhatsApp / TikTok Story" dimensions="1080 x 1920" width={renditionView==='all' ? '180px' : '300px'} />
             )}
             {(renditionView === 'all' || renditionView === '16:9') && (
                <RenderBox ratio="16/9" label="Email Hero Banner" dimensions="1920 x 1080" width={renditionView==='all' ? '320px' : '500px'} />
             )}
          </div>
        )}
      </div>
    </div>
  );
}
