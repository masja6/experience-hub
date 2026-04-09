'use client';
import { useRouter, usePathname } from 'next/navigation';
import { Search, Plus } from 'lucide-react';
import UnifiedSidebar from '@/components/Layout/UnifiedSidebar';

export default function CreativeHubLayout({ children }) {
  const router = useRouter();
  const pathname = usePathname();

  return (
    <div style={{ display: 'flex', height: '100vh', background: 'var(--bg-color)', color: 'var(--text-main)' }}>
      
      <UnifiedSidebar router={router} />

      {/* Main Content Pane */}
      <main style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
         <header style={{ 
           height: '64px', 
           background: '#ffffff', 
           borderBottom: '1px solid var(--border-color)', 
           display: 'flex', 
           alignItems: 'center', 
           padding: '0 2rem', 
           justifyContent: 'flex-end', 
           gap: '1.5rem',
           zIndex: 5
         }}>
            <div style={{ position: 'relative' }}>
               <Search size={16} style={{ position: 'absolute', left: '12px', top: '10px', color: 'var(--text-dim)' }} />
               <input 
                  placeholder="Search assets, campaigns..." 
                  style={{ 
                    padding: '0.5rem 1rem 0.5rem 2.8rem', 
                    borderRadius: '20px', 
                    border: '1px solid var(--border-color)', 
                    background: 'var(--bg-color)', 
                    width: '320px', 
                    fontSize: '0.85rem',
                    fontWeight: 500,
                    outline: 'none'
                  }} 
               />
            </div>
            <button 
              className="btn btn-primary" 
              style={{ height: '36px', padding: '0 1.25rem', gap: '0.5rem', fontSize: '0.8rem' }}
            >
              <Plus size={16} /> New Project
            </button>
         </header>
         <div style={{ flex: 1, overflowY: 'auto' }}>
            {children}
         </div>
      </main>
    </div>
  );
}
