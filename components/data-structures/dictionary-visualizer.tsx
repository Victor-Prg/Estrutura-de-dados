"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Trash2, Book, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { DictionaryEntry } from "@/lib/types";
import { useConsole } from "@/lib/console-context";
import { formatBrazilianNumber } from "@/lib/utils";

interface DictionaryVisualizerProps {
  items: DictionaryEntry[];
  setItems: React.Dispatch<React.SetStateAction<DictionaryEntry[]>>;
}

export function DictionaryVisualizer({ items, setItems }: DictionaryVisualizerProps) {
  const [keyInput, setKeyInput] = useState("");
  const [valueInput, setValueInput] = useState("");
  const [searchKey, setSearchKey] = useState("");
  const [highlightedKey, setHighlightedKey] = useState<string | null>(null);
  const { addLog } = useConsole();

  const addEntry = () => {
    if (!keyInput.trim()) {
      addLog("Erro: A chave não pode ser vazia.", "error");
      return;
    }
    if (!valueInput.trim()) {
      addLog("Erro: O valor não pode ser vazio.", "error");
      return;
    }

    const existingIndex = items.findIndex((item) => item.key === keyInput.trim());
    
    if (existingIndex !== -1) {
      const oldValue = items[existingIndex].value;
      setItems((prev) =>
        prev.map((item, index) =>
          index === existingIndex ? { ...item, value: valueInput.trim() } : item
        )
      );
      addLog(
        `UPDATE: A chave "${keyInput.trim()}" já existia. Valor atualizado de "${oldValue}" para "${valueInput.trim()}".`,
        "info"
      );
    } else {
      const newEntry: DictionaryEntry = {
        id: crypto.randomUUID(),
        key: keyInput.trim(),
        value: valueInput.trim(),
      };
      setItems((prev) => [...prev, newEntry]);
      addLog(
        `INSERT: Novo par chave-valor adicionado: {"${keyInput.trim()}": "${valueInput.trim()}"}. Total de entradas: ${items.length + 1}`,
        "success"
      );
    }
    
    setKeyInput("");
    setValueInput("");
  };

  const removeEntry = (key: string) => {
    const entry = items.find((item) => item.key === key);
    if (entry) {
      setItems((prev) => prev.filter((item) => item.key !== key));
      addLog(
        `DELETE: Par chave-valor removido: {"${key}": "${entry.value}"}. Total de entradas: ${items.length - 1}`,
        "warning"
      );
    }
  };

  const searchEntry = () => {
    if (!searchKey.trim()) {
      setHighlightedKey(null);
      return;
    }
    const found = items.find((item) => item.key === searchKey.trim());
    if (found) {
      setHighlightedKey(found.key);
      addLog(
        `SEARCH: Chave "${searchKey.trim()}" encontrada! Valor: "${found.value}"`,
        "success"
      );
      setTimeout(() => setHighlightedKey(null), 2000);
    } else {
      addLog(
        `SEARCH: Chave "${searchKey.trim()}" não encontrada no dicionário.`,
        "error"
      );
    }
    setSearchKey("");
  };

  const clear = () => {
    if (items.length === 0) {
      addLog("O dicionário já está vazio.", "info");
      return;
    }
    const count = items.length;
    setItems([]);
    addLog(`CLEAR: Todas as ${count} entradas foram removidas do dicionário.`, "warning");
  };

  return (
    <Card className="border-dict/30 bg-card/50 backdrop-blur-sm">
      <CardHeader>
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-dict/20">
            <Book className="h-5 w-5 text-dict" />
          </div>
          <div>
            <CardTitle className="text-lg">Dicionário (Dict/Object)</CardTitle>
            <CardDescription>Estrutura de pares Chave-Valor com acesso O(1)</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex flex-1 gap-2">
            <Input
              placeholder="Chave..."
              value={keyInput}
              onChange={(e) => setKeyInput(e.target.value)}
              className="bg-background/50"
            />
            <Input
              placeholder="Valor..."
              value={valueInput}
              onChange={(e) => setValueInput(formatBrazilianNumber(e.target.value))}
              onKeyDown={(e) => e.key === "Enter" && addEntry()}
              className="bg-background/50"
            />
          </div>
        
        <div className="flex gap-2">
          <Button onClick={addEntry} className="flex-1 bg-dict hover:bg-dict/80 text-dict-foreground">
            <Plus className="mr-1 h-4 w-4" />
            Adicionar/Atualizar
          </Button>
          <Button onClick={clear} variant="outline" className="border-destructive/30 hover:bg-destructive/10">
            <Trash2 className="mr-1 h-4 w-4" />
            Limpar
          </Button>
        </div>

        <div className="flex gap-2">
          <Input
            placeholder="Buscar por chave..."
            value={searchKey}
            onChange={(e) => setSearchKey(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && searchEntry()}
            className="bg-background/50"
          />
          <Button onClick={searchEntry} variant="outline" className="border-dict/30 hover:bg-dict/10">
            <Search className="mr-1 h-4 w-4" />
            Buscar
          </Button>
        </div>

        <div className="relative min-h-[200px] rounded-lg border border-border/50 bg-background/30 p-4">
          <div className="text-xs font-medium text-muted-foreground mb-3">
            <code className="text-dict">{"{"}</code>
          </div>
          
          <div className="space-y-2 pl-4">
            <AnimatePresence mode="popLayout">
              {items.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center text-muted-foreground text-sm py-4"
                >
                  Dicionário Vazio
                </motion.div>
              ) : (
                items.map((item, index) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{
                      opacity: 1,
                      x: 0,
                      scale: highlightedKey === item.key ? 1.02 : 1,
                    }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ type: "spring", stiffness: 300, damping: 25 }}
                    className={`
                      flex items-center justify-between rounded-md px-3 py-2 group
                      ${highlightedKey === item.key 
                        ? "bg-dict/30 ring-2 ring-dict shadow-lg shadow-dict/20" 
                        : "bg-secondary/50 hover:bg-secondary"
                      }
                    `}
                  >
                    <div className="flex items-center gap-2 font-mono text-sm">
                      <span className="text-dict font-semibold">&quot;{item.key}&quot;</span>
                      <span className="text-muted-foreground">:</span>
                      <span className="text-foreground">&quot;{item.value}&quot;</span>
                      {index < items.length - 1 && (
                        <span className="text-muted-foreground">,</span>
                      )}
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeEntry(item.key)}
                      className="opacity-0 group-hover:opacity-100 transition-opacity h-6 w-6 p-0 text-destructive hover:text-destructive hover:bg-destructive/10"
                    >
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </motion.div>
                ))
              )}
            </AnimatePresence>
          </div>
          
          <div className="text-xs font-medium text-muted-foreground mt-3">
            <code className="text-dict">{"}"}</code>
          </div>
        </div>

        <div className="flex justify-between text-sm text-muted-foreground">
          <span>Entradas: <span className="font-semibold text-foreground">{items.length}</span></span>
          <span>Complexidade de busca: <span className="font-semibold text-dict">O(1)</span></span>
        </div>
      </CardContent>
    </Card>
  );
}
