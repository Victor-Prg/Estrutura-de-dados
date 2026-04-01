"use client";

import { createContext, useContext, useState, useCallback, ReactNode } from "react";
import { ConsoleLog } from "./types";

interface ConsoleContextType {
  logs: ConsoleLog[];
  addLog: (message: string, type: ConsoleLog["type"]) => void;
  clearLogs: () => void;
}

const ConsoleContext = createContext<ConsoleContextType | undefined>(undefined);

export function ConsoleProvider({ children }: { children: ReactNode }) {
  const [logs, setLogs] = useState<ConsoleLog[]>([]);

  const addLog = useCallback((message: string, type: ConsoleLog["type"]) => {
    const newLog: ConsoleLog = {
      id: crypto.randomUUID(),
      message,
      type,
      timestamp: new Date(),
    };
    setLogs((prev) => [...prev.slice(-49), newLog]);
  }, []);

  const clearLogs = useCallback(() => {
    setLogs([]);
  }, []);

  return (
    <ConsoleContext.Provider value={{ logs, addLog, clearLogs }}>
      {children}
    </ConsoleContext.Provider>
  );
}

export function useConsole() {
  const context = useContext(ConsoleContext);
  if (!context) {
    throw new Error("useConsole must be used within a ConsoleProvider");
  }
  return context;
}
