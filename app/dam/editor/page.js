'use client';
import { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

function EditorContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const editId = searchParams.get('id');

  const [template, setTemplate] = useState({
    name: 'New Template',
    description: '',
    background_image_url: '',
    layers: []
  });

  const [saving, setSaving] = useState(false);
  const [activeLayerIndex, setActiveLayerIndex] = useState(null);

  useEffect(() => {
    if (editId) {
      fetch(`/api/templates/${editId}`)
        .then(r => r.json())
        .then(data => {
          if (data && !data.error) setTemplate(data);
        });
    }
  }, [editId]);

  const addLayer = (type) => {
    const newLayer = {
      type,
      id: Date.now().toString(),
      content: type === 'text' ? 'New Text {{var}}' : type === 'image' ? 'https://example.com/icon.png' : '',
      position: { x: 50, y: 50 },
      style: { 
        fontSize: '24px', 
        color: type === 'shape' ? '#512da8' : '#333333',
        width: type === 'shape' ? '100' : '100',
        height: type === 'shape' ? '100' : '100'
      }
    };
    setTemplate({ ...template, layers: [...template.layers, newLayer] });
    setActiveLayerIndex(template.layers.length);
  };

  const updateLayer = (index, updates) => {
    const newLayers = [...template.layers];
    newLayers[index] = { ...newLayers[index], ...updates };
    setTemplate({ ...template, layers: newLayers });
  };

  const removeLayer = (index) => {
    const newLayers = template.layers.filter((_, i) => i !== index);
    setTemplate({ ...template, layers: newLayers });
    setActiveLayerIndex(null);
  };

  const extractVariables = () => {
    const variables = new Set();
    template.layers.forEach(l => {
      if (l.type === 'text' && l.content) {
        const matches = l.content.match(/{{([^}]+)}}/g);
        if (matches) matches.forEach(m => variables.add(m.replace(/[{}]/g, '')));
      }
    });
    return Array.from(variables);
  };

  const saveTemplate = async () => {
    setSaving(true);
    const finalTemplate = {
      ...template,
      variables: extractVariables()
    };
    try {
      await fetch('/api/templates', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(finalTemplate)
      });
      router.push('/dam');
    } catch (e) {
      console.error(e);
    }
    setSaving(false);
  };

  return (
    <div style={{ display: 'flex', height: '100vh', background: 'var(--bg-color)', overflow: 'hidden' }}>
      
      {/* Sidebar Tools */}
      <aside style={{ width: '280px', background: 'var(--surface-color)', borderRight: '1px solid var(--border-color)', display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--border-color)' }}>
          <button style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 500, padding: 0 }} onClick={() => router.push('/dam')}>
             ← Back to DAM
          </button>
        </div>
        
        <div style={{ padding: '1.5rem', flex: 1, overflowY: 'auto' }}>
          <h3 style={{ fontSize: '0.85rem', color: 'var(--primary-color)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '1.5rem' }}>Asset Details</h3>
          
          <div className="input-group">
            <label className="input-label">Template Name</label>
            <input className="input-field" value={template.name} onChange={e => setTemplate({...template, name: e.target.value})} />
          </div>

          <div className="input-group">
            <label className="input-label">Background Default URL</label>
            <input className="input-field" value={template.background_image_url} onChange={e => setTemplate({...template, background_image_url: e.target.value})} placeholder="https://..." />
          </div>

          <h3 style={{ fontSize: '0.85rem', color: 'var(--primary-color)', textTransform: 'uppercase', letterSpacing: '0.05em', margin: '2rem 0 1rem 0' }}>Add Layers</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <button className="btn btn-secondary" onClick={() => addLayer('text')}>+ Text Variable</button>
            <button className="btn btn-secondary" onClick={() => addLayer('image')}>+ Image Element</button>
            <button className="btn btn-secondary" onClick={() => addLayer('shape')}>+ Geometric Shape</button>
          </div>

          <h3 style={{ fontSize: '0.85rem', color: 'var(--primary-color)', textTransform: 'uppercase', letterSpacing: '0.05em', margin: '2rem 0 1rem 0' }}>Variable Summary</h3>
          <div style={{ background: '#f4f5f7', padding: '1rem', borderRadius: '4px', fontSize: '0.85rem', border: '1px solid var(--border-color)' }}>
            {extractVariables().length === 0 ? (
              <span style={{ color: 'var(--text-secondary)' }}>Use {'{{varName}}'} in text layers to create variables.</span>
            ) : (
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                {extractVariables().map(v => (
                  <span key={v} style={{ background: '#fff', color: 'var(--primary-color)', padding: '0.2rem 0.6rem', borderRadius: '4px', border: '1px solid var(--border-color)', fontWeight: 600 }}>{v}</span>
                ))}
              </div>
            )}
          </div>
        </div>

        <div style={{ padding: '1.5rem', borderTop: '1px solid var(--border-color)', background: '#f8f9fa' }}>
          <button className="btn btn-primary" style={{ width: '100%' }} onClick={saveTemplate} disabled={saving}>
            {saving ? 'Saving...' : 'Save & Publish Template'}
          </button>
        </div>
      </aside>

      {/* Editor Canvas */}
      <main style={{ flex: 1, display: 'flex', flexDirection: 'column', background: '#e9ecef', overflow: 'hidden', position: 'relative' }}>
        
        {/* Canvas Area */}
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem', overflow: 'auto' }}>
           <div style={{ 
              width: '800px', 
              height: '400px', 
              background: '#ffffff', 
              backgroundImage: template.background_image_url ? `url(${template.background_image_url})` : 'none',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              position: 'relative',
              boxShadow: '0 15px 35px rgba(0,0,0,0.1)',
              border: '1px solid var(--border-color)',
              overflow: 'hidden'
           }}>
              {/* Default Placeholder Canvas */}
              {!template.background_image_url && (
                <div style={{ position: 'absolute', inset: 0, opacity: 0.05, backgroundImage: 'linear-gradient(45deg, #000 25%, transparent 25%, transparent 75%, #000 75%, #000), linear-gradient(45deg, #000 25%, transparent 25%, transparent 75%, #000 75%, #000)', backgroundSize: '20px 20px', backgroundPosition: '0 0, 10px 10px' }} />
              )}
              
              {/* Render Layers */}
              {template.layers.map((layer, index) => {
                 const isSelected = activeLayerIndex === index;
                 
                 let contentStyle = {
                   position: 'absolute',
                   left: `${layer.position.x}px`,
                   top: `${layer.position.y}px`,
                   cursor: 'move',
                   border: isSelected ? '2px dashed var(--primary-color)' : '2px dashed transparent',
                   padding: '4px',
                   fontFamily: 'system-ui, sans-serif'
                 };

                 if (layer.type === 'text') {
                   Object.assign(contentStyle, {
                      fontSize: layer.style?.fontSize || '24px',
                      color: layer.style?.color || '#333333',
                      fontWeight: layer.style?.fontWeight || 'normal',
                      whiteSpace: 'nowrap'
                   });
                   return (
                     <div key={index} style={contentStyle} onClick={() => setActiveLayerIndex(index)}>
                        {layer.content.replace(/{{([^}]+)}}/g, '[$1]')}
                     </div>
                   );
                 } 
                 else if (layer.type === 'image') {
                   Object.assign(contentStyle, {
                      width: `${layer.style?.width}px`,
                      height: `${layer.style?.height}px`,
                      backgroundImage: `url(${layer.content})`,
                      backgroundSize: 'cover'
                   });
                   return <div key={index} style={contentStyle} onClick={() => setActiveLayerIndex(index)} />;
                 }
                 else if (layer.type === 'shape') {
                   Object.assign(contentStyle, {
                      width: `${layer.style?.width}px`,
                      height: `${layer.style?.height}px`,
                      backgroundColor: layer.style?.color,
                      borderRadius: layer.style?.borderRadius || '0'
                   });
                   return <div key={index} style={contentStyle} onClick={() => setActiveLayerIndex(index)} />;
                 }
              })}
           </div>
        </div>
        
        <div style={{ position: 'absolute', bottom: '20px', right: '20px', background: 'rgba(255,255,255,0.9)', padding: '0.8rem 1.5rem', borderRadius: '4px', fontSize: '0.85rem', color: 'var(--text-secondary)', border: '1px solid var(--border-color)', boxShadow: '0 4px 10px rgba(0,0,0,0.05)' }}>
           Canvas Size: 800 x 400
        </div>
      </main>

      {/* Layer Config Panel */}
      {activeLayerIndex !== null && template.layers[activeLayerIndex] && (
        <aside style={{ width: '300px', background: 'var(--surface-color)', borderLeft: '1px solid var(--border-color)', display: 'flex', flexDirection: 'column' }}>
           <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
             <h3 style={{ margin: 0, fontSize: '1rem', color: 'var(--primary-color)' }}>Edit {template.layers[activeLayerIndex].type} Layer</h3>
             <button style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', fontSize: '1.2rem' }} onClick={() => setActiveLayerIndex(null)}>×</button>
           </div>
           
           <div style={{ padding: '1.5rem', flex: 1, overflowY: 'auto' }}>
             
             {/* Text Content */}
             {template.layers[activeLayerIndex].type === 'text' && (
               <div className="input-group">
                 <label className="input-label">Content (use {'{{var}}'} for variables)</label>
                 <textarea className="input-field" rows="3" value={template.layers[activeLayerIndex].content} onChange={e => updateLayer(activeLayerIndex, { content: e.target.value })} />
               </div>
             )}

             {template.layers[activeLayerIndex].type === 'image' && (
               <div className="input-group">
                 <label className="input-label">Image URL</label>
                 <input className="input-field" value={template.layers[activeLayerIndex].content} onChange={e => updateLayer(activeLayerIndex, { content: e.target.value })} />
               </div>
             )}
             
             <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="input-group">
                  <label className="input-label">X Position</label>
                  <input className="input-field" type="number" value={template.layers[activeLayerIndex].position.x} onChange={e => updateLayer(activeLayerIndex, { position: { ...template.layers[activeLayerIndex].position, x: Number(e.target.value) } })} />
                </div>
                <div className="input-group">
                  <label className="input-label">Y Position</label>
                  <input className="input-field" type="number" value={template.layers[activeLayerIndex].position.y} onChange={e => updateLayer(activeLayerIndex, { position: { ...template.layers[activeLayerIndex].position, y: Number(e.target.value) } })} />
                </div>
             </div>

             {/* Styling Options based on Type */}
             {template.layers[activeLayerIndex].type === 'text' && (
               <>
                 <div className="input-group">
                   <label className="input-label">Font Size</label>
                   <input className="input-field" value={template.layers[activeLayerIndex].style.fontSize || ''} onChange={e => updateLayer(activeLayerIndex, { style: { ...template.layers[activeLayerIndex].style, fontSize: e.target.value } })} />
                 </div>
                 <div className="input-group">
                   <label className="input-label">Color</label>
                   <input className="input-field" type="color" value={template.layers[activeLayerIndex].style.color || '#333333'} onChange={e => updateLayer(activeLayerIndex, { style: { ...template.layers[activeLayerIndex].style, color: e.target.value } })} style={{ height: '40px', padding: '0.2rem' }} />
                 </div>
                 <div className="input-group">
                   <label className="input-label">Font Weight</label>
                   <select className="input-field" value={template.layers[activeLayerIndex].style.fontWeight || 'normal'} onChange={e => updateLayer(activeLayerIndex, { style: { ...template.layers[activeLayerIndex].style, fontWeight: e.target.value } })}>
                      <option value="normal">Normal</option>
                      <option value="bold">Bold</option>
                   </select>
                 </div>
               </>
             )}

             {(template.layers[activeLayerIndex].type === 'image' || template.layers[activeLayerIndex].type === 'shape') && (
               <>
                 <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                   <div className="input-group">
                     <label className="input-label">Width</label>
                     <input className="input-field" type="number" value={template.layers[activeLayerIndex].style.width || ''} onChange={e => updateLayer(activeLayerIndex, { style: { ...template.layers[activeLayerIndex].style, width: e.target.value } })} />
                   </div>
                   <div className="input-group">
                     <label className="input-label">Height</label>
                     <input className="input-field" type="number" value={template.layers[activeLayerIndex].style.height || ''} onChange={e => updateLayer(activeLayerIndex, { style: { ...template.layers[activeLayerIndex].style, height: e.target.value } })} />
                   </div>
                 </div>
               </>
             )}

             {template.layers[activeLayerIndex].type === 'shape' && (
               <>
                <div className="input-group">
                   <label className="input-label">Fill Color (Hex/Rgba)</label>
                   <input className="input-field" value={template.layers[activeLayerIndex].style.color || ''} onChange={e => updateLayer(activeLayerIndex, { style: { ...template.layers[activeLayerIndex].style, color: e.target.value } })} />
                 </div>
                 <div className="input-group">
                   <label className="input-label">Border Radius</label>
                   <input className="input-field" value={template.layers[activeLayerIndex].style.borderRadius || ''} onChange={e => updateLayer(activeLayerIndex, { style: { ...template.layers[activeLayerIndex].style, borderRadius: e.target.value } })} />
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
      )}
    </div>
  );
}

export default function DamEditor() {
  return (
    <Suspense fallback={<div>Loading editor...</div>}>
      <EditorContent />
    </Suspense>
  );
}
