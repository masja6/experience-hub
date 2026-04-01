'use client';
import { useState, useEffect } from 'react';

export default function CreativeBuilderDrawer({ isOpen, onClose, onSave, initialData }) {
  const [templates, setTemplates] = useState([]);
  const [recommendedDocs, setRecommendedDocs] = useState([]);
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  
  const [mapping, setMapping] = useState({});
  const [previewUrl, setPreviewUrl] = useState('');
  const [loadingPreview, setLoadingPreview] = useState(false);
  const [validationWarnings, setValidationWarnings] = useState([]);
  
  const [bgType, setBgType] = useState('template'); 
  const [damBackgrounds, setDamBackgrounds] = useState([]);
  const [selectedDamBg, setSelectedDamBg] = useState('');
  
  const [aiPrompt, setAiPrompt] = useState('');
  const [aiGenerating, setAiGenerating] = useState(false);
  const [aiBgUrl, setAiBgUrl] = useState('');

  const requiresApproval = bgType === 'ai' && aiBgUrl;

  useEffect(() => {
    if (isOpen) {
      if (templates.length === 0) {
        fetch('/api/templates')
          .then(res => res.json())
          .then(data => {
            setTemplates(data || []);
            if (initialData?.templateId) {
              const t = data.find(x => x.id === initialData.templateId);
              setSelectedTemplate(t);
              setMapping(initialData.mapping || {});
              setPreviewUrl(initialData.previewUrl || '');
            }
          });
      }

      const journeyContext = { lob: 'flights', channel: 'whatsapp' };
      fetch('/api/templates/recommendations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ context: journeyContext })
      })
      .then(r => r.json())
      .then(data => setRecommendedDocs(data.recommendations || []))
      .catch(console.error);

      fetch('/api/assets?type=photo')
        .then(r => r.json())
        .then(data => {
          setDamBackgrounds(data || []);
          if (data && data.length > 0 && !selectedDamBg) setSelectedDamBg(data[0].url);
        });
    }
  }, [isOpen]);

  const handleTemplateChange = (e) => {
    const t = templates.find(x => x.id === e.target.value);
    setSelectedTemplate(t);
    const initialMap = {};
    if (t?.variables) {
       t.variables.forEach(v => {
         initialMap[v] = '';
         if (v === 'name') initialMap[v] = '$.personalDetails.firstName';
         if (v === 'discount') initialMap[v] = '2000';
       });
    }
    setMapping(initialMap);
    setPreviewUrl('');
    setBgType('template');
    setValidationWarnings([]);
  };

  const handleAiGenerate = async () => {
    if (!aiPrompt) return;
    setAiGenerating(true);
    setValidationWarnings([]);
    try {
      const res = await fetch('/api/ai/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: aiPrompt })
      });
      const data = await res.json();
      setAiBgUrl(data.url);
    } catch(e) { console.error(e); }
    setAiGenerating(false);
  };

  const renderPreview = async () => {
    if (!selectedTemplate) return;
    setLoadingPreview(true);
    try {
      const mockVariables = {};
      Object.keys(mapping).forEach(k => {
         mockVariables[k] = mapping[k].startsWith('$.') ? '[User Data]' : mapping[k];
      });

      if (bgType === 'dam' && selectedDamBg) mockVariables.backgroundUrl = selectedDamBg;
      if (bgType === 'ai' && aiBgUrl) mockVariables.backgroundUrl = aiBgUrl;

      const [resRender, resValidate] = await Promise.all([
        fetch('/api/render', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ template_id: selectedTemplate.id, variables: mockVariables })
        }),
        fetch('/api/ai/validate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ 
             prompt: bgType === 'ai' ? aiPrompt : null,
             template: { id: selectedTemplate.id },
             mapping: mapping 
          })
        })
      ]);

      const renderData = await resRender.json();
      setPreviewUrl(renderData.image_url);

      const validateData = await resValidate.json();
      setValidationWarnings(validateData.warnings || []);
    } catch (e) {
      console.error(e);
    }
    setLoadingPreview(false);
  };

  const applyAiSuggestion = (suggestion) => {
    const cleanSuggestion = suggestion.replace("Append '", "").replace("'", "");
    setAiPrompt(prev => prev.trim() + ' ' + cleanSuggestion);
  };

  if (!isOpen) return null;

  return (
    <>
      <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.4)', zIndex: 100 }} onClick={onClose} />
      
      <div style={{ position: 'fixed', top: 0, right: 0, bottom: 0, width: '1000px', background: 'var(--bg-color)', zIndex: 101, display: 'flex', flexDirection: 'column', boxShadow: '-10px 0 40px rgba(0,0,0,0.1)', animation: 'slideIn 0.3s cubic-bezier(0.16, 1, 0.3, 1)' }}>
        <style>{`@keyframes slideIn { from { transform: translateX(100%); } to { transform: translateX(0); } }`}</style>
        
        <div style={{ padding: '1.5rem 2.5rem', borderBottom: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#ffffff' }}>
          <div>
             <h2 style={{ fontSize: '1.3rem', margin: '0 0 0.5rem 0', color: 'var(--primary-color)' }}>Dynamic Attribute Configuration</h2>
             <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Configure variables or auto-recommend a dynamic creative.</p>
          </div>
          <button style={{ background: 'transparent', border: '1px solid var(--border-color)', color: 'var(--text-secondary)', cursor: 'pointer', fontSize: '1.5rem', width: '40px', height: '40px', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center' }} onClick={onClose}>×</button>
        </div>

        {requiresApproval && (
          <div style={{ background: '#fbe9e7', color: '#d32f2f', padding: '0.75rem 2.5rem', fontSize: '0.85rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.5rem', borderBottom: '1px solid #ffccbc' }}>
            <span>⚠️</span> <span>Action Required: This creative contains an LLM-generated background. It will be routed to the Creative Team for approval.</span>
          </div>
        )}

        {validationWarnings.length > 0 && (
          <div style={{ background: '#fff8e1', borderBottom: '1px solid #ffe0b2', padding: '1rem 2.5rem', display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
            {validationWarnings.map((w, i) => (
              <div key={i} style={{ display: 'flex', gap: '0.8rem', alignItems: 'flex-start' }}>
                <span style={{ fontSize: '1.2rem' }}>{w.type === 'contrast' ? '🌗' : '📏'}</span>
                <div>
                   <div style={{ fontSize: '0.85rem', color: '#d84315', fontWeight: 600, marginBottom: '0.2rem' }}>{w.message}</div>
                   <div style={{ fontSize: '0.8rem', color: '#bf360c' }}>💡 Suggestion: {w.suggestion}</div>
                </div>
                {w.type === 'contrast' && bgType === 'ai' && (
                  <button onClick={() => applyAiSuggestion(w.suggestion)} className="btn btn-secondary" style={{ marginLeft: 'auto', padding: '0.4rem 0.8rem', fontSize: '0.75rem' }}>
                     + Auto-Fix Prompt
                  </button>
                )}
              </div>
            ))}
          </div>
        )}

        <div style={{ display: 'flex', flex: 1, overflow: 'hidden', background: '#ffffff' }}>
          <div style={{ width: '450px', borderRight: '1px solid var(--border-color)', padding: '2rem', overflowY: 'auto' }}>
            
            {recommendedDocs && recommendedDocs.length > 0 && (
              <div className="input-group" style={{ marginBottom: '2.5rem' }}>
                 <label className="input-label" style={{ color: 'var(--primary-color)', display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.8rem' }}>
                   ✨ AI Recommended for "Flights / WhatsApp"
                 </label>
                 <div style={{ display: 'flex', gap: '1rem', overflowX: 'auto', paddingBottom: '0.8rem', marginTop: '0.5rem' }}>
                   {recommendedDocs.slice(0, 3).map(t => (
                     <div key={t.id} 
                          onClick={() => handleTemplateChange({target: {value: t.id}})}
                          style={{ minWidth: '170px', background: '#f4f5f7', border: `1px solid ${selectedTemplate?.id === t.id ? 'var(--primary-color)' : 'var(--border-color)'}`, borderRadius: '4px', padding: '1rem', cursor: 'pointer' }}>
                       <div style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '0.4rem' }}>{t.name}</div>
                       <div style={{ fontSize: '0.75rem', color: 'var(--success-color)', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                          ✓ {t.matchScore}% Match Score
                       </div>
                     </div>
                   ))}
                 </div>
              </div>
            )}

            <div className="input-group">
               <label className="input-label">Select Standard Template</label>
               <select className="input-field" value={selectedTemplate?.id || ''} onChange={handleTemplateChange}>
                 <option value="" disabled>-- Choose a Template --</option>
                 {templates.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
               </select>
            </div>

            {selectedTemplate && (
              <div style={{ marginTop: '2.5rem' }}>
                <h4 style={{ fontSize: '0.9rem', color: 'var(--text-primary)', marginBottom: '1rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
                   🌄 Background Image
                </h4>
                <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem', background: '#f4f5f7', padding: '0.3rem', borderRadius: '4px' }}>
                  <button onClick={() => setBgType('template')} style={{ flex: 1, padding: '0.5rem', border: 'none', borderRadius: '4px', cursor: 'pointer', background: bgType === 'template' ? 'var(--surface-color)' : 'transparent', color: bgType==='template' ? 'var(--primary-color)' : 'var(--text-secondary)', fontWeight: bgType==='template' ? 600 : 400, boxShadow: bgType==='template' ? '0 1px 3px rgba(0,0,0,0.1)' : 'none', fontSize: '0.85rem' }}>Default</button>
                  <button onClick={() => setBgType('dam')} style={{ flex: 1, padding: '0.5rem', border: 'none', borderRadius: '4px', cursor: 'pointer', background: bgType === 'dam' ? 'var(--surface-color)' : 'transparent', color: bgType==='dam' ? 'var(--primary-color)' : 'var(--text-secondary)', fontWeight: bgType==='dam' ? 600 : 400, boxShadow: bgType==='dam' ? '0 1px 3px rgba(0,0,0,0.1)' : 'none', fontSize: '0.85rem' }}>From DAM</button>
                  <button onClick={() => setBgType('ai')} style={{ flex: 1, padding: '0.5rem', border: 'none', borderRadius: '4px', cursor: 'pointer', background: bgType === 'ai' ? 'var(--surface-color)' : 'transparent', color: bgType==='ai' ? 'var(--primary-color)' : 'var(--text-secondary)', fontWeight: bgType==='ai' ? 600 : 400, boxShadow: bgType==='ai' ? '0 1px 3px rgba(0,0,0,0.1)' : 'none', fontSize: '0.85rem' }}>Gen AI ✨</button>
                </div>

                {bgType === 'dam' && (
                  <div className="input-group" style={{ marginBottom: '2rem' }}>
                    <label className="input-label">Select Photo from DAM</label>
                    <select className="input-field" value={selectedDamBg} onChange={e => setSelectedDamBg(e.target.value)}>
                      {damBackgrounds.map(b => <option key={b.id} value={b.url}>{b.name}</option>)}
                    </select>
                  </div>
                )}

                {bgType === 'ai' && (
                  <div style={{ background: '#f8f9fa', padding: '1.5rem', borderRadius: '4px', border: '1px solid var(--border-color)', marginBottom: '2rem' }}>
                    <label className="input-label" style={{ color: 'var(--primary-color)' }}>Prompt Text-to-Image Model</label>
                    <textarea className="input-field" style={{ minHeight: '60px', marginBottom: '1rem' }} placeholder="e.g. A beautiful serene beach with soft sunlight..." value={aiPrompt} onChange={e => setAiPrompt(e.target.value)} />
                    <button className="btn btn-secondary" style={{ width: '100%', display: 'flex', justifyContent: 'center', gap: '0.5rem' }} onClick={handleAiGenerate} disabled={aiGenerating || !aiPrompt}>
                      {aiGenerating ? 'Generating...' : <><span>✨</span> Generate Background</>}
                    </button>
                    {aiBgUrl && !aiGenerating && (
                       <div style={{ marginTop: '1rem', borderRadius: '4px', overflow: 'hidden', border: '1px solid var(--border-color)', height: '100px', backgroundImage: `url(${aiBgUrl})`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
                    )}
                  </div>
                )}

                {/* Text Mapping */}
                <h4 style={{ fontSize: '0.9rem', color: 'var(--text-primary)', marginBottom: '1rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
                   🔗 Variable Mapping
                </h4>
                {selectedTemplate.variables?.length === 0 && (
                   <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>No text variables detected.</p>
                )}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  {selectedTemplate.variables?.map(v => (
                     <div key={v} className="input-group" style={{ margin: 0, background: '#f4f5f7', padding: '1rem', borderRadius: '4px', border: '1px solid var(--border-color)' }}>
                       <label className="input-label" style={{ color: 'var(--text-primary)', textTransform: 'none', fontSize: '0.9rem', marginBottom: '0.8rem' }}><strong>Attribute:</strong> {v.toUpperCase()}</label>
                       <div style={{ display: 'flex', gap: '0.8rem' }}>
                         <select className="input-field" style={{ flex: 1, padding: '0.6rem', background: '#fff' }} defaultValue="space">
                           <option value="static">Static Text</option>
                           <option value="space">User Data</option>
                         </select>
                         <input className="input-field" style={{ flex: 2, padding: '0.6rem', background: '#fff', border: validationWarnings.some(w => w.type==='brand' && w.message.includes(`{{${v}}}`)) ? '1px solid var(--danger-color)' : '1px solid var(--border-color)' }} value={mapping[v] || ''} onChange={e => setMapping({...mapping, [v]: e.target.value})} placeholder="Value" />
                       </div>
                     </div>
                  ))}
                </div>
              </div>
            )}
            
          </div>

          <div style={{ flex: 1, padding: '2rem', background: '#f4f5f7', display: 'flex', flexDirection: 'column' }}>
             <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
               <span style={{ fontSize: '0.9rem', color: 'var(--text-primary)', fontWeight: 600 }}>Live Preview</span>
               <div style={{ display: 'flex', gap: '1rem' }}>
                 <select className="input-field" style={{ padding: '0.5rem', fontSize: '0.85rem', width: 'auto', background: '#fff' }}>
                    <option>Sample: Default User</option>
                    <option>Sample: High Value User</option>
                 </select>
                 <button className="btn btn-secondary" style={{ padding: '0.5rem 1.25rem', fontSize: '0.85rem' }} onClick={renderPreview} disabled={!selectedTemplate || loadingPreview}>
                   {loadingPreview ? 'Evaluating...' : '🔄 Validate & Refresh'}
                 </button>
               </div>
             </div>

             <div style={{ flex: 1, border: '1px solid var(--border-color)', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden', background: '#ffffff' }}>
               {!selectedTemplate && (
                 <div style={{ color: 'var(--text-secondary)', zIndex: 1, textAlign: 'center' }}>
                   <div style={{ fontSize: '3rem', marginBottom: '1rem', opacity: 0.3 }}>🖼️</div>
                   <div>Select a template to generate preview</div>
                 </div>
               )}
               {selectedTemplate && !previewUrl && !loadingPreview && (
                 <div style={{ color: 'var(--primary-color)', zIndex: 1, textAlign: 'center', padding: '2rem', border: '1px dashed var(--primary-color)', borderRadius: '4px', background: 'rgba(81,45,168,0.05)' }}>
                   <div>Template selected. Setup variables & background,<br/>then click <strong>Validate & Refresh</strong></div>
                 </div>
               )}
               {loadingPreview && (
                 <div style={{ color: 'var(--text-primary)', zIndex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ width: '40px', height: '40px', border: '3px solid var(--border-color)', borderTopColor: 'var(--primary-color)', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
                    <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>COMPILING & VALIDATING...</div>
                 </div>
               )}
               {previewUrl && !loadingPreview && (
                 <div style={{ 
                   width: '90%', height: '90%', 
                   backgroundImage: `url(${previewUrl})`,
                   backgroundSize: 'contain',
                   backgroundPosition: 'center',
                   backgroundRepeat: 'no-repeat',
                   zIndex: 1,
                   filter: 'drop-shadow(0 10px 20px rgba(0,0,0,0.1))'
                 }} />
               )}
             </div>
          </div>
        </div>

        <div style={{ padding: '1.5rem 2.5rem', borderTop: '1px solid var(--border-color)', display: 'flex', justifyContent: 'flex-end', alignItems: 'center', background: '#ffffff', gap: '1rem' }}>
           <button className="btn btn-secondary" onClick={onClose} style={{ padding: '0.75rem 1.5rem' }}>Cancel</button>
           <button className="btn btn-primary" onClick={() => onSave({ templateId: selectedTemplate?.id, templateName: selectedTemplate?.name, mapping, previewUrl })} disabled={!selectedTemplate || !previewUrl || validationWarnings.some(w=>w.type==='brand')} style={{ padding: '0.75rem 2rem', background: requiresApproval ? 'var(--danger-color)' : 'var(--primary-color)', opacity: validationWarnings.some(w=>w.type==='brand') ? 0.5 : 1 }}>
             {requiresApproval ? 'Submit for Creative Approval' : 'Save'}
           </button>
        </div>
      </div>
    </>
  );
}
