'use client';
import { useState } from 'react';

export default function BrandGuardrailsManager() {
  const [config, setConfig] = useState({
    minContrastRatio: 4.5,
    primaryColorHex: '#3498db',
    secondaryColorHex: '#e74c3c',
    restrictedWords: 'cheap, discount, blowout, crazy, freebie',
    allowedFonts: 'Inter, Roboto, Georgia',
    requireLogoClearSpace: true
  });
  
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    // In reality, this would hit PUT /api/creative-hub/guardrails
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div style={{ padding: '2.5rem', maxWidth: '800px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem' }}>
        <div>
          <h1 style={{ fontSize: '1.75rem', color: '#2c3e50', margin: '0 0 0.5rem 0' }}>Brand Guardrails Config</h1>
          <p style={{ color: '#7f8c8d', margin: 0 }}>These dynamic rules govern the AI Validation Engine across all marketer workspaces.</p>
        </div>
        <button 
           onClick={handleSave}
           style={{ background: saved ? '#27ae60' : '#2980b9', color: 'white', border: 'none', padding: '0.8rem 1.5rem', borderRadius: '4px', fontWeight: 600, cursor: 'pointer', transition: 'all 0.2s', width: '150px' }}>
           {saved ? '✓ Verified' : 'Save Policies'}
        </button>
      </div>

      <div style={{ background: '#ffffff', borderRadius: '8px', border: '1px solid #e0e6ed', overflow: 'hidden', boxShadow: '0 4px 6px rgba(0,0,0,0.02)' }}>
         <div style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid #e0e6ed', background: '#fafbfc' }}>
           <h3 style={{ margin: 0, fontSize: '1.05rem', color: '#2c3e50', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><span>🛡️</span> Typographic & Visual Contrast</h3>
         </div>
         <div style={{ padding: '1.5rem', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: '#34495e', marginBottom: '0.4rem' }}>Minimum Contrast Ratio (WCAG)</label>
              <input type="number" step="0.1" value={config.minContrastRatio} onChange={e=>setConfig({...config, minContrastRatio: e.target.value})} style={{ width: '100%', padding: '0.6rem', border: '1px solid #dfe6e9', borderRadius: '4px', fontSize: '0.85rem' }} />
              <div style={{ fontSize: '0.75rem', color: '#95a5a6', marginTop: '0.4rem' }}>Standard AA compliant is 4.5:1. Impacts text layers overlaying AI backgrounds.</div>
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: '#34495e', marginBottom: '0.4rem' }}>Allowed Font Families (Comma Separated)</label>
              <input value={config.allowedFonts} onChange={e=>setConfig({...config, allowedFonts: e.target.value})} style={{ width: '100%', padding: '0.6rem', border: '1px solid #dfe6e9', borderRadius: '4px', fontSize: '0.85rem' }} />
            </div>
         </div>
      </div>

      <div style={{ background: '#ffffff', borderRadius: '8px', border: '1px solid #e0e6ed', overflow: 'hidden', boxShadow: '0 4px 6px rgba(0,0,0,0.02)', marginTop: '2rem' }}>
         <div style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid #e0e6ed', background: '#fafbfc' }}>
           <h3 style={{ margin: 0, fontSize: '1.05rem', color: '#2c3e50', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><span>🎨</span> Master Color Palette</h3>
         </div>
         <div style={{ padding: '1.5rem', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: '#34495e', marginBottom: '0.4rem' }}>Primary Brand Action Color</label>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <input type="color" value={config.primaryColorHex} onChange={e=>setConfig({...config, primaryColorHex: e.target.value})} style={{ height: '38px', width: '40px', padding: '0', border: 'none', background: 'transparent' }} />
                <input value={config.primaryColorHex} onChange={e=>setConfig({...config, primaryColorHex: e.target.value})} style={{ flex: 1, padding: '0.6rem', border: '1px solid #dfe6e9', borderRadius: '4px', fontSize: '0.85rem', textTransform: 'uppercase' }} />
              </div>
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: '#34495e', marginBottom: '0.4rem' }}>Secondary Accent Color</label>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <input type="color" value={config.secondaryColorHex} onChange={e=>setConfig({...config, secondaryColorHex: e.target.value})} style={{ height: '38px', width: '40px', padding: '0', border: 'none', background: 'transparent' }} />
                <input value={config.secondaryColorHex} onChange={e=>setConfig({...config, secondaryColorHex: e.target.value})} style={{ flex: 1, padding: '0.6rem', border: '1px solid #dfe6e9', borderRadius: '4px', fontSize: '0.85rem', textTransform: 'uppercase' }} />
              </div>
            </div>
         </div>
         <div style={{ padding: '1.5rem', borderTop: '1px solid #e0e6ed' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', fontSize: '0.85rem', fontWeight: 600, color: '#34495e', cursor: 'pointer' }}>
              <input type="checkbox" checked={config.requireLogoClearSpace} onChange={e=>setConfig({...config, requireLogoClearSpace: e.target.checked})} style={{ width: '18px', height: '18px', accentColor: '#2980b9' }} />
              Enforce 10% Clear Space Around Logos in Templates
            </label>
         </div>
      </div>

      <div style={{ background: '#ffffff', borderRadius: '8px', border: '1px solid #e0e6ed', overflow: 'hidden', boxShadow: '0 4px 6px rgba(0,0,0,0.02)', marginTop: '2rem' }}>
         <div style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid #e0e6ed', background: '#fafbfc', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
           <h3 style={{ margin: 0, fontSize: '1.05rem', color: '#2c3e50', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><span>🚫</span> Restricted Linguistic Triggers</h3>
           <span style={{ fontSize: '0.75rem', background: '#f39c12', color: 'white', padding: '0.2rem 0.6rem', borderRadius: '12px', fontWeight: 600 }}>Generates High Severity Warning</span>
         </div>
         <div style={{ padding: '1.5rem' }}>
            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: '#7f8c8d', marginBottom: '0.8rem' }}>Words that will flag a validation warning if generated in AI prompts or text layers:</label>
            <textarea 
              value={config.restrictedWords} 
              onChange={e=>setConfig({...config, restrictedWords: e.target.value})} 
              style={{ width: '100%', minHeight: '80px', padding: '1rem', border: '1px solid #dfe6e9', borderRadius: '4px', fontSize: '0.9rem', resize: 'vertical' }}
              placeholder="Enter comma separated words..."
            />
         </div>
      </div>
    </div>
  );
}
