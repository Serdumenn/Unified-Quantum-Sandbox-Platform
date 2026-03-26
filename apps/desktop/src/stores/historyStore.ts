import { create } from 'zustand';
import type { EntityId } from '@uqsp/shared-schema';

export interface Command<TPayload = unknown> {
  commandId: EntityId;
  type: string;
  payload: TPayload;
  timestamp: string;
  execute: () => void;
  undo: () => void;
  redo: () => void;
  canMergeWith?: (other: Command) => boolean;
  serialize?: () => Record<string, unknown>;
}

interface HistoryStore {
  commandLog: Command[];
  undoStack: Command[];
  redoStack: Command[];
  maxHistorySize: number;

  execute: (command: Command) => void;
  undo: () => void;
  redo: () => void;
  clear: () => void;
}

export const useHistoryStore = create<HistoryStore>()((set) => ({
  commandLog: [],
  undoStack: [],
  redoStack: [],
  maxHistorySize: 100,

  execute: (command: Command) => {
    command.execute();
    set((state) => {
      const newUndoStack = [...state.undoStack, command].slice(-state.maxHistorySize);
      return {
        commandLog: [...state.commandLog, command],
        undoStack: newUndoStack,
        redoStack: []
      };
    });
  },

  undo: () => {
    set((state) => {
      if (state.undoStack.length === 0) return state;
      const commandToUndo = state.undoStack[state.undoStack.length - 1];
      commandToUndo.undo();
      return {
        undoStack: state.undoStack.slice(0, -1),
        redoStack: [...state.redoStack, commandToUndo]
      };
    });
  },

  redo: () => {
    set((state) => {
      if (state.redoStack.length === 0) return state;
      const commandToRedo = state.redoStack[state.redoStack.length - 1];
      commandToRedo.redo();
      return {
        redoStack: state.redoStack.slice(0, -1),
        undoStack: [...state.undoStack, commandToRedo]
      };
    });
  },

  clear: () => set({ commandLog: [], undoStack: [], redoStack: [] })
}));
