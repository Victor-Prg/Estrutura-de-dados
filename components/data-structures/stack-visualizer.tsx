"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, Trash2, ArrowUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { StackItem } from "@/lib/types";
import { useConsole } from "@/lib/console-context";
import { formatBrazilianNumber } from "@/lib/utils";

interface StackVisualizerProps {
  items: StackItem[];
  setItems: React.Dispatch<React.SetStateAction<StackItem[]>>;
}

export function StackVisualizer({ items, setItems }: StackVisualizerProps) {
  const [inputValue, setInputValue] = useState("");
  const { addLog } = useConsole();

  const push = () => {
    if (!inputValue.trim()) {
      addLog("Erro: Não é possível adicionar um valor vazio à pilha.", "error");
      return;
    }
    const newItem: StackItem = {
      id: crypto.randomUUID(),
      value: inputValue.trim(),
    };
    setItems((prev) => [...prev, newItem]);
    addLog(
      `PUSH: O elemento "${inputValue.trim()}" foi adicionado ao topo da pilha. Tamanho atual: ${items.length + 1}`,
      "success"
    );
    setInputValue("");
  };

  const pop = () => {
    if (items.length === 0) {
      addLog("Erro: A pilha está vazia. Não é possível remover elementos.", "error");
      return;
    }
    const removedItem = items[items.length - 1];
    setItems((prev) => prev.slice(0, -1));
    addLog(
      `POP: O elemento "${removedItem.value}" foi removido do topo da pilha (LIFO). Tamanho atual: ${items.length - 1}`,
      "warning"
    );
  };

  const clear = () => {
    if (items.length === 0) {
      addLog("A pilha já está vazia.", "info");
      return;
    }
    const count = items.length;
    setItems([]);
    addLog(`CLEAR: Todos os ${count} elementos foram removidos da pilha.`, "warning");
  };

  return (
    <Card className="border-stack/30 bg-card/50 backdrop-blur-sm">
      <CardHeader>
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-stack/20">
            <ArrowUp className="h-5 w-5 text-stack" />
          </div>
          <div>
            <CardTitle className="text-lg">Pilha (Stack)</CardTitle>
            <CardDescription>LIFO - Último a Entrar, Primeiro a Sair</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex gap-2">
          <Input
            placeholder="Digite um valor..."
            value={inputValue}
            onChange={(e) => setInputValue(formatBrazilianNumber(e.target.value))}
            onKeyDown={(e) => e.key === "Enter" && push()}
            className="bg-background/50"
          />
          <Button onClick={push} className="bg-stack hover:bg-stack/80 text-stack-foreground">
            <Plus className="mr-1 h-4 w-4" />
            Push
          </Button>
        </div>

        <div className="flex gap-2">
          <Button onClick={pop} variant="outline" className="flex-1 border-stack/30 hover:bg-stack/10">
            <Minus className="mr-1 h-4 w-4" />
          Remover
          </Button>
          <Button onClick={clear} variant="outline" className="border-destructive/30 hover:bg-destructive/10">
            <Trash2 className="mr-1 h-4 w-4" />
            Limpar
          </Button>
        </div>

        <div className="relative min-h-[280px] rounded-lg border border-border/50 bg-background/30 p-4">
          <div className="absolute left-1/2 top-2 -translate-x-1/2 text-xs font-medium text-muted-foreground">
            {items.length > 0 ? "Topo ↑" : "Pilha Vazia"}
          </div>
          
          <div className="flex flex-col-reverse items-center justify-end gap-2 pt-6 h-full">
            <AnimatePresence mode="popLayout">
              {items.map((item, index) => {
                const isTop = index === items.length - 1;
                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: -50, scale: 0.8 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -50, scale: 0.8 }}
                    transition={{ type: "spring", stiffness: 300, damping: 25 }}
                    className={`
                      relative w-full max-w-[200px] rounded-md px-4 py-3 text-center font-medium
                      ${isTop 
                        ? "bg-stack text-stack-foreground shadow-lg shadow-stack/30" 
                        : "bg-secondary text-secondary-foreground"
                      }
                    `}
                  >
                    {isTop && (
                      <span className="absolute -right-8 top-1/2 -translate-y-1/2 text-xs font-bold text-stack">
                        TOP
                      </span>
                    )}
                    <span className="text-xs opacity-70 block">índice: {index}</span>
                    {item.value}
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
          
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 text-xs font-medium text-muted-foreground">
            Base
          </div>
        </div>

        <div className="text-center text-sm text-muted-foreground">
          Tamanho: <span className="font-semibold text-foreground">{items.length}</span>
        </div>
      </CardContent>
    </Card>
  );
}
