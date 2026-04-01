"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Lock, RefreshCw, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { TupleItem } from "@/lib/types";
import { useConsole } from "@/lib/console-context";

interface TupleVisualizerProps {
  items: TupleItem[];
  setItems: React.Dispatch<React.SetStateAction<TupleItem[]>>;
}

export function TupleVisualizer({ items, setItems }: TupleVisualizerProps) {
  const [inputValue, setInputValue] = useState("");
  const [shakeIndex, setShakeIndex] = useState<number | null>(null);
  const [showAlert, setShowAlert] = useState(false);
  const { addLog } = useConsole();

  const createTuple = () => {
    if (!inputValue.trim()) {
      addLog("Erro: Digite valores separados por vírgula para criar a tupla.", "error");
      return;
    }
    const values = inputValue.split(",").map((v) => v.trim()).filter((v) => v);
    if (values.length === 0) {
      addLog("Erro: Nenhum valor válido encontrado.", "error");
      return;
    }
    const newTuple: TupleItem[] = values.map((value, index) => ({
      id: crypto.randomUUID(),
      value,
      index,
    }));
    setItems(newTuple);
    addLog(
      `CRIAR TUPLA: Nova tupla criada com ${values.length} elemento(s): (${values.join(", ")}). Tuplas são imutáveis!`,
      "success"
    );
    setInputValue("");
  };

  const tryEdit = (index: number) => {
    setShakeIndex(index);
    setShowAlert(true);
    addLog(
      `ERRO DE IMUTABILIDADE: Tentativa de modificar o índice ${index} da tupla bloqueada! Tuplas são estruturas imutáveis em Python.`,
      "error"
    );
    setTimeout(() => {
      setShakeIndex(null);
      setShowAlert(false);
    }, 1500);
  };

  const resetTuple = () => {
    const defaultTuple: TupleItem[] = [
      { id: crypto.randomUUID(), value: "Python", index: 0 },
      { id: crypto.randomUUID(), value: "JavaScript", index: 1 },
      { id: crypto.randomUUID(), value: "TypeScript", index: 2 },
    ];
    setItems(defaultTuple);
    addLog(
      `RESET: Tupla redefinida com valores padrão: ("Python", "JavaScript", "TypeScript")`,
      "info"
    );
  };

  useEffect(() => {
    if (items.length === 0) {
      resetTuple();
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <Card className="border-tuple/30 bg-card/50 backdrop-blur-sm">
      <CardHeader>
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-tuple/20">
            <Lock className="h-5 w-5 text-tuple" />
          </div>
          <div>
            <CardTitle className="text-lg">Tupla (Tuple)</CardTitle>
            <CardDescription>Estrutura de dados imutável - não pode ser alterada</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex gap-2">
          <Input
            placeholder="Valores separados por vírgula..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && createTuple()}
            className="bg-background/50"
          />
          <Button onClick={createTuple} className="bg-tuple hover:bg-tuple/80 text-tuple-foreground">
            Criar Tupla
          </Button>
        </div>

        <Button onClick={resetTuple} variant="outline" className="w-full border-tuple/30 hover:bg-tuple/10">
          <RefreshCw className="mr-2 h-4 w-4" />
          Redefinir Tupla Padrão
        </Button>

        <AnimatePresence>
          {showAlert && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="flex items-center gap-2 rounded-lg border border-destructive/50 bg-destructive/10 p-3 text-sm text-destructive"
            >
              <AlertCircle className="h-4 w-4 flex-shrink-0" />
              <span>
                <strong>Erro de Imutabilidade!</strong> Tuplas não podem ser modificadas após a criação.
              </span>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="relative min-h-[200px] rounded-lg border border-border/50 bg-background/30 p-4">
          <div className="text-xs font-medium text-muted-foreground mb-3 text-center">
            Clique em um elemento para tentar editá-lo
          </div>
          
          <div className="flex flex-wrap items-center justify-center gap-2">
            <span className="text-2xl text-tuple font-bold">(</span>
            <AnimatePresence mode="popLayout">
              {items.map((item, index) => (
                <motion.button
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                    x: shakeIndex === index ? [0, -5, 5, -5, 5, 0] : 0,
                  }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{
                    type: "spring",
                    stiffness: 300,
                    damping: 25,
                    x: { duration: 0.4 },
                  }}
                  onClick={() => tryEdit(index)}
                  className={`
                    relative flex flex-col items-center rounded-md px-4 py-2 font-medium cursor-pointer
                    transition-colors hover:ring-2 hover:ring-tuple/50
                    ${shakeIndex === index 
                      ? "bg-destructive/20 border-2 border-destructive" 
                      : "bg-tuple/20 text-tuple border border-tuple/30"
                    }
                  `}
                >
                  <span className="text-xs opacity-70">[{item.index}]</span>
                  <span className="flex items-center gap-1">
                    <Lock className="h-3 w-3 opacity-50" />
                    {item.value}
                  </span>
                </motion.button>
              ))}
            </AnimatePresence>
            <span className="text-2xl text-tuple font-bold">)</span>
          </div>
          
          <div className="mt-4 text-center text-xs text-muted-foreground">
            <code className="rounded bg-secondary px-2 py-1">
              tupla = ({items.map((i) => `"${i.value}"`).join(", ")})
            </code>
          </div>
        </div>

        <div className="rounded-lg border border-tuple/20 bg-tuple/5 p-3 text-sm">
          <h4 className="font-semibold text-tuple mb-1">Por que usar Tuplas?</h4>
          <ul className="text-muted-foreground space-y-1 text-xs">
            <li>• Proteção de dados: garantia de que os valores não mudarão</li>
            <li>• Performance: mais eficientes que listas em memória</li>
            <li>• Chaves de dicionário: podem ser usadas como chaves (hashable)</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  );
}
