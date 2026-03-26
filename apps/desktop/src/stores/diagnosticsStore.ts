import { create } from 'zustand';

export interface LogEntry {
  id: string;
  timestamp: Date;
  level: 'info' | 'warn' | 'error' | 'debug';
  message: string;
  source: string;
}

interface DiagnosticsStore {
  logs: LogEntry[];
  logInfo: (source: string, message: string) => void;
  logWarn: (source: string, message: string) => void;
  logError: (source: string, message: string) => void;
  clear: () => void;
}

export const useDiagnosticsStore = create<DiagnosticsStore>((set) => ({
  logs: [],
  logInfo: (source, message) => set((state) => ({ 
    logs: [...state.logs.slice(-199), { id: crypto.randomUUID(), timestamp: new Date(), level: 'info', source, message }] 
  })),
  logWarn: (source, message) => set((state) => ({ 
    logs: [...state.logs.slice(-199), { id: crypto.randomUUID(), timestamp: new Date(), level: 'warn', source, message }] 
  })),
  logError: (source, message) => set((state) => ({ 
    logs: [...state.logs.slice(-199), { id: crypto.randomUUID(), timestamp: new Date(), level: 'error', source, message }] 
  })),
  clear: () => set({ logs: [] })
}));
