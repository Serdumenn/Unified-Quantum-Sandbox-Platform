import React, { useState } from 'react';
import { Toolbar } from './Toolbar';
import { Sidebar } from './Sidebar';
import { DevToolsPanel } from '../devtools/DevToolsPanel';

export const MainLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [devToolsOpen, setDevToolsOpen] = useState(false);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', width: '100vw', height: '100vh', backgroundColor: '#111', color: '#fff', margin: 0, padding: 0, overflow: 'hidden' }}>
      <Toolbar />
      <div style={{ display: 'flex', flex: 1, position: 'relative' }}>
        <Sidebar />
        <div style={{ flex: 1, position: 'relative', overflow: 'hidden' }}>
          {children}
        </div>
      </div>
      
      <DevToolsPanel isOpen={devToolsOpen} onToggle={() => setDevToolsOpen(!devToolsOpen)} />
    </div>
  );
};

