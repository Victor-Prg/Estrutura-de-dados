"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, Trash2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { QueueItem } from "@/lib/types";
import { useConsole } from "@/lib/console-context";
import { formatBrazilianNumber } from "@/lib/utils";

interface QueueVisualizerProps {
  items: QueueItem[];
  setItems: React.Dispatch<React.SetStateAction<QueueItem[]>>;
}

export function QueueVisualizer({ items, setItems }: QueueVisualizerProps) {
  const [inputValue, setInputValue] = useState("");
  const { addLog } = useConsole();

  const enqueue = () => {
    if (!inputValue.trim()) {
      addLog("Erro: Não é possível adicionar um valor vazio à fila.", "error");
      return;
    }
    const newItem: QueueItem = {
      id: crypto.randomUUID(),
      value: inputValue.trim(),
    };
    setItems((prev) => [...prev, newItem]);
    addLog(
      `ENQUEUE: O elemento "${inputValue.trim()}" foi adicionado ao final da fila (Tail). Tamanho atual: ${items.length + 1}`,
      "success"
    );
    setInputValue("");
  };

  const dequeue = () => {
    if (items.length === 0) {
      addLog("Erro: A fila está vazia. Não é possível remover elementos.", "error");
      return;
    }
    const removedItem = items[0];
    setItems((prev) => prev.slice(1));
    addLog(
      `DEQUEUE: O elemento "${removedItem.value}" foi removido do início da fila (FIFO). Tamanho atual: ${items.length - 1}`,
      "warning"
    );
  };

  const clear = () => {
    if (items.length === 0) {
      addLog("A fila já está vazia.", "info");
      return;
    }
    const count = items.length;
    setItems([]);
    addLog(`CLEAR: Todos os ${count} elementos foram removidos da fila.`, "warning");
  };

  return (
    <Card className="border-queue/30 bg-card/50 backdrop-blur-sm">
      <CardHeader>
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-queue/20">
            <ArrowRight className="h-5 w-5 text-queue" />
          </div>
          <div>
            <CardTitle className="text-lg">Fila (Queue)</CardTitle>
            <CardDescription>FIFO - Primeiro a Entrar, Primeiro a Sair</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex gap-2">
          <Input
            placeholder="Digite um valor..."
            value={inputValue}
            onChange={(e) => setInputValue(formatBrazilianNumber(e.target.value))}
            onKeyDown={(e) => e.key === "Enter" && enqueue()}
            className="bg-background/50"
          />
          <Button onClick={enqueue} className="bg-queue hover:bg-queue/80 text-queue-foreground">
            <Plus className="mr-1 h-4 w-4" />
            Enqueue
          </Button>
        </div>

        <div className="flex gap-2">
          <Button onClick={dequeue} variant="outline" className="flex-1 border-queue/30 hover:bg-queue/10">
            <Minus className="mr-1 h-4 w-4" />
            Remover
          </Button>
          <Button onClick={clear} variant="outline" className="border-destructive/30 hover:bg-destructive/10">
            <Trash2 className="mr-1 h-4 w-4" />
            Limpar
          </Button>
        </div>

        <div className="relative min-h-[120px] rounded-lg border border-border/50 bg-background/30 p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium text-queue">← Head (Saída)</span>
            <span className="text-xs font-medium text-queue">Tail (Entrada) →</span>
          </div>
          
          <div className="flex items-center gap-2 overflow-x-auto py-2 min-h-[60px]">
            <AnimatePresence mode="popLayout">
              {items.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex-1 text-center text-muted-foreground text-sm"
                >
                  Fila Vazia
                </motion.div>
              ) : (
                items.map((item, index) => {
                  const isHead = index === 0;
                  const isTail = index === items.length - 1;
                  return (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, x: 50, scale: 0.8 }}
                      animate={{ opacity: 1, x: 0, scale: 1 }}
                      exit={{ opacity: 0, x: -50, scale: 0.8 }}
                      transition={{ type: "spring", stiffness: 300, damping: 25 }}
                      className={`
                        relative flex-shrink-0 rounded-md px-4 py-3 text-center font-medium min-w-[80px]
                        ${isHead 
                          ? "bg-queue text-queue-foreground shadow-lg shadow-queue/30" 
                          : isTail
                          ? "bg-queue/60 text-queue-foreground"
                          : "bg-secondary text-secondary-foreground"
                        }
                      `}
                    >
                      <span className="text-xs opacity-70 block">
                        {isHead ? "HEAD" : isTail ? "TAIL" : `#${index}`}
                      </span>
                      {item.value}
                    </motion.div>
                  );
                })
              )}
            </AnimatePresence>
          </div>
          
          <div className="flex justify-center mt-2">
            <ArrowRight className="h-4 w-4 text-muted-foreground" />
            <span className="text-xs text-muted-foreground ml-1">Direção do fluxo</span>
          </div>
        </div>

        <div className="text-center text-sm text-muted-foreground">
          Tamanho: <span className="font-semibold text-foreground">{items.length}</span>
        </div>
      </CardContent>
    </Card>
  );
}
