"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Trash2, CircleDot, Combine, Minus, Split } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { SetData, SetOperation } from "@/lib/types";
import { useConsole } from "@/lib/console-context";
import { formatBrazilianNumber } from "@/lib/utils";

interface SetVisualizerProps {
  sets: SetData;
  setSets: React.Dispatch<React.SetStateAction<SetData>>;
}

export function SetVisualizer({ sets, setSets }: SetVisualizerProps) {
  const [inputA, setInputA] = useState("");
  const [inputB, setInputB] = useState("");
  const [activeOperation, setActiveOperation] = useState<SetOperation | null>(null);
  const [result, setResult] = useState<string[]>([]);
  const { addLog } = useConsole();

  const addToSetA = () => {
    if (!inputA.trim()) {
      addLog("Erro: Não é possível adicionar um valor vazio ao Conjunto A.", "error");
      return;
    }
    const value = inputA.trim();
    if (sets.setA.includes(value)) {
      addLog(`O elemento "${value}" já existe no Conjunto A. Sets não permitem duplicatas!`, "warning");
    } else {
      setSets((prev) => ({ ...prev, setA: [...prev.setA, value] }));
      addLog(`ADD: Elemento "${value}" adicionado ao Conjunto A. Tamanho: ${sets.setA.length + 1}`, "success");
    }
    setInputA("");
  };

  const addToSetB = () => {
    if (!inputB.trim()) {
      addLog("Erro: Não é possível adicionar um valor vazio ao Conjunto B.", "error");
      return;
    }
    const value = inputB.trim();
    if (sets.setB.includes(value)) {
      addLog(`O elemento "${value}" já existe no Conjunto B. Sets não permitem duplicatas!`, "warning");
    } else {
      setSets((prev) => ({ ...prev, setB: [...prev.setB, value] }));
      addLog(`ADD: Elemento "${value}" adicionado ao Conjunto B. Tamanho: ${sets.setB.length + 1}`, "success");
    }
    setInputB("");
  };

  const clearSet = (set: "A" | "B") => {
    if (set === "A") {
      setSets((prev) => ({ ...prev, setA: [] }));
      addLog("CLEAR: Conjunto A foi limpo.", "warning");
    } else {
      setSets((prev) => ({ ...prev, setB: [] }));
      addLog("CLEAR: Conjunto B foi limpo.", "warning");
    }
    setActiveOperation(null);
    setResult([]);
  };

  const performOperation = (operation: SetOperation) => {
    setActiveOperation(operation);
    let resultSet: string[] = [];
    let operationName = "";
    let explanation = "";

    switch (operation) {
      case "union":
        resultSet = [...new Set([...sets.setA, ...sets.setB])];
        operationName = "UNIÃO (A ∪ B)";
        explanation = "Todos os elementos que pertencem a A ou B (ou ambos)";
        break;
      case "intersection":
        resultSet = sets.setA.filter((item) => sets.setB.includes(item));
        operationName = "INTERSECÇÃO (A ∩ B)";
        explanation = "Elementos que pertencem tanto a A quanto a B";
        break;
      case "difference":
        resultSet = sets.setA.filter((item) => !sets.setB.includes(item));
        operationName = "DIFERENÇA (A - B)";
        explanation = "Elementos que estão em A mas não estão em B";
        break;
      case "symmetric":
        const onlyA = sets.setA.filter((item) => !sets.setB.includes(item));
        const onlyB = sets.setB.filter((item) => !sets.setA.includes(item));
        resultSet = [...onlyA, ...onlyB];
        operationName = "DIFERENÇA SIMÉTRICA (A △ B)";
        explanation = "Elementos que estão em A ou B, mas não em ambos";
        break;
    }

    setResult(resultSet);
    addLog(
      `${operationName}: ${explanation}. Resultado: {${resultSet.join(", ")}} (${resultSet.length} elementos)`,
      "info"
    );
  };

  const intersection = sets.setA.filter((item) => sets.setB.includes(item));
  const onlyA = sets.setA.filter((item) => !sets.setB.includes(item));
  const onlyB = sets.setB.filter((item) => !sets.setA.includes(item));

  return (
    <Card className="border-set/30 bg-card/50 backdrop-blur-sm">
      <CardHeader>
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-set/20">
            <CircleDot className="h-5 w-5 text-set" />
          </div>
          <div>
            <CardTitle className="text-lg">Conjuntos (Sets)</CardTitle>
            <CardDescription>Coleção de elementos únicos com operações de teoria dos conjuntos</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Set A Controls */}
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-chart-1" />
              <span className="font-semibold text-sm">Conjunto A</span>
            </div>
            <div className="flex gap-2">
              <Input
                placeholder="Valor para A..."
                value={inputA}
                onChange={(e) => setInputA(formatBrazilianNumber(e.target.value))}
                onKeyDown={(e) => e.key === "Enter" && addToSetA()}
                className="bg-background/50"
              />
              <Button onClick={addToSetA} size="icon" className="bg-set hover:bg-set/80 text-set-foreground">
                <Plus className="h-4 w-4" />
              </Button>
              <Button onClick={() => clearSet("A")} size="icon" variant="outline" className="border-destructive/30 hover:bg-destructive/10">
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Set B Controls */}
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-chart-2" />
              <span className="font-semibold text-sm">Conjunto B</span>
            </div>
            <div className="flex gap-2">
              <Input
                placeholder="Valor para B..."
                value={inputB}
                onChange={(e) => setInputB(formatBrazilianNumber(e.target.value))}
                onKeyDown={(e) => e.key === "Enter" && addToSetB()}
                className="bg-background/50"
              />
              <Button onClick={addToSetB} size="icon" className="bg-set hover:bg-set/80 text-set-foreground">
                <Plus className="h-4 w-4" />
              </Button>
              <Button onClick={() => clearSet("B")} size="icon" variant="outline" className="border-destructive/30 hover:bg-destructive/10">
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Operation Buttons */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
          <Button
            onClick={() => performOperation("union")}
            variant={activeOperation === "union" ? "default" : "outline"}
            className={activeOperation === "union" ? "bg-set hover:bg-set/80" : "border-set/30 hover:bg-set/10"}
          >
            <Combine className="mr-1 h-4 w-4" />
            União
          </Button>
          <Button
            onClick={() => performOperation("intersection")}
            variant={activeOperation === "intersection" ? "default" : "outline"}
            className={activeOperation === "intersection" ? "bg-set hover:bg-set/80" : "border-set/30 hover:bg-set/10"}
          >
            <CircleDot className="mr-1 h-4 w-4" />
            Intersecção
          </Button>
          <Button
            onClick={() => performOperation("difference")}
            variant={activeOperation === "difference" ? "default" : "outline"}
            className={activeOperation === "difference" ? "bg-set hover:bg-set/80" : "border-set/30 hover:bg-set/10"}
          >
            <Minus className="mr-1 h-4 w-4" />
            A - B
          </Button>
          <Button
            onClick={() => performOperation("symmetric")}
            variant={activeOperation === "symmetric" ? "default" : "outline"}
            className={activeOperation === "symmetric" ? "bg-set hover:bg-set/80" : "border-set/30 hover:bg-set/10"}
          >
            <Split className="mr-1 h-4 w-4" />
            Simétrica
          </Button>
        </div>

        {/* Venn Diagram */}
        <div className="relative min-h-[280px] rounded-lg border border-border/50 bg-background/30 p-4 overflow-hidden">
          <svg viewBox="0 0 400 250" className="w-full h-full max-h-[250px]">
            {/* Set A Circle */}
            <motion.circle
              cx="150"
              cy="125"
              r="90"
              className="fill-chart-1/20 stroke-chart-1"
              strokeWidth="2"
              animate={{
                fillOpacity: activeOperation === "union" || activeOperation === "difference" || activeOperation === "symmetric" ? 0.4 : 0.2,
              }}
            />
            {/* Set B Circle */}
            <motion.circle
              cx="250"
              cy="125"
              r="90"
              className="fill-chart-2/20 stroke-chart-2"
              strokeWidth="2"
              animate={{
                fillOpacity: activeOperation === "union" || activeOperation === "symmetric" ? 0.4 : 0.2,
              }}
            />
            {/* Intersection Highlight */}
            <AnimatePresence>
              {activeOperation === "intersection" && (
                <motion.ellipse
                  cx="200"
                  cy="125"
                  rx="40"
                  ry="70"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 0.6, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  className="fill-set stroke-set"
                  strokeWidth="3"
                />
              )}
            </AnimatePresence>

            {/* Labels */}
            <text x="100" y="40" className="fill-chart-1 text-sm font-bold">A</text>
            <text x="280" y="40" className="fill-chart-2 text-sm font-bold">B</text>

            {/* Elements in Set A only */}
            {onlyA.map((item, i) => (
              <motion.text
                key={`a-${item}`}
                x={80 + (i % 3) * 30}
                y={100 + Math.floor(i / 3) * 25}
                className="fill-foreground text-xs"
                initial={{ opacity: 0 }}
                animate={{ 
                  opacity: 1,
                  fill: activeOperation === "difference" || activeOperation === "symmetric" ? "var(--set-color)" : "currentColor"
                }}
              >
                {item}
              </motion.text>
            ))}

            {/* Elements in intersection */}
            {intersection.map((item, i) => (
              <motion.text
                key={`int-${item}`}
                x={180 + (i % 2) * 25}
                y={100 + Math.floor(i / 2) * 25}
                className="fill-foreground text-xs font-semibold"
                initial={{ opacity: 0 }}
                animate={{ 
                  opacity: 1,
                  fill: activeOperation === "intersection" || activeOperation === "union" ? "var(--set-color)" : "currentColor"
                }}
              >
                {item}
              </motion.text>
            ))}

            {/* Elements in Set B only */}
            {onlyB.map((item, i) => (
              <motion.text
                key={`b-${item}`}
                x={260 + (i % 3) * 30}
                y={100 + Math.floor(i / 3) * 25}
                className="fill-foreground text-xs"
                initial={{ opacity: 0 }}
                animate={{ 
                  opacity: 1,
                  fill: activeOperation === "symmetric" || activeOperation === "union" ? "var(--set-color)" : "currentColor"
                }}
              >
                {item}
              </motion.text>
            ))}
          </svg>
        </div>

        {/* Result Display */}
        <AnimatePresence>
          {activeOperation && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="rounded-lg border border-set/30 bg-set/10 p-3"
            >
              <div className="text-sm font-semibold text-set mb-1">
                Resultado: {activeOperation === "union" && "A ∪ B"}
                {activeOperation === "intersection" && "A ∩ B"}
                {activeOperation === "difference" && "A - B"}
                {activeOperation === "symmetric" && "A △ B"}
              </div>
              <div className="font-mono text-sm">
                {"{"}
                {result.join(", ")}
                {"}"} = {result.length} elemento(s)
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex justify-between text-sm text-muted-foreground">
          <span>|A| = {sets.setA.length}</span>
          <span>|A ∩ B| = {intersection.length}</span>
          <span>|B| = {sets.setB.length}</span>
        </div>
      </CardContent>
    </Card>
  );
}
