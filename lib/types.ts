// Types for Data Structure Visualizer

export type DataStructureTab = 'linear' | 'immutable' | 'keyvalue' | 'sets';

export interface StackItem {
  id: string;
  value: string;
}

export interface QueueItem {
  id: string;
  value: string;
}

export interface TupleItem {
  id: string;
  value: string;
  index: number;
}

export interface DictionaryEntry {
  id: string;
  key: string;
  value: string;
}

export interface SetData {
  setA: string[];
  setB: string[];
}

export type SetOperation = 'union' | 'intersection' | 'difference' | 'symmetric';

export interface ConsoleLog {
  id: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  timestamp: Date;
}

export interface AppState {
  stack: StackItem[];
  queue: QueueItem[];
  tuple: TupleItem[];
  dictionary: DictionaryEntry[];
  sets: SetData;
  consoleLogs: ConsoleLog[];
}
