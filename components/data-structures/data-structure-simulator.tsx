"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Layers, Lock, Book, CircleDot, Code2, Github } from "lucide-react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { StackVisualizer } from "./stack-visualizer";
import { QueueVisualizer } from "./queue-visualizer";
import { TupleVisualizer } from "./tuple-visualizer";
import { DictionaryVisualizer } from "./dictionary-visualizer";
import { SetVisualizer } from "./set-visualizer";
import { ConsolePanel } from "./console-panel";
import { ConsoleProvider } from "@/lib/console-context";
import { DataStructureTab, StackItem, QueueItem, TupleItem, DictionaryEntry, SetData } from "@/lib/types";

const tabs: { id: DataStructureTab; label: string; icon: React.ElementType; color: string }[] = [
  { id: "linear", label: "Lineares", icon: Layers, color: "text-stack" },
  { id: "immutable", label: "Imutáveis", icon: Lock, color: "text-tuple" },
  { id: "keyvalue", label: "Chave-Valor", icon: Book, color: "text-dict" },
  { id: "sets", label: "Conjuntos", icon: CircleDot, color: "text-set" },
];

export function DataStructureSimulator() {
  const [activeTab, setActiveTab] = useState<DataStructureTab>("linear");
  
  // Global state for all data structures
  const [stack, setStack] = useState<StackItem[]>([]);
  const [queue, setQueue] = useState<QueueItem[]>([]);
  const [tuple, setTuple] = useState<TupleItem[]>([]);
  const [dictionary, setDictionary] = useState<DictionaryEntry[]>([]);
  const [sets, setSets] = useState<SetData>({ setA: [], setB: [] });

  return (
    <ConsoleProvider>
      <div className="min-h-screen bg-background">
        {/* Header */}
        <header className="sticky top-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/20">
                  <Code2 className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-foreground">
                    Simulador de Estruturas de Dados
                  </h1>
                  <p className="text-sm text-muted-foreground">
                    Aprenda visualizando como as estruturas funcionam
                  </p>
                </div>
              </div>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-secondary/50 transition-colors"
              >
                <Github className="h-4 w-4" />
                <span className="hidden sm:inline">GitHub</span>
              </a>
            </div>
          </div>
        </header>

        <div className="container mx-auto px-4 py-6">
          {/* Navigation Tabs */}
          <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as DataStructureTab)} className="w-full">
            <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 bg-secondary/50 p-1 mb-6">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <TabsTrigger
                    key={tab.id}
                    value={tab.id}
                    className="flex items-center gap-2 data-[state=active]:bg-background data-[state=active]:shadow-sm"
                  >
                    <Icon className={`h-4 w-4 ${activeTab === tab.id ? tab.color : ""}`} />
                    <span className="hidden sm:inline">{tab.label}</span>
                  </TabsTrigger>
                );
              })}
            </TabsList>

            {/* Main Content */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Visualizers */}
              <div className="lg:col-span-2 space-y-6">
                <AnimatePresence mode="wait">
                  {activeTab === "linear" && (
                    <motion.div
                      key="linear"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{ duration: 0.2 }}
                      className="grid grid-cols-1 md:grid-cols-2 gap-6"
                    >
                      <StackVisualizer items={stack} setItems={setStack} />
                      <QueueVisualizer items={queue} setItems={setQueue} />
                    </motion.div>
                  )}

                  {activeTab === "immutable" && (
                    <motion.div
                      key="immutable"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{ duration: 0.2 }}
                    >
                      <TupleVisualizer items={tuple} setItems={setTuple} />
                    </motion.div>
                  )}

                  {activeTab === "keyvalue" && (
                    <motion.div
                      key="keyvalue"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{ duration: 0.2 }}
                    >
                      <DictionaryVisualizer items={dictionary} setItems={setDictionary} />
                    </motion.div>
                  )}

                  {activeTab === "sets" && (
                    <motion.div
                      key="sets"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{ duration: 0.2 }}
                    >
                      <SetVisualizer sets={sets} setSets={setSets} />
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Info Cards */}
                <div className="rounded-lg border border-border/50 bg-card/30 p-4">
                  <h3 className="font-semibold text-sm mb-2 flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
                    Dica de Aprendizado
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {activeTab === "linear" &&
                      "Pilhas (LIFO) são usadas em navegadores (botão voltar), undo/redo, e chamadas de função. Filas (FIFO) são usadas em impressoras, processamento de tarefas e BFS."}
                    {activeTab === "immutable" &&
                      "Tuplas são ideais para dados que não devem mudar, como coordenadas (x, y), configurações fixas, ou retorno de múltiplos valores de uma função."}
                    {activeTab === "keyvalue" &&
                      "Dicionários permitem busca instantânea O(1) por chave. São usados em caches, contagem de frequências, e mapeamento de dados."}
                    {activeTab === "sets" &&
                      "Sets são perfeitos para remover duplicatas, verificar membros O(1), e operações matemáticas como união e intersecção."}
                  </p>
                </div>
              </div>

              {/* Console Panel */}
              <div className="lg:col-span-1">
                <div className="sticky top-24">
                  <ConsolePanel />
                </div>
              </div>
            </div>
          </Tabs>
        </div>

        {/* Footer */}
        <footer className="border-t border-border/50 mt-12 py-6">
          <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
            <p>
              Feito com React, TypeScript, Tailwind CSS e Framer Motion
            </p>
          </div>
        </footer>
      </div>
    </ConsoleProvider>
  );
}
