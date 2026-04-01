"use client";

import { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal, Trash2, Info, CheckCircle, AlertTriangle, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useConsole } from "@/lib/console-context";

const typeIcons = {
  info: Info,
  success: CheckCircle,
  warning: AlertTriangle,
  error: XCircle,
};

const typeColors = {
  info: "text-chart-2 bg-chart-2/10 border-chart-2/30",
  success: "text-primary bg-primary/10 border-primary/30",
  warning: "text-tuple bg-tuple/10 border-tuple/30",
  error: "text-destructive bg-destructive/10 border-destructive/30",
};

export function ConsolePanel() {
  const { logs, clearLogs } = useConsole();
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  return (
    <div className="flex flex-col h-full rounded-lg border border-border/50 bg-card/50 backdrop-blur-sm overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3 border-b border-border/50 bg-secondary/30">
        <div className="flex items-center gap-2">
          <Terminal className="h-4 w-4 text-primary" />
          <span className="font-semibold text-sm">Console Educativo</span>
          <span className="text-xs text-muted-foreground">({logs.length} logs)</span>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={clearLogs}
          className="h-7 px-2 text-muted-foreground hover:text-foreground"
        >
          <Trash2 className="h-3 w-3 mr-1" />
          Limpar
        </Button>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-3 space-y-2 max-h-[300px] lg:max-h-none">
        <AnimatePresence initial={false}>
          {logs.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center text-muted-foreground text-sm py-8"
            >
              <Terminal className="h-8 w-8 mx-auto mb-2 opacity-50" />
              <p>As operações realizadas aparecerão aqui.</p>
              <p className="text-xs mt-1">Interaja com as estruturas de dados acima!</p>
            </motion.div>
          ) : (
            logs.map((log) => {
              const Icon = typeIcons[log.type];
              return (
                <motion.div
                  key={log.id}
                  initial={{ opacity: 0, x: -20, height: 0 }}
                  animate={{ opacity: 1, x: 0, height: "auto" }}
                  exit={{ opacity: 0, x: 20, height: 0 }}
                  transition={{ type: "spring", stiffness: 300, damping: 25 }}
                  className={`flex items-start gap-2 rounded-md border px-3 py-2 text-sm ${typeColors[log.type]}`}
                >
                  <Icon className="h-4 w-4 flex-shrink-0 mt-0.5" />
                  <div className="flex-1 min-w-0">
                    <p className="break-words">{log.message}</p>
                    <p className="text-xs opacity-60 mt-1">
                      {log.timestamp.toLocaleTimeString("pt-BR")}
                    </p>
                  </div>
                </motion.div>
              );
            })
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
