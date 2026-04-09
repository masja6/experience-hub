import React from 'react';

export default function EditorLayerConfig({ 
  template, 
  activeLayerIndex, 
  setActiveLayerIndex, 
  updateLayer, 
  removeLayer 
}) {
  if (activeLayerIndex === null || !template.layers[activeLayerIndex]) return null;
  const layer = template.layers[activeLayerIndex];

  return (
    <aside style={{ width: '300px', background: 'var(--surface-color)', borderLeft: '1px solid var(--border-color)', display: 'flex', flexDirection: 'column' }}>
       <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
         <h3 style={{ margin: 0, fontSize: '1rem', color: 'var(--primary-color)' }}>Edit {layer.type} Layer</h3>
         <button style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', fontSize: '1.2rem' }} onClick={() => setActiveLayerIndex(null)}>×</button>
       </div>
       
       <div style={{ padding: '1.5rem', flex: 1, overflowY: 'auto' }}>
         
         {layer.type === 'text' && (
           <div className="input-group">
             <label className="input-label">Content (use {'{{var}}'} for variables)</label>
             <textarea className="input-field" rows="3" value={layer.content} onChange={e => updateLayer(activeLayerIndex, { content: e.target.value })} />
           </div>
         )}

         {layer.type === 'image' && (
           <div className="input-group">
             <label className="input-label">Image URL</label>
             <input className="input-field" value={layer.content} onChange={e => updateLayer(activeLayerIndex, { content: e.target.value })} />
           </div>
         )}
         
         <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="input-group">
              <label className="input-label">X Position</label>
              <input className="input-field" type="number" value={layer.position.x} onChange={e => updateLayer(activeLayerIndex, { position: { ...layer.position, x: Number(e.target.value) } })} />
            </div>
            <div className="input-group">
              <label className="input-label">Y Position</label>
              <input className="input-field" type="number" value={layer.position.y} onChange={e => updateLayer(activeLayerIndex, { position: { ...layer.position, y: Number(e.target.value) } })} />
            </div>
         </div>

         {layer.type === 'text' && (
           <>
             <div className="input-group">
               <label className="input-label">Font Size</label>
               <input className="input-field" value={layer.style?.fontSize || ''} onChange={e => updateLayer(activeLayerIndex, { style: { ...layer.style, fontSize: e.target.value } })} />
             </div>
             <div className="input-group">
               <label className="input-label">Color</label>
               <input className="input-field" type="color" value={layer.style?.color || '#333333'} onChange={e => updateLayer(activeLayerIndex, { style: { ...layer.style, color: e.target.value } })} style={{ height: '40px', padding: '0.2rem' }} />
             </div>
             <div className="input-group">
               <label className="input-label">Font Weight</label>
               <select className="input-field" value={layer.style?.fontWeight || 'normal'} onChange={e => updateLayer(activeLayerIndex, { style: { ...layer.style, fontWeight: e.target.value } })}>
                  <option value="normal">Normal</option>
                  <option value="bold">Bold</option>
               </select>
             </div>
           </>
         )}

         {(layer.type === 'image' || layer.type === 'shape') && (
           <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
             <div className="input-group">
               <label className="input-label">Width</label>
               <input className="input-field" type="number" value={layer.style?.width || ''} onChange={e => updateLayer(activeLayerIndex, { style: { ...layer.style, width: e.target.value } })} />
             </div>
             <div className="input-group">
               <label className="input-label">Height</label>
               <input className="input-field" type="number" value={layer.style?.height || ''} onChange={e => updateLayer(activeLayerIndex, { style: { ...layer.style, height: e.target.value } })} />
             </div>
           </div>
         )}

         {layer.type === 'shape' && (
           <>
            <div className="input-group">
               <label className="input-label">Fill Color (Hex/Rgba)</label>
               <input className="input-field" value={layer.style?.color || ''} onChange={e => updateLayer(activeLayerIndex, { style: { ...layer.style, color: e.target.value } })} />
             </div>
             <div className="input-group">
               <label className="input-label">Border Radius</label>
               <input className="input-field" value={layer.style?.borderRadius || ''} onChange={e => updateLayer(activeLayerIndex, { style: { ...layer.style, borderRadius: e.target.value } })} />
             </div>
           </>
         )}
         
         <div style={{ marginTop: '2rem' }}>
           <button className="btn btn-secondary" style={{ width: '100%', borderColor: 'var(--danger-color)', color: 'var(--danger-color)' }} onClick={() => removeLayer(activeLayerIndex)}>
              🗑️ Delete Layer
           </button>
         </div>
       </div>
    </aside>
  );
}
