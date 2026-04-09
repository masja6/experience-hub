'use client';
import { useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import useTemplateEditor from '@/hooks/useTemplateEditor';
import EditorCanvasArea from '@/components/editor/EditorCanvasArea';
import EditorLayerConfig from '@/components/editor/EditorLayerConfig';

function EditorContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const editId = searchParams.get('id');

  const { state, dispatch } = useTemplateEditor(editId);
  const { template, activeLayerIndex } = state;
  const [saving, setSaving] = useState(false);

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
            <input className="input-field" value={template.name} onChange={e => dispatch({type: 'UPDATE_TEMPLATE_META', payload: {name: e.target.value}})} />
          </div>

          <div className="input-group">
            <label className="input-label">Background Default URL</label>
            <input className="input-field" value={template.background_image_url} onChange={e => dispatch({type: 'UPDATE_TEMPLATE_META', payload: {background_image_url: e.target.value}})} placeholder="https://..." />
          </div>

          <h3 style={{ fontSize: '0.85rem', color: 'var(--primary-color)', textTransform: 'uppercase', letterSpacing: '0.05em', margin: '2rem 0 1rem 0' }}>Add Layers</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <button className="btn btn-secondary" onClick={() => dispatch({type: 'ADD_LAYER', payload: {layerType:'text'}})}>+ Text Variable</button>
            <button className="btn btn-secondary" onClick={() => dispatch({type: 'ADD_LAYER', payload: {layerType:'image'}})}>+ Image Element</button>
            <button className="btn btn-secondary" onClick={() => dispatch({type: 'ADD_LAYER', payload: {layerType:'shape'}})}>+ Geometric Shape</button>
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

      <main style={{ flex: 1, display: 'flex', flexDirection: 'column', background: '#e9ecef', overflow: 'hidden', position: 'relative' }}>
        <EditorCanvasArea 
          template={template} 
          activeLayerIndex={activeLayerIndex} 
          setActiveLayerIndex={(idx) => dispatch({type: 'SET_ACTIVE_LAYER', payload: idx})} 
        />
        <div style={{ position: 'absolute', bottom: '20px', right: '20px', background: 'rgba(255,255,255,0.9)', padding: '0.8rem 1.5rem', borderRadius: '4px', fontSize: '0.85rem', color: 'var(--text-secondary)', border: '1px solid var(--border-color)', boxShadow: '0 4px 10px rgba(0,0,0,0.05)' }}>
           Canvas Size: 800 x 400
        </div>
      </main>

      <EditorLayerConfig 
        template={template}
        activeLayerIndex={activeLayerIndex}
        setActiveLayerIndex={(idx) => dispatch({type: 'SET_ACTIVE_LAYER', payload: idx})}
        updateLayer={(index, updates) => dispatch({type: 'UPDATE_LAYER', payload: {index, updates}})}
        removeLayer={(index) => dispatch({type: 'REMOVE_LAYER', payload: {index}})}
      />
    </div>
  );
}

import SkeletonLoader from '@/components/ui/SkeletonLoader';

export default function DamEditor() {
  return (
    <Suspense fallback={<div style={{height: '100vh', padding: '2rem'}}><SkeletonLoader height="40px" /><div style={{height:'20px'}}/><SkeletonLoader height="300px"/></div>}>
      <EditorContent />
    </Suspense>
  );
}
