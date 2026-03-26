import React, { useState } from 'react';
import { PluginInspector } from './PluginInspector';
import { SessionInspector } from './SessionInspector';
import { DiagnosticConsole } from './DiagnosticConsole';

export const DevToolsPanel: React.FC<{
  isOpen: boolean;
  onToggle: () => void;
}> = ({ isOpen, onToggle }) => {
  const [activeTab, setActiveTab] = useState<'plugins'|'session'|'console'>('console');

  if (!isOpen) {
    return (
      <button 
        onClick={onToggle}
        style={{ position: 'fixed', bottom: '20px', right: '20px', background: '#3b82f6', color: '#fff', border: 'none', borderRadius: '50%', width: '45px', height: '45px', cursor: 'pointer', boxShadow: '0 4px 15px rgba(0,0,0,0.5)', zIndex: 100, fontSize: '18px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
        title="Open Developer Tools"
      >
        🛠
      </button>
    );
  }

  return (
    <div style={{ position: 'fixed', bottom: 0, left: 0, right: 0, height: '40vh', background: '#111', borderTop: '2px solid #333', zIndex: 100, display: 'flex', flexDirection: 'column', boxShadow: '0 -5px 25px rgba(0,0,0,0.6)' }}>
      <div style={{ display: 'flex', background: '#18181b', borderBottom: '1px solid #333', padding: '0 10px' }}>
        <button onClick={() => setActiveTab('console')} style={{ padding: '10px 15px', background: activeTab === 'console' ? '#222' : 'transparent', color: activeTab === 'console' ? '#fff' : '#888', border: 'none', cursor: 'pointer', borderBottom: activeTab === 'console' ? '2px solid #3b82f6' : '2px solid transparent', fontSize: '13px', fontWeight: 'bold' }}>Diagnostics Console</button>
        <button onClick={() => setActiveTab('session')} style={{ padding: '10px 15px', background: activeTab === 'session' ? '#222' : 'transparent', color: activeTab === 'session' ? '#fff' : '#888', border: 'none', cursor: 'pointer', borderBottom: activeTab === 'session' ? '2px solid #3b82f6' : '2px solid transparent', fontSize: '13px', fontWeight: 'bold' }}>Session Inspector</button>
        <button onClick={() => setActiveTab('plugins')} style={{ padding: '10px 15px', background: activeTab === 'plugins' ? '#222' : 'transparent', color: activeTab === 'plugins' ? '#fff' : '#888', border: 'none', cursor: 'pointer', borderBottom: activeTab === 'plugins' ? '2px solid #3b82f6' : '2px solid transparent', fontSize: '13px', fontWeight: 'bold' }}>Plugin Registry</button>
        
        <button onClick={onToggle} style={{ marginLeft: 'auto', padding: '10px 15px', background: 'transparent', color: '#ef4444', border: 'none', cursor: 'pointer', fontSize: '16px', fontWeight: 'bold' }}>✕</button>
      </div>

      <div style={{ flex: 1, overflow: 'hidden' }}>
        {activeTab === 'console' && <DiagnosticConsole />}
        {activeTab === 'session' && <SessionInspector />}
        {activeTab === 'plugins' && <PluginInspector />}
      </div>
    </div>
  );
};
