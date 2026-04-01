'use client';
import { useState } from 'react';
import CreativeBuilderDrawer from './CreativeBuilderDrawer';
import Link from 'next/link';

export default function IrisNode() {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [creativeData, setCreativeData] = useState(null);

  return (
    <div style={{ width: '850px', background: '#ffffff', borderRadius: '12px', boxShadow: '0 20px 60px rgba(0,0,0,0.4)', overflow: 'hidden', color: '#333' }}>
      {/* Header mock */}
      <div style={{ padding: '1.25rem 2rem', borderBottom: '1px solid #eee', display: 'flex', alignItems: 'center', gap: '1rem', background: '#ffffff' }}>
        <div style={{ background: '#6c5ce7', width: '32px', height: '32px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 'bold' }}>I</div>
        <h2 style={{ fontSize: '1.1rem', margin: 0, color: '#222' }}>Dynamic Attribute Configuration</h2>
        <div style={{ marginLeft: 'auto', display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <Link href="/dam" style={{ fontSize: '0.85rem', color: '#6c5ce7', textDecoration: 'none', fontWeight: 500 }}>Go to DAM Manager</Link>
          <button style={{ border: 'none', background: 'none', fontSize: '1.5rem', cursor: 'pointer', color: '#888' }}>×</button>
        </div>
      </div>

      <div style={{ padding: '2rem', background: '#ffffff' }}>
        <div style={{ marginBottom: '2.5rem' }}>
           <h4 style={{ fontSize: '0.85rem', color: '#666', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Dynamic Attributes</h4>
           <div style={{ display: 'grid', gap: '1.25rem', background: '#f8f9fa', padding: '1.5rem', borderRadius: '8px', border: '1px solid #eaeaea' }}>
             <div style={{ display: 'grid', gridTemplateColumns: '120px 1fr 30px', alignItems: 'center' }}>
               <span style={{ color: '#e84393', fontWeight: 600, fontSize: '0.9rem' }}>link:</span>
               <span style={{ fontSize: '0.9rem', color: '#444' }}>https://app.mmyt.co/Xm2V/19ll4x0o</span>
               <button style={{ background: 'none', border: 'none', cursor: 'pointer', opacity: 0.5 }}>✎</button>
             </div>
             <div style={{ display: 'grid', gridTemplateColumns: '120px 1fr 30px', alignItems: 'center' }}>
               <span style={{ color: '#e84393', fontWeight: 600, fontSize: '0.9rem' }}>name:</span>
               <span style={{ fontSize: '0.9rem', color: '#444' }}>$.personalDetails.firstName</span>
               <button style={{ background: 'none', border: 'none', cursor: 'pointer', opacity: 0.5 }}>✎</button>
             </div>
             <div style={{ display: 'grid', gridTemplateColumns: '120px 1fr 30px', alignItems: 'center' }}>
               <span style={{ color: '#e84393', fontWeight: 600, fontSize: '0.9rem' }}>usp:</span>
               <span style={{ fontSize: '0.9rem', color: '#444' }}>Lowest Exchange Rate Guarantee.</span>
               <button style={{ background: 'none', border: 'none', cursor: 'pointer', opacity: 0.5 }}>✎</button>
             </div>
           </div>
        </div>

        <div style={{ borderTop: '2px solid #f1f2f6', paddingTop: '2.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h4 style={{ fontSize: '0.85rem', color: '#666', margin: 0, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Creative Configuration</h4>
            {creativeData ? (
               <button onClick={() => setIsDrawerOpen(true)} style={{ background: '#f1f2f6', color: '#333', border: '1px solid #ccc', padding: '0.6rem 1.25rem', borderRadius: '6px', cursor: 'pointer', fontSize: '0.85rem', fontWeight: 500, transition: 'all 0.2s' }}>
                 Edit Creative Setup
               </button>
            ) : (
               <button onClick={() => setIsDrawerOpen(true)} style={{ background: 'var(--accent-color)', color: 'white', border: 'none', padding: '0.6rem 1.25rem', borderRadius: '6px', cursor: 'pointer', fontSize: '0.85rem', fontWeight: 600, boxShadow: '0 4px 12px rgba(108, 92, 231, 0.3)', transition: 'transform 0.2s', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                 <span>+</span> Add Creative
               </button>
            )}
          </div>
          
          {creativeData && (
             <div style={{ background: '#f8f9fa', padding: '1.25rem', borderRadius: '12px', border: '1px solid #eaeaea', display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
               <div style={{ width: '120px', height: '60px', background: '#e1e2e6', borderRadius: '6px', overflow: 'hidden', backgroundImage: `url(${creativeData.previewUrl})`, backgroundSize: 'contain', backgroundRepeat: 'no-repeat', backgroundPosition: 'center', border: '1px solid #ddd' }}></div>
               <div>
                  <div style={{ fontWeight: 600, fontSize: '1.05rem', color: '#222', marginBottom: '0.2rem' }}>{creativeData.templateName}</div>
                  <div style={{ fontSize: '0.85rem', color: '#666' }}>{Object.keys(creativeData.mapping || {}).length} variables mapped successfully</div>
               </div>
               <div style={{ marginLeft: 'auto', display: 'flex', gap: '0.5rem' }}>
                 <button onClick={() => setCreativeData(null)} style={{ background: 'rgba(255, 71, 87, 0.1)', border: 'none', color: '#ff4757', padding: '0.5rem 1rem', borderRadius: '6px', cursor: 'pointer', fontSize: '0.85rem', fontWeight: 600 }}>Remove</button>
               </div>
             </div>
          )}
        </div>
      </div>

      <div style={{ background: '#f8f9fa', padding: '1.25rem 2rem', display: 'flex', justifyContent: 'flex-end', gap: '1rem', borderTop: '1px solid #eee' }}>
        <button style={{ background: 'white', border: '1px solid #ccc', padding: '0.6rem 1.5rem', borderRadius: '8px', cursor: 'pointer', fontWeight: 500, color: '#444' }}>Cancel</button>
        <button style={{ background: '#30336b', border: 'none', color: 'white', padding: '0.6rem 2rem', borderRadius: '8px', cursor: 'pointer', fontWeight: 600, boxShadow: '0 4px 12px rgba(48, 51, 107, 0.2)' }}>Submit Flow</button>
      </div>

      <CreativeBuilderDrawer 
        isOpen={isDrawerOpen} 
        onClose={() => setIsDrawerOpen(false)} 
        onSave={(data) => {
          setCreativeData(data);
          setIsDrawerOpen(false);
        }}
        initialData={creativeData}
      />
    </div>
  );
}
