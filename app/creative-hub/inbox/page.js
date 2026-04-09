'use client';
import { useState } from 'react';

// Enhanced Mock Data including Journey Context
const mockApprovals = [
  {
    id: 'req_101',
    marketer: 'Rahul (Flight LOB)',
    campaign: 'MMT Double Black Friday - Flights',
    templateName: 'Domestic Flights Flash Sale',
    submittedAt: '10 mins ago',
    status: 'pending',
    originalBackground: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05',
    aiGeneratedBackground: 'https://images.unsplash.com/photo-1542314831-c6a4d14effd9',
    promptUsed: 'A vibrant sandy beach with soft sunlight in Goa, hyper-realistic, 4k',
    guardrailWarnings: [
      { type: 'contrast', msg: 'Low contrast on "Book Now" CTA (Ratio 2.1:1)' }
    ],
    journeyContext: {
       audience: 'MMT Black Members (High Value)',
       nodeType: 'Day-3 Price Drop Alert',
       channel: 'Email',
       variables: { destination: 'Goa', discountAmt: '2,500', origin: 'DEL', username: 'Priya' }
    }
  },
  {
    id: 'req_102',
    marketer: 'Pooja (Hotels LOB)',
    campaign: 'GoIbibo Summer Getaways',
    templateName: 'Premium Homestay Card',
    submittedAt: '2 hours ago',
    status: 'pending',
    originalBackground: null,
    aiGeneratedBackground: 'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2',
    promptUsed: 'Serene mountain homestay in Manali at sunset, warm glow',
    guardrailWarnings: [],
    journeyContext: {
       audience: 'Generic (All Active Users)',
       nodeType: 'WhatsApp Weekend Blast',
       channel: 'WhatsApp',
       variables: { destination: 'Manali', discountAmt: '1,500', origin: 'BOM', username: 'Rahul' }
    }
  }
];

export default function ApprovalInbox() {
  const [approvals, setApprovals] = useState(mockApprovals);
  const [selectedReq, setSelectedReq] = useState(mockApprovals[0]);
  const [feedback, setFeedback] = useState('');
  const [viewMode, setViewMode] = useState('raw'); // 'raw' or 'preview'

  const handleAction = (id, action) => {
    setApprovals(prev => prev.filter(r => r.id !== id));
    if (selectedReq.id === id) setSelectedReq(null);
    alert(`Request ${id} marked as ${action}! Feedback: ${feedback || 'None'}`);
    setFeedback('');
  };

  return (
    <div style={{ display: 'flex', height: 'calc(100vh - 60px)', background: '#f5f7fa' }}>
      
      {/* List Pane */}
      <div style={{ width: '350px', background: '#ffffff', borderRight: '1px solid #e0e6ed', display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '1.5rem', borderBottom: '1px solid #e0e6ed', background: '#fafbfc' }}>
          <h2 style={{ fontSize: '1.2rem', color: '#2c3e50', margin: 0 }}>Pending Reviews ({approvals.length})</h2>
          <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem' }}>
             <button style={{ flex: 1, padding: '0.4rem', fontSize: '0.8rem', background: '#e74c3c', color: 'white', border: 'none', borderRadius: '4px', fontWeight: 600 }}>Needs Action</button>
             <button style={{ flex: 1, padding: '0.4rem', fontSize: '0.8rem', background: 'transparent', color: '#7f8c8d', border: '1px solid #dfe6e9', borderRadius: '4px' }}>Approved</button>
             <button style={{ flex: 1, padding: '0.4rem', fontSize: '0.8rem', background: 'transparent', color: '#7f8c8d', border: '1px solid #dfe6e9', borderRadius: '4px' }}>Rejected</button>
          </div>
        </div>
        <div style={{ flex: 1, overflowY: 'auto' }}>
          {approvals.map(req => (
            <div 
              key={req.id} 
              onClick={() => setSelectedReq(req)}
              style={{ 
                padding: '1.2rem 1.5rem', 
                borderBottom: '1px solid #f1f2f6', 
                cursor: 'pointer',
                background: selectedReq?.id === req.id ? 'rgba(52, 152, 219, 0.05)' : 'transparent',
                borderLeft: selectedReq?.id === req.id ? '4px solid #3498db' : '4px solid transparent',
              }}
            >
               <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.4rem' }}>
                  <span style={{ fontSize: '0.9rem', fontWeight: 600, color: '#2c3e50' }}>{req.marketer}</span>
                  <span style={{ fontSize: '0.75rem', color: '#95a5a6' }}>{req.submittedAt}</span>
               </div>
               <div style={{ fontSize: '0.85rem', color: '#34495e', marginBottom: '0.4rem' }}>{req.campaign}</div>
               <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                 <span style={{ fontSize: '0.65rem', background: '#e0e6ed', color: '#34495e', padding: '0.1rem 0.4rem', borderRadius: '12px', fontWeight: 'bold' }}>{req.journeyContext.channel}</span>
                 {req.guardrailWarnings.length > 0 && (
                    <span style={{ fontSize: '0.7rem', background: '#f39c12', color: 'white', padding: '0.1rem 0.4rem', borderRadius: '12px' }}>⚠️ {req.guardrailWarnings.length} Warnings</span>
                 )}
               </div>
            </div>
          ))}
        </div>
      </div>

      {/* Review Pane */}
      <div style={{ flex: 1, padding: '2rem', overflowY: 'auto', display: 'flex', flexDirection: 'column' }}>
        {selectedReq ? (
           <>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                 <div>
                    <h1 style={{ fontSize: '1.5rem', color: '#2c3e50', margin: '0 0 0.5rem 0' }}>{selectedReq.campaign}</h1>
                    <div style={{ fontSize: '0.9rem', color: '#7f8c8d' }}>Submitted by <strong>{selectedReq.marketer}</strong> • Template: {selectedReq.templateName}</div>
                 </div>
                 <div style={{ display: 'flex', gap: '1rem' }}>
                    <button onClick={() => handleAction(selectedReq.id, 'Approved')} style={{ background: '#27ae60', color: 'white', border: 'none', padding: '0.6rem 1.5rem', borderRadius: '4px', fontWeight: 600, cursor: 'pointer', fontSize: '0.9rem' }}>✓ Approve Usage</button>
                    <button onClick={() => handleAction(selectedReq.id, 'Rejected')} style={{ background: '#e74c3c', color: 'white', border: 'none', padding: '0.6rem 1.5rem', borderRadius: '4px', fontWeight: 600, cursor: 'pointer', fontSize: '0.9rem' }}>✕ Reject</button>
                 </div>
              </div>

              {/* Journey Deep Context Panel */}
              <div style={{ background: '#ffffff', borderRadius: '8px', border: '1px solid #e0e6ed', display: 'flex', marginBottom: '2rem', boxShadow: '0 2px 4px rgba(0,0,0,0.02)' }}>
                <div style={{ flex: 1, padding: '1.25rem', borderRight: '1px solid #e0e6ed' }}>
                   <div style={{ fontSize: '0.75rem', color: '#7f8c8d', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600, marginBottom: '0.5rem' }}>Target Audience</div>
                   <div style={{ fontSize: '1.05rem', color: '#2980b9', fontWeight: 600 }}>{selectedReq.journeyContext.audience}</div>
                </div>
                <div style={{ flex: 1, padding: '1.25rem', borderRight: '1px solid #e0e6ed' }}>
                   <div style={{ fontSize: '0.75rem', color: '#7f8c8d', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600, marginBottom: '0.5rem' }}>Journey Placement</div>
                   <div style={{ fontSize: '1.05rem', color: '#2c3e50', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <span style={{ fontSize: '1.2rem' }}>{selectedReq.journeyContext.channel === 'WhatsApp' ? '💬' : '✉️'}</span>
                      {selectedReq.journeyContext.nodeType}
                   </div>
                </div>
                <div style={{ padding: '1.25rem', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#fafbfc' }}>
                   <button style={{ background: 'transparent', color: '#3498db', border: '1px solid #3498db', padding: '0.5rem 1rem', borderRadius: '20px', fontSize: '0.85rem', fontWeight: 600, cursor: 'pointer' }}>View in Journey Builder ↗</button>
                </div>
              </div>

              {selectedReq.guardrailWarnings.length > 0 && (
                <div style={{ background: '#fff8e1', border: '1px solid #ffe0b2', padding: '1rem', borderRadius: '6px', marginBottom: '2rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <div style={{ fontSize: '0.85rem', fontWeight: 600, color: '#e67e22', textTransform: 'uppercase' }}>System Guardrail Warnings</div>
                  {selectedReq.guardrailWarnings.map((w, i) => (
                    <div key={i} style={{ fontSize: '0.9rem', color: '#d35400', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><span>⚠️</span> {w.msg}</div>
                  ))}
                </div>
              )}

              {/* View Toggle */}
              <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.5rem' }}>
                 <div style={{ background: '#e0e6ed', padding: '0.3rem', borderRadius: '30px', display: 'flex', gap: '0.2rem' }}>
                    <button 
                       onClick={() => setViewMode('raw')} 
                       style={{ padding: '0.5rem 1.5rem', border: 'none', background: viewMode === 'raw' ? '#ffffff' : 'transparent', color: viewMode === 'raw' ? '#2c3e50' : '#7f8c8d', borderRadius: '25px', fontWeight: 600, fontSize: '0.85rem', cursor: 'pointer', boxShadow: viewMode === 'raw' ? '0 2px 4px rgba(0,0,0,0.1)' : 'none', transition: 'all 0.2s' }}>
                       Raw Background Comparison
                    </button>
                    <button 
                       onClick={() => setViewMode('preview')} 
                       style={{ padding: '0.5rem 1.5rem', border: 'none', background: viewMode === 'preview' ? '#ffffff' : 'transparent', color: viewMode === 'preview' ? '#2980b9' : '#7f8c8d', borderRadius: '25px', fontWeight: 600, fontSize: '0.85rem', cursor: 'pointer', boxShadow: viewMode === 'preview' ? '0 2px 4px rgba(0,0,0,0.1)' : 'none', transition: 'all 0.2s' }}>
                       Live Layout Preview ({selectedReq.journeyContext.channel})
                    </button>
                 </div>
              </div>

              {viewMode === 'raw' ? (
                 <div style={{ display: 'flex', gap: '2rem', marginBottom: '2rem', animation: 'fadeIn 0.3s' }}>
                   {selectedReq.originalBackground && (
                     <div style={{ flex: 1, background: '#ffffff', border: '1px solid #e0e6ed', borderRadius: '8px', overflow: 'hidden' }}>
                       <div style={{ padding: '1rem', borderBottom: '1px solid #e0e6ed', background: '#fafbfc', fontSize: '0.9rem', fontWeight: 600, color: '#7f8c8d' }}>Original Template Base</div>
                       <div style={{ height: '300px', backgroundImage: `url(${selectedReq.originalBackground})`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
                     </div>
                   )}
                   
                   <div style={{ flex: 1, background: '#ffffff', border: '1px solid #3498db', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 4px 15px rgba(52, 152, 219, 0.15)' }}>
                     <div style={{ padding: '1rem', borderBottom: '1px solid #3498db', background: 'rgba(52, 152, 219, 0.05)', fontSize: '0.9rem', fontWeight: 600, color: '#2980b9', display: 'flex', justifyContent: 'space-between' }}>
                        Proposed AI Creative <span style={{ fontSize: '0.75rem', background: '#2980b9', color: 'white', padding: '0.1rem 0.5rem', borderRadius: '12px' }}>PENDING</span>
                     </div>
                     <div style={{ height: '300px', backgroundImage: `url(${selectedReq.aiGeneratedBackground})`, backgroundSize: 'cover', backgroundPosition: 'center', position: 'relative' }}>
                       {selectedReq.guardrailWarnings.length > 0 && (
                         <div style={{ position: 'absolute', top: '150px', left: '150px', width: '24px', height: '24px', background: '#e74c3c', color: 'white', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem', fontWeight: 'bold', boxShadow: '0 0 0 4px rgba(231, 76, 60, 0.3)' }}>1</div>
                       )}
                     </div>
                   </div>
                 </div>
              ) : (
                 <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '2rem', animation: 'fadeIn 0.3s' }}>
                    {/* Device Mockup rendering template over AI Image */}
                    <div style={{ 
                       width: '320px', height: '580px', border: '10px solid #2c3e50', borderRadius: '36px', background: '#ffffff', position: 'relative', overflow: 'hidden', boxShadow: '0 20px 40px rgba(0,0,0,0.1)'
                    }}>
                       {/* Speaker Grill */}
                       <div style={{ position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)', width: '120px', height: '25px', background: '#2c3e50', borderBottomLeftRadius: '16px', borderBottomRightRadius: '16px', zIndex: 10 }} />
                       
                       {/* App Header */}
                       <div style={{ height: '60px', background: selectedReq.journeyContext.channel === 'WhatsApp' ? '#075E54' : '#3498db', color: 'white', display: 'flex', alignItems: 'flex-end', padding: '10px 15px', fontWeight: 'bold' }}>
                          {selectedReq.campaign} {selectedReq.journeyContext.channel === 'WhatsApp' && '(Business)'}
                       </div>

                       {/* Simulated Layout Render */}
                       <div style={{ padding: '1rem' }}>
                          <div style={{ padding: '0.8rem', background: '#e1ffc7', borderRadius: '8px', alignSelf: 'flex-start', maxWidth: '90%', fontSize: '0.9rem', marginBottom: '1rem', color: '#333', boxShadow: '0 1px 2px rgba(0,0,0,0.1)' }}>
                             Exclusive offer for our Platinum members! Take {selectedReq.journeyContext.variables.discount} off your next trip to {selectedReq.journeyContext.variables.destination}.
                          </div>
                          
                          {/* The Rendered Asset */}
                          <div style={{ width: '100%', height: '280px', borderRadius: '8px', overflow: 'hidden', position: 'relative', backgroundImage: `url(${selectedReq.aiGeneratedBackground})`, backgroundSize: 'cover', backgroundPosition: 'center', boxShadow: '0 2px 5px rgba(0,0,0,0.1)' }}>
                              {/* Overlayed Template Assets (Mocked) */}
                              <div style={{ position: 'absolute', top: '10%', left: '10%', fontSize: '24px', fontWeight: 'bold', color: 'white', textShadow: '0 2px 4px rgba(0,0,0,0.5)' }}>
                                {selectedReq.journeyContext.variables.destination} Special
                              </div>
                              <div style={{ position: 'absolute', bottom: '15%', left: '10%', background: '#e74c3c', color: 'white', padding: '0.6rem 1.2rem', borderRadius: '25px', fontSize: '0.85rem', fontWeight: 'bold', boxShadow: '0 4px 6px rgba(0,0,0,0.2)' }}>
                                Book Now
                                {selectedReq.guardrailWarnings.some(w=>w.type==='contrast') && (
                                  <div style={{ position: 'absolute', top: '-10px', right: '-10px', width: '20px', height: '20px', background: '#f39c12', color: 'white', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '10px', boxShadow: '0 2px 4px rgba(0,0,0,0.2)' }}>!</div>
                                )}
                              </div>
                          </div>
                       </div>
                    </div>
                 </div>
              )}

              <div style={{ background: '#ffffff', border: '1px solid #e0e6ed', borderRadius: '8px', overflow: 'hidden', marginBottom: '2rem' }}>
                <div style={{ padding: '1rem', borderBottom: '1px solid #e0e6ed', background: '#fafbfc', fontSize: '0.9rem', fontWeight: 600, color: '#2c3e50' }}>AI Prompt Auditing</div>
                <div style={{ padding: '1.5rem', fontSize: '0.95rem', color: '#34495e', fontFamily: 'monospace', background: '#f8f9fa' }}>
                   "{selectedReq.promptUsed}"
                </div>
              </div>

              <div style={{ background: '#ffffff', border: '1px solid #e0e6ed', borderRadius: '8px', overflow: 'hidden' }}>
                <div style={{ padding: '1rem', borderBottom: '1px solid #e0e6ed', background: '#fafbfc', fontSize: '0.9rem', fontWeight: 600, color: '#2c3e50' }}>Provide Feedback to Marketer</div>
                <div style={{ padding: '1.5rem' }}>
                   <textarea 
                     className="input-field" 
                     placeholder="e.g. Please regenerate this with slightly higher contrast on the left side so the logo pops." 
                     style={{ width: '100%', minHeight: '80px', padding: '1rem', border: '1px solid #dfe6e9', borderRadius: '4px', fontSize: '0.9rem', resize: 'vertical' }}
                     value={feedback}
                     onChange={e => setFeedback(e.target.value)}
                   />
                </div>
              </div>
           </>
        ) : (
           <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#bdc3c7', fontSize: '1.2rem' }}>
              Select a request from the left to begin review.
           </div>
        )}
      </div>
      <style>{`@keyframes fadeIn { from { opacity: 0; transform: translateY(5px); } to { opacity: 1; transform: translateY(0); } }`}</style>
    </div>
  );
}
