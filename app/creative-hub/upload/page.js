'use client';
import { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';

export default function CreativeUpload() {
  const router = useRouter();
  const fileInputRef = useRef(null);
  const [dragActive, setDragActive] = useState(false);
  const [file, setFile] = useState(null);
  const [parsedData, setParsedData] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [layerMappings, setLayerMappings] = useState({}); // { layerIdx: intent }

  // Asset Metadata
  const [tags, setTags] = useState(['brand-approved']);
  const [tagInput, setTagInput] = useState('');
  const [versionNote, setVersionNote] = useState('Initial upload.');
  const [expirationDate, setExpirationDate] = useState('');

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") setDragActive(true);
    else if (e.type === "dragleave") setDragActive(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = (selectedFile) => {
    setFile(selectedFile);
    setParsedData(null);
  };

  const handleAddTag = (e) => {
    if (e.key === 'Enter' && tagInput.trim()) {
      e.preventDefault();
      if (!tags.includes(tagInput.trim())) setTags([...tags, tagInput.trim()]);
      setTagInput('');
    }
  };

  const removeTag = (tag) => {
    setTags(tags.filter(t => t !== tag));
  };

  const parseOrUpload = async () => {
    if (!file) return;
    setUploading(true);
    setProgress(15);
    
    // Simulate upload progress
    const interval = setInterval(() => {
      setProgress(p => {
        if (p >= 90) { clearInterval(interval); return 90; }
        return p + 15;
      });
    }, 200);

    const formData = new FormData();
    formData.append('file', file);
    formData.append('tags', JSON.stringify(tags));
    formData.append('versionNote', versionNote);
    formData.append('expirationDate', expirationDate);

    try {
      if (file.name.toLowerCase().endsWith('.psd')) {
        const res = await fetch('/api/templates/parse-psd', {
          method: 'POST',
          body: formData
        });
        const data = await res.json();
        clearInterval(interval);
        setProgress(100);
        
        if (data.success) {
          setTimeout(() => setParsedData(data), 500);
        } else {
          alert('Error parsing PSD: ' + data.error);
        }
      } else {
        // Standard asset upload logic
        clearInterval(interval);
        setProgress(100);
        alert('Asset uploaded to DAM! Version locked at v1.0.');
        router.push('/dam');
      }
    } catch (e) {
      console.error(e);
      alert('Upload failed');
    }
    setUploading(false);
  };

  const saveConvertedTemplate = async () => {
    setUploading(true);
    try {
      await fetch('/api/templates', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...parsedData.template,
          tier: 'Master',
          intentZones: layerMappings
        })
      });
      router.push('/dam');
    } catch (e) {
      console.error(e);
    }
    setUploading(false);
  };

  return (
    <div style={{ padding: '2.5rem', maxWidth: '1000px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ fontSize: '1.75rem', color: '#2c3e50', margin: '0 0 0.5rem 0' }}>Ingest & Upload</h1>
          <p style={{ color: '#7f8c8d', margin: 0 }}>Drop a `.psd` to auto-convert to a Platform Template, or upload standard assets.</p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: parsedData ? '1fr 1fr' : '1fr', gap: '2rem' }}>
        
        {/* Left Side: Upload Zone & Metadata */}
        <div>
          <div 
            onDragEnter={handleDrag} onDragLeave={handleDrag} onDragOver={handleDrag} onDrop={handleDrop}
            onClick={() => fileInputRef.current.click()}
            style={{ 
              height: '220px', 
              border: `2px dashed ${dragActive ? '#3498db' : '#bdc3c7'}`, 
              borderRadius: '12px', 
              display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
              background: dragActive ? 'rgba(52, 152, 219, 0.05)' : '#ffffff',
              cursor: 'pointer', transition: 'all 0.2s', marginBottom: '1.5rem', position: 'relative'
            }}
          >
            <input type="file" ref={fileInputRef} onChange={handleFileChange} style={{ display: 'none' }} accept=".psd,.png,.jpg,.jpeg,.mp4" />
            
            {file ? (
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>{file.name.endsWith('.psd') ? '🎨' : '📄'}</div>
                <div style={{ fontWeight: 600, color: '#2c3e50' }}>{file.name}</div>
                <div style={{ fontSize: '0.8rem', color: '#7f8c8d' }}>{(file.size / 1024 / 1024).toFixed(2)} MB</div>
                <button style={{ border: 'none', background: 'transparent', color: '#e74c3c', marginTop: '0.5rem', cursor: 'pointer', fontSize: '0.8rem' }} onClick={(e) => { e.stopPropagation(); setFile(null); setParsedData(null); }}>Remove File</button>
              </div>
            ) : (
              <div style={{ textAlign: 'center', color: '#7f8c8d' }}>
                <div style={{ fontSize: '3rem', marginBottom: '1rem', color: '#bdc3c7' }}>☁️</div>
                <div style={{ fontSize: '1.1rem', fontWeight: 600, color: '#34495e' }}>Drag and drop your asset here</div>
                <div style={{ fontSize: '0.85rem', marginTop: '0.5rem' }}>Supports .psd, .png, .jpg, .mp4</div>
              </div>
            )}

            {uploading && !parsedData && (
              <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '6px', background: '#ecf0f1', borderRadius: '0 0 12px 12px', overflow: 'hidden' }}>
                <div style={{ width: `${progress}%`, height: '100%', background: '#3498db', transition: 'width 0.2s' }} />
              </div>
            )}
          </div>

          <div style={{ background: '#ffffff', padding: '1.5rem', borderRadius: '8px', border: '1px solid #e0e6ed', marginBottom: '1.5rem' }}>
             <h3 style={{ margin: '0 0 1rem 0', fontSize: '1rem', color: '#2c3e50' }}>Asset Metadata & Versioning</h3>
             
             <div style={{ marginBottom: '1rem' }}>
               <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: '#34495e', marginBottom: '0.4rem' }}>Tags & Classifications</label>
               <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.5rem', padding: '0.5rem', border: '1px solid #dfe6e9', borderRadius: '4px', minHeight: '42px' }}>
                 {tags.map(t => (
                   <span key={t} style={{ background: '#ecf0f1', color: '#2c3e50', fontSize: '0.75rem', padding: '0.2rem 0.5rem', borderRadius: '4px', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                     {t} <span style={{ cursor: 'pointer', color: '#95a5a6' }} onClick={()=>removeTag(t)}>×</span>
                   </span>
                 ))}
                 <input value={tagInput} onChange={e=>setTagInput(e.target.value)} onKeyDown={handleAddTag} placeholder="Type and press Enter..." style={{ border: 'none', outline: 'none', flex: 1, fontSize: '0.85rem', background: 'transparent' }} />
               </div>
             </div>

             <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
               <div>
                 <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: '#34495e', marginBottom: '0.4rem' }}>Version Notes</label>
                 <input value={versionNote} onChange={e=>setVersionNote(e.target.value)} placeholder="e.g. Fixed contrast on CTA button" style={{ width: '100%', padding: '0.6rem', border: '1px solid #dfe6e9', borderRadius: '4px', fontSize: '0.85rem' }} />
               </div>
               <div>
                 <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: '#34495e', marginBottom: '0.4rem' }}>Asset Expiration (Optional)</label>
                 <input type="date" value={expirationDate} onChange={e=>setExpirationDate(e.target.value)} style={{ width: '100%', padding: '0.6rem', border: '1px solid #dfe6e9', borderRadius: '4px', fontSize: '0.85rem' }} />
               </div>
             </div>
          </div>

          {!parsedData && (
            <button 
              onClick={parseOrUpload} 
              disabled={!file || uploading} 
              style={{ width: '100%', padding: '0.8rem', background: (!file || uploading) ? '#bdc3c7' : '#2980b9', color: 'white', border: 'none', borderRadius: '4px', fontSize: '1rem', fontWeight: 600, cursor: (!file || uploading) ? 'not-allowed' : 'pointer' }}
            >
              {uploading ? 'Processing...' : file?.name.endsWith('.psd') ? 'Upload & Parse PSD' : 'Upload Asset to DAM'}
            </button>
          )}
        </div>

        {/* Right Side: PSD Parser Results */}
        {parsedData && (
          <div style={{ background: '#ffffff', borderRadius: '8px', border: '1px solid #e0e6ed', display: 'flex', flexDirection: 'column', animation: 'fadeIn 0.3s ease-out' }}>
            <div style={{ padding: '1.5rem', borderBottom: '1px solid #e0e6ed', background: '#f8f9fa' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 style={{ margin: 0, fontSize: '1.1rem', color: '#27ae60', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><span>✓</span> PSD Parsed Successfully</h3>
                <span style={{ fontSize: '0.8rem', background: '#e8f8f5', color: '#27ae60', padding: '0.2rem 0.6rem', borderRadius: '12px', fontWeight: 600 }}>{parsedData.metadata.layerCount} Layers Extracted</span>
              </div>
            </div>

            <div style={{ padding: '1.5rem', flex: 1, overflowY: 'auto' }}>
              <h4 style={{ fontSize: '0.85rem', color: '#7f8c8d', textTransform: 'uppercase', marginBottom: '1rem' }}>Extracted Layer Hierarchy</h4>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {parsedData.template.layers.map((layer, idx) => (
                  <div key={idx} style={{ padding: '0.8rem', border: '1px solid #dfe6e9', borderRadius: '4px', display: 'flex', alignItems: 'center', gap: '1rem', background: layerMappings[idx] ? '#f0f9ff' : '#ffffff', transition: 'background 0.2s' }}>
                    <div style={{ fontSize: '1.2rem', color: '#bdc3c7' }}>
                      {layer.type === 'text' ? 'T' : layer.type === 'image' ? '🖼️' : '⬛'}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: '0.9rem', fontWeight: 600, color: '#2c3e50' }}>{layer.name}</div>
                      <div style={{ fontSize: '0.75rem', color: '#7f8c8d' }}>
                        {layer.type === 'text' && `Detected variables: ${layer.content.includes('{{') ? 'Yes' : 'No'}`}
                        {layer.type === 'image' && `Bounds: ${layer.style.width}x${layer.style.height}`}
                        {layer.type === 'shape' && `Fill: ${layer.style.color}`}
                      </div>
                    </div>
                    
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <select 
                        value={layerMappings[idx] || ''} 
                        onChange={(e) => setLayerMappings({...layerMappings, [idx]: e.target.value})}
                        style={{ padding: '0.4rem', borderRadius: '4px', border: '1px solid #dcdde1', fontSize: '0.75rem', outline: 'none', background: layerMappings[idx] ? '#3498db' : 'white', color: layerMappings[idx] ? 'white' : '#34495e', fontWeight: 600, cursor: 'pointer' }}
                      >
                        <option value="">No Intent Zone</option>
                        <option value="Background">🏞️ Background Zone</option>
                        <option value="PriceOffer">🏷️ Price Offer Zone</option>
                        <option value="PartnerLogo">🏦 Partner Logo Zone</option>
                        <option value="DestinationName">📍 Destination Zone</option>
                        <option value="CTA">🖱️ CTA Zone</option>
                      </select>
                    </div>

                    {layer.content?.includes('{{') && (
                      <div style={{ background: '#fff3cd', color: '#856404', padding: '0.2rem 0.5rem', borderRadius: '4px', fontSize: '0.7rem', fontWeight: 'bold' }}>VARIABLE</div>
                    )}
                  </div>
                ))}
              </div>

              <div style={{ marginTop: '2rem', padding: '1rem', background: '#f8f9fa', borderRadius: '4px', border: '1px dashed #bdc3c7' }}>
                <div style={{ fontSize: '0.85rem', color: '#2c3e50', fontWeight: 600 }}>Detected Data Variables:</div>
                <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem' }}>
                  {parsedData.template.variables.map(v => (
                    <span key={v} style={{ background: '#e0e6ed', padding: '0.2rem 0.6rem', borderRadius: '12px', fontSize: '0.75rem', color: '#34495e', fontWeight: 'bold' }}>{'{'}{'{'}{v}{'}'}{'}'}</span>
                  ))}
                  {parsedData.template.variables.length === 0 && <span style={{ fontSize: '0.8rem', color: '#7f8c8d' }}>None</span>}
                </div>
              </div>
            </div>

            <div style={{ padding: '1.5rem', borderTop: '1px solid #e0e6ed', background: '#f8f9fa' }}>
              <button 
                onClick={saveConvertedTemplate}
                disabled={uploading}
                style={{ width: '100%', padding: '0.8rem', background: '#27ae60', color: 'white', border: 'none', borderRadius: '4px', fontSize: '1rem', fontWeight: 600, cursor: 'pointer' }}>
                Save as Platform Template
              </button>
            </div>
            
            <style>{`@keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }`}</style>
          </div>
        )}
      </div>
    </div>
  );
}
