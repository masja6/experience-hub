'use client';
import { useState } from 'react';

export default function CreativeHubDashboard() {
  const [stats] = useState({
    pendingApprovals: 3,
    expiringAssets: 12,
    activeCampaigns: 8,
    templatesGenerated: 44
  });

  return (
    <div style={{ padding: '2.5rem', maxWidth: '1200px', margin: '0 auto' }}>
      <h1 style={{ fontSize: '1.75rem', color: '#2c3e50', marginBottom: '0.5rem' }}>MakeMyTrip Creative Dashboard</h1>
      <p style={{ color: '#7f8c8d', marginBottom: '2.5rem' }}>Overview of team activities, pending approvals, and asset health across MMT, GoIbibo, and redBus.</p>

      {/* Hero Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem', marginBottom: '3rem' }}>
         <div style={{ background: '#ffffff', padding: '1.5rem', borderRadius: '8px', border: '1px solid #e0e6ed', borderLeft: '4px solid #e74c3c', boxShadow: '0 4px 6px rgba(0,0,0,0.02)' }}>
           <div style={{ fontSize: '0.85rem', color: '#7f8c8d', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}>Inbox Approvals</div>
           <div style={{ fontSize: '2.5rem', fontWeight: 700, color: '#2c3e50', margin: '0.5rem 0' }}>{stats.pendingApprovals}</div>
           <div style={{ fontSize: '0.8rem', color: '#e74c3c', fontWeight: 500 }}>Requires attention</div>
         </div>
         <div style={{ background: '#ffffff', padding: '1.5rem', borderRadius: '8px', border: '1px solid #e0e6ed', borderLeft: '4px solid #f39c12', boxShadow: '0 4px 6px rgba(0,0,0,0.02)' }}>
           <div style={{ fontSize: '0.85rem', color: '#7f8c8d', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}>Expiring Assets</div>
           <div style={{ fontSize: '2.5rem', fontWeight: 700, color: '#2c3e50', margin: '0.5rem 0' }}>{stats.expiringAssets}</div>
           <div style={{ fontSize: '0.8rem', color: '#f39c12', fontWeight: 500 }}>Licenses ending in 30 days</div>
         </div>
         <div style={{ background: '#ffffff', padding: '1.5rem', borderRadius: '8px', border: '1px solid #e0e6ed', borderLeft: '4px solid #3498db', boxShadow: '0 4px 6px rgba(0,0,0,0.02)' }}>
           <div style={{ fontSize: '0.85rem', color: '#7f8c8d', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}>Active Campaigns</div>
           <div style={{ fontSize: '2.5rem', fontWeight: 700, color: '#2c3e50', margin: '0.5rem 0' }}>{stats.activeCampaigns}</div>
           <div style={{ fontSize: '0.8rem', color: '#27ae60', fontWeight: 500 }}>+2 launched this week</div>
         </div>
         <div style={{ background: '#ffffff', padding: '1.5rem', borderRadius: '8px', border: '1px solid #e0e6ed', borderLeft: '4px solid #9b59b6', boxShadow: '0 4px 6px rgba(0,0,0,0.02)' }}>
           <div style={{ fontSize: '0.85rem', color: '#7f8c8d', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}>Platform Templates</div>
           <div style={{ fontSize: '2.5rem', fontWeight: 700, color: '#2c3e50', margin: '0.5rem 0' }}>{stats.templatesGenerated}</div>
           <div style={{ fontSize: '0.8rem', color: '#9b59b6', fontWeight: 500 }}>Parsed from PSDs</div>
         </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
        {/* Recent Activity Feed */}
        <section style={{ background: '#ffffff', borderRadius: '8px', border: '1px solid #e0e6ed', overflow: 'hidden' }}>
           <div style={{ padding: '1.5rem', borderBottom: '1px solid #e0e6ed', background: '#fafbfc' }}>
             <h3 style={{ margin: 0, fontSize: '1.1rem', color: '#2c3e50' }}>Recent Creative Activity</h3>
           </div>
           <div>
             {[
               { user: 'Rahul (Flight LOB)', action: 'submitted an AI Background for review', time: '10 mins ago', type: 'review' },
               { user: 'You', action: 'converted MMT_Diwali_Flights.psd to Platform Template', time: '2 hours ago', type: 'system' },
               { user: 'Sarah (Creative)', action: 'updated Brand Guardrails for GoIbibo App', time: '1 day ago', type: 'system' }
             ].map((log, i) => (
                <div key={i} style={{ padding: '1rem 1.5rem', display: 'flex', alignItems: 'center', gap: '1rem', borderBottom: '1px solid #f1f2f6' }}>
                  <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: log.type === 'review' ? '#e74c3c' : '#3498db' }} />
                  <div style={{ flex: 1, fontSize: '0.9rem' }}>
                    <strong>{log.user}</strong> {log.action}
                  </div>
                  <div style={{ fontSize: '0.8rem', color: '#7f8c8d' }}>{log.time}</div>
                </div>
             ))}
           </div>
        </section>

        {/* Expiring Alerts */}
        <section style={{ background: '#ffffff', borderRadius: '8px', border: '1px solid #e0e6ed', overflow: 'hidden' }}>
           <div style={{ padding: '1.5rem', borderBottom: '1px solid #e0e6ed', background: '#fafbfc' }}>
             <h3 style={{ margin: 0, fontSize: '1.1rem', color: '#2c3e50' }}>Expiring Soon (Getty / Stock)</h3>
           </div>
           <div style={{ padding: '1rem' }}>
              <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem', padding: '0.5rem', background: '#fff5f5', borderRadius: '6px', border: '1px solid #ffcccc' }}>
                <div style={{ width: '60px', height: '60px', background: '#bdc3c7', borderRadius: '4px', backgroundImage: 'url("https://images.unsplash.com/photo-1542314831-c6a4d14effd9")', backgroundSize: 'cover' }} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '0.85rem', fontWeight: 600, color: '#c0392b' }}>Goa_Homestay_Getty.jpg</div>
                  <div style={{ fontSize: '0.75rem', color: '#e74c3c', marginTop: '0.2rem' }}>Expires in 3 days</div>
                  <button style={{ border: 'none', background: 'transparent', color: '#3498db', fontSize: '0.75rem', padding: 0, marginTop: '0.5rem', cursor: 'pointer', fontWeight: 600 }}>Renew License</button>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '1rem', padding: '0.5rem', background: '#fff9ea', borderRadius: '6px', border: '1px solid #ffebbb' }}>
                <div style={{ width: '60px', height: '60px', background: '#bdc3c7', borderRadius: '4px', backgroundImage: 'url("https://images.unsplash.com/photo-1521747116042-5a810fda9664")', backgroundSize: 'cover' }} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '0.85rem', fontWeight: 600, color: '#f39c12' }}>Dubai_Cityscape_Stock.jpg</div>
                  <div style={{ fontSize: '0.75rem', color: '#d35400', marginTop: '0.2rem' }}>Expires in 12 days</div>
                  <button style={{ border: 'none', background: 'transparent', color: '#3498db', fontSize: '0.75rem', padding: 0, marginTop: '0.5rem', cursor: 'pointer', fontWeight: 600 }}>Renew License</button>
                </div>
              </div>
           </div>
        </section>
      </div>
    </div>
  );
}
