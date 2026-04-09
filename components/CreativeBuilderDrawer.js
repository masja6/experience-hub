'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  X, Sparkles, AlertTriangle, ShieldCheck, 
  ChevronRight, Search, Zap, Layers,
  Database, Image as ImageIcon, Wand2,
  CheckCircle2, ArrowRight, ArrowLeft
} from 'lucide-react';
import useCreativeBuilderData from '@/hooks/useCreativeBuilderData';
import LivePreviewPane from './builder/LivePreviewPane';

export default function CreativeBuilderDrawer({ isOpen, onClose, onSave, initialData }) {
  const data = useCreativeBuilderData(isOpen, initialData);
  const [step, setStep] = useState(1); // 1: Select/Verify, 2: Map, 3: Review/DCO

  const nextStep = () => setStep(s => Math.min(s + 1, 3));
  const prevStep = () => setStep(s => Math.max(s - 1, 1));

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            style={{ position: 'fixed', inset: 0, background: 'rgba(15, 23, 42, 0.4)', backdropFilter: 'blur(8px)', zIndex: 100 }} 
          />
          
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 220 }}
            style={{ 
              position: 'fixed', top: 0, right: 0, bottom: 0, width: '1100px', 
              background: '#fcfcfd', zIndex: 101, display: 'flex', flexDirection: 'column', 
              boxShadow: '-20px 0 60px rgba(0,0,0,0.15)',
              borderLeft: '1px solid var(--border-color)'
            }}
          >
            {/* Header with Stepper */}
            <div style={{ padding: '1.25rem 2.5rem', borderBottom: '1px solid var(--border-color)', background: '#ffffff', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                 <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                    <div style={{ padding: '0.5rem', background: 'var(--primary-color)', color: 'white', borderRadius: '10px' }}>
                      <Wand2 size={22} />
                    </div>
                    <h2 style={{ fontSize: '1.1rem', margin: 0, color: 'var(--text-main)', fontWeight: 850 }}>Orchestration Engine</h2>
                 </div>
                 
                 <div style={{ height: '24px', width: '1px', background: 'var(--border-color)' }} />
                 
                 {/* Stepper UI */}
                 <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
                    {[
                      { s: 1, label: 'Identity' },
                      { s: 2, label: 'Configuration' },
                      { s: 3, label: 'Omnichannel' }
                    ].map(item => (
                      <div key={item.s} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', opacity: step >= item.s ? 1 : 0.4 }}>
                        <div style={{ 
                          width: '24px', height: '24px', borderRadius: '50%', 
                          background: step === item.s ? 'var(--primary-color)' : (step > item.s ? 'var(--success-color)' : 'var(--bg-color)'),
                          color: step >= item.s ? 'white' : 'var(--text-main)',
                          display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem', fontWeight: 800,
                          border: step === item.s ? 'none' : '1px solid var(--border-color)'
                        }}>
                          {step > item.s ? <CheckCircle2 size={14} /> : item.s}
                        </div>
                        <span style={{ fontSize: '0.8rem', fontWeight: 750, color: step === item.s ? 'var(--primary-color)' : 'var(--text-main)' }}>{item.label}</span>
                        {item.s < 3 && <ChevronRight size={14} style={{ color: 'var(--text-dim)' }} />}
                      </div>
                    ))}
                 </div>
              </div>
              
              <button 
                style={{ background: 'var(--bg-color)', border: 'none', color: 'var(--text-main)', cursor: 'pointer', padding: '0.6rem', borderRadius: '50%', display: 'flex' }} 
                onClick={onClose}
              >
                <X size={20} strokeWidth={2.5} />
              </button>
            </div>

            <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
              {/* Step Content */}
              <div style={{ flex: 1.2, padding: '2.5rem', overflowY: 'auto', background: '#ffffff' }}>
                <AnimatePresence mode="wait">
                  {step === 1 && (
                    <motion.div key="step1" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 10 }} style={{ maxWidth: '600px' }}>
                       <div style={{ marginBottom: '2.5rem' }}>
                          <h3 style={{ fontSize: '1.4rem', fontWeight: 850, marginBottom: '0.5rem' }}>Assign Creative Identity</h3>
                          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.6 }}>Define the baseline template and campaign context to unlock AI-driven optimizations.</p>
                       </div>

                       <div className="input-group" style={{ marginBottom: '2.5rem' }}>
                          <label className="input-label" style={{ fontWeight: 800 }}>Source Master Template (PSD)</label>
                          <select className="input-field" value={data.selectedTemplate?.id || ''} onChange={data.handleTemplateChange} style={{ height: '48px', fontSize: '0.95rem' }}>
                            <option value="" disabled>-- Choose a Baseline --</option>
                            {data.templates.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
                          </select>
                       </div>

                       {data.recommendedDocs?.length > 0 && (
                         <div style={{ background: 'var(--bg-color)', padding: '1.5rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-color)' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--primary-color)', fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', marginBottom: '1.25rem' }}>
                              <Sparkles size={14} fill="currentColor" /> Smart Recommendations
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                               {data.recommendedDocs.slice(0, 2).map(t => (
                                 <div key={t.id} onClick={() => data.handleTemplateChange({target: {value: t.id}})} style={{ background: 'white', padding: '1rem', borderRadius: 'var(--radius-md)', border: `2px solid ${data.selectedTemplate?.id === t.id ? 'var(--primary-color)' : 'transparent'}`, cursor: 'pointer', boxShadow: 'var(--shadow-sm)' }}>
                                    <div style={{ fontSize: '0.85rem', fontWeight: 750, marginBottom: '0.25rem' }}>{t.name}</div>
                                    <div style={{ fontSize: '0.65rem', color: 'var(--success-color)', fontWeight: 800 }}>{t.matchScore}% INTENT MATCH</div>
                                 </div>
                               ))}
                            </div>
                         </div>
                       )}
                    </motion.div>
                  )}

                  {step === 2 && (
                    <motion.div key="step2" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 10 }}>
                       <div style={{ marginBottom: '2.5rem' }}>
                          <h3 style={{ fontSize: '1.4rem', fontWeight: 850, marginBottom: '0.5rem' }}>Contextual Configuration</h3>
                          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.6 }}>Map your brand variables and define creative guardrails for AI generation.</p>
                       </div>

                       <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2.5rem' }}>
                          <div>
                            <h4 style={{ fontSize: '0.75rem', color: 'var(--text-dim)', textTransform: 'uppercase', fontWeight: 800, marginBottom: '1.5rem' }}>Background Context</h4>
                            <div style={{ display: 'flex', gap: '0.5rem', background: 'var(--bg-color)', padding: '0.3rem', borderRadius: 'var(--radius-md)', marginBottom: '1.5rem' }}>
                              {['default', 'dam', 'ai'].map(t => (
                                <button key={t} onClick={() => data.setBgType(t)} style={{ flex: 1, padding: '0.6rem', border: 'none', borderRadius: 'var(--radius-sm)', background: data.bgType === t ? 'white' : 'transparent', color: data.bgType === t ? 'var(--primary-color)' : 'var(--text-muted)', fontWeight: 750, fontSize: '0.75rem', cursor: 'pointer', boxShadow: data.bgType === t ? 'var(--shadow-sm)' : 'none' }}>
                                  {t.toUpperCase()}
                                </button>
                              ))}
                            </div>

                            {data.bgType === 'ai' && (
                              <div style={{ background: 'var(--bg-color)', padding: '1.5rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-color)' }}>
                                <select className="input-field" value={data.campaignIntent} onChange={e => data.setCampaignIntent(e.target.value)} style={{ marginBottom: '1rem', background: 'white' }}>
                                   <option value="">Mandatory Intent Selector</option>
                                   <option value="luxury">Luxury Staycation</option>
                                   <option value="sale">Flash Sale</option>
                                </select>
                                <textarea className="input-field" placeholder="Describe the scene..." style={{ background: 'white', minHeight: '100px' }} value={data.aiPrompt} onChange={e=>data.setAiPrompt(e.target.value)} />
                              </div>
                            )}
                          </div>

                          <div>
                             <h4 style={{ fontSize: '0.75rem', color: 'var(--text-dim)', textTransform: 'uppercase', fontWeight: 800, marginBottom: '1.5rem' }}>Variable Mapping</h4>
                             <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                {data.selectedTemplate?.variables?.map(v => (
                                  <div key={v} style={{ background: 'var(--bg-color)', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                                     <div style={{ fontSize: '0.7rem', fontWeight: 800, color: 'var(--primary-color)', marginBottom: '0.5rem' }}>{v}</div>
                                     <input className="input-field" value={data.mapping[v] || ''} onChange={e=>data.setMapping({...data.mapping, [v]: e.target.value})} placeholder="Value..." style={{ background: 'white', padding: '0.5rem' }} />
                                  </div>
                                ))}
                             </div>
                          </div>
                       </div>
                    </motion.div>
                  )}

                  {step === 3 && (
                    <motion.div key="step3" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 10 }}>
                       <div style={{ marginBottom: '2.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                          <div>
                            <h3 style={{ fontSize: '1.4rem', fontWeight: 850, marginBottom: '0.5rem' }}>Omnichannel Renditions</h3>
                            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.6 }}>Review AI-resized variants for multi-platform delivery.</p>
                          </div>
                          <div style={{ background: 'var(--success-color)', color: 'white', padding: '0.5rem 1rem', borderRadius: '20px', fontSize: '0.75rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                             <ShieldCheck size={14} /> Brand Safe
                          </div>
                       </div>

                       <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem' }}>
                          {[
                            { label: 'Square (1:1)', size: '1080x1080', icon: <Square size={18}/> },
                            { label: 'Story (9:16)', size: '1080x1920', icon: <Smartphone size={18}/> },
                            { label: 'Banner (16:9)', size: '1920x1080', icon: <Monitor size={18}/> }
                          ].map((rend, i) => (
                            <div key={i} style={{ background: 'white', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-lg)', overflow: 'hidden' }}>
                               <div style={{ height: '140px', background: 'var(--bg-color)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-dim)' }}>
                                  {data.previewUrl ? <img src={data.previewUrl} style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.8 }} /> : rend.icon}
                               </div>
                               <div style={{ padding: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                  <div style={{ fontSize: '0.8rem', fontWeight: 750 }}>{rend.label}</div>
                                  <div style={{ fontSize: '0.65rem', color: 'var(--text-dim)', fontWeight: 600 }}>{rend.size}</div>
                               </div>
                            </div>
                          ))}
                       </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Right Panel: Persistent Global Preview */}
              <div style={{ flex: 1, background: 'var(--bg-color)', borderLeft: '1px solid var(--border-color)', display: 'flex', flexDirection: 'column' }}>
                 <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--border-color)', background: '#ffffff', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--text-dim)', textTransform: 'uppercase' }}>Composition Preview</span>
                    <button onClick={data.renderPreview} className="btn btn-secondary" style={{ padding: '0.4rem 1rem', fontSize: '0.75rem' }}>Refresh</button>
                 </div>
                 <div style={{ flex: 1, position: 'relative', overflow: 'hidden' }}>
                    <LivePreviewPane 
                      selectedTemplate={data.selectedTemplate}
                      loadingPreview={data.loadingPreview}
                      previewUrl={data.previewUrl}
                      renderPreview={data.renderPreview}
                    />
                 </div>
              </div>
            </div>

            {/* Footer Actions */}
            <div style={{ padding: '1.5rem 2.5rem', borderTop: '1px solid var(--border-color)', background: '#ffffff', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
               <button className="btn btn-secondary" onClick={onClose} style={{ fontWeight: 750 }}>Discard</button>
               
               <div style={{ display: 'flex', gap: '1rem' }}>
                  {step > 1 && (
                    <button className="btn btn-secondary" onClick={prevStep} style={{ gap: '0.6rem', padding: '0.75rem 1.5rem' }}>
                       <ArrowLeft size={16} /> Back
                    </button>
                  )}
                  {step < 3 ? (
                    <button className="btn btn-primary" onClick={nextStep} style={{ gap: '0.6rem', padding: '0.75rem 2.5rem' }} disabled={!data.selectedTemplate}>
                       Next <ArrowRight size={16} />
                    </button>
                  ) : (
                    <button 
                      className="btn btn-primary" 
                      onClick={() => onSave({...data})} 
                      style={{ padding: '0.75rem 3rem', background: data.requiresApproval ? 'var(--danger-color)' : 'var(--primary-color)' }}
                    >
                       {data.requiresApproval ? 'Request Sign-off' : 'Deploy to DCO'}
                    </button>
                  )}
               </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
