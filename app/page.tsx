"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  FileJson, 
  Zap, 
  Trash2, 
  Copy, 
  Check, 
  AlertCircle,
  Sparkles,
  RefreshCw,
  Maximize2,
  Minimize2
} from "lucide-react";
import confetti from "canvas-confetti";
import { cn } from "./utils";

interface JSONStats {
  originalSize: number;
  compressedSize: number;
  reduction: number;
  reductionPercent: number;
}

export default function Home() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");
  const [stats, setStats] = useState<JSONStats | null>(null);
  const [copied, setCopied] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  const sampleJSON = {
    name: "JSON Parser Premium",
    version: "3.0.0",
    description: "Premium glassmorphism interface",
    author: "Antigravity",
    active: true,
    features: ["Deep Compression", "Smart Formatting", "Real-time Stats"],
    tech: {
      framework: "Next.js",
      animation: "Framer Motion",
      icons: "Lucide"
    }
  };

  const loadSample = () => {
    setInput(JSON.stringify(sampleJSON, null, 2));
  };

  const calculateStats = (orig: string, comp: string) => {
    const originalSize = new Blob([orig]).size;
    const compressedSize = new Blob([comp]).size;
    const reduction = Math.max(0, originalSize - compressedSize);
    const reductionPercent = originalSize > 0 ? (reduction / originalSize) * 100 : 0;

    setStats({
      originalSize,
      compressedSize,
      reduction,
      reductionPercent,
    });
  };

  const processJSON = (type: "compress" | "format") => {
    if (!input.trim()) return;
    setIsProcessing(true);
    setError("");

    setTimeout(() => {
      try {
        const parsed = JSON.parse(input);
        const result = type === "compress" 
          ? JSON.stringify(parsed) 
          : JSON.stringify(parsed, null, 2);
        
        setOutput(result);
        calculateStats(input, result);

        if (type === "compress" && result.length < input.length) {
          confetti({
            particleCount: 150,
            spread: 70,
            origin: { y: 0.6 },
            colors: ["#3b82f6", "#8b5cf6", "#10b981"]
          });
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : "Invalid JSON format");
        setStats(null);
        setOutput("");
      } finally {
        setIsProcessing(false);
      }
    }, 300);
  };

  const handleCopy = () => {
    if (!output) return;
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <main className="min-h-screen p-4 md:p-8 flex flex-col items-center relative gap-8 max-w-7xl mx-auto">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full -z-10 pointer-events-none">
        <div className="absolute top-[10%] left-[5%] w-64 h-64 bg-primary/20 blur-[100px] rounded-full animate-float" />
        <div className="absolute bottom-[20%] right-[10%] w-80 h-80 bg-accent/20 blur-[120px] rounded-full animate-float" style={{ animationDelay: '2s' }} />
      </div>

      {/* Premium Header */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <div className="flex items-center justify-center gap-3 mb-2">
          <div className="p-3 bg-primary/10 rounded-2xl">
            <FileJson className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            JSON Parser
          </h1>
        </div>
        <p className="text-slate-400 text-lg">Toolkit to parse, compress, and format JSON data</p>
      </motion.div>

      <div className="w-full flex flex-col gap-6 flex-1">
        {/* Success Banner */}
        <AnimatePresence>
          {stats && stats.reduction > 0 && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="w-full glass bg-emerald-500/10 border-emerald-500/20 rounded-2xl p-4 flex items-center justify-center gap-3 text-emerald-400 font-bold overflow-hidden shadow-lg shadow-emerald-500/5"
            >
              <Sparkles className="w-5 h-5 animate-pulse" />
              <span>Saved {stats.reduction} bytes ({stats.reductionPercent.toFixed(1)}% compression)</span>
              <Sparkles className="w-5 h-5 animate-pulse" />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Side by Side Grid - The core structural placement */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch flex-1 min-h-0">
          
          {/* Input Card */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass-card flex flex-col h-full min-h-[500px]"
          >
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-blue-400" />
                <h2 className="font-bold text-lg text-slate-100 uppercase tracking-widest text-xs">Input Area</h2>
              </div>
              <div className="flex gap-2">
                <button 
                  onClick={loadSample}
                  className="px-4 py-1.5 bg-primary/20 hover:bg-primary/30 text-primary rounded-xl text-xs font-bold transition-all border border-primary/30 cursor-pointer"
                >
                  SAMPLE
                </button>
                <button 
                  onClick={() => { setInput(""); setOutput(""); setStats(null); setError(""); }}
                  className="p-2 hover:bg-white/5 rounded-xl text-slate-400 transition-colors border border-white/5"
                  title="Clear all"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
            
            <div className="flex-1 relative mb-6">
              <textarea
                className="w-full h-full bg-slate-900/50 rounded-2xl p-5 font-mono text-xs border border-white/5 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all resize-none custom-scrollbar shadow-inner"
                placeholder="Paste your JSON here..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
              />
            </div>

            <div className="flex gap-4">
              <button
                onClick={() => processJSON("compress")}
                disabled={!input || isProcessing}
                className="flex-1 py-4 bg-primary hover:bg-primary-dark text-white rounded-2xl font-bold transition-all shadow-lg shadow-primary/25 disabled:opacity-50 flex items-center justify-center gap-3 active:scale-95 cursor-pointer"
              >
                <Minimize2 className={cn("w-5 h-5", isProcessing && "animate-spin")} />
                COMPRESS JSON
              </button>
              <button
                onClick={() => processJSON("format")}
                disabled={!input || isProcessing}
                className="px-8 py-4 bg-white/5 hover:bg-white/10 text-white rounded-2xl font-bold transition-all border border-white/10 disabled:opacity-50 active:scale-95"
                title="Format JSON"
              >
                <Maximize2 className="w-5 h-5" />
              </button>
            </div>
          </motion.div>

          {/* Output Card */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass-card flex flex-col h-full min-h-[500px]"
          >
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-emerald-400" />
                <h2 className="font-bold text-lg text-slate-100 uppercase tracking-widest text-xs">Result Output</h2>
              </div>
              <button 
                onClick={handleCopy}
                disabled={!output}
                className={cn(
                  "px-5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 border shadow-sm active:scale-95",
                  copied 
                    ? "bg-emerald-500/20 text-emerald-400 border-emerald-500/20" 
                    : "bg-white/5 text-slate-300 border-white/5 hover:bg-white/10 disabled:opacity-50"
                )}
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                {copied ? "COPIED!" : "COPY RESULT"}
              </button>
            </div>

            <div className="flex-1 relative mb-6">
              <div className="w-full h-full bg-slate-900/50 rounded-2xl p-5 font-mono text-xs border border-white/5 overflow-hidden relative shadow-inner">
                {!output && !error && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-600 gap-4 opacity-40">
                    <FileJson className="w-16 h-16" />
                    <p className="text-sm font-bold tracking-widest uppercase">Result Preview</p>
                  </div>
                )}
                <textarea
                  className="w-full h-full bg-transparent border-none focus:outline-none resize-none custom-scrollbar text-slate-300"
                  readOnly
                  value={output}
                />
              </div>

              {error && (
                <div className="absolute inset-0 p-5">
                   <div className="w-full h-full bg-red-950/40 backdrop-blur-sm rounded-2xl flex flex-col items-center justify-center p-8 text-center border border-red-500/30">
                    <AlertCircle className="w-12 h-12 text-red-500 mb-3" />
                    <h3 className="font-bold text-red-400 text-lg mb-1 uppercase tracking-tighter">Syntax Error</h3>
                    <p className="text-red-400/80 text-sm font-medium">{error}</p>
                   </div>
                </div>
              )}
            </div>

            <div className="p-5 border border-white/5 bg-white/5 rounded-2xl flex justify-between items-center text-[10px] text-slate-500 font-black uppercase tracking-widest">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
                <span>Final Output Size:</span>
              </div>
              <span className="text-blue-400 text-sm">{output ? `${new Blob([output]).size} bytes` : "0 bytes"}</span>
            </div>
          </motion.div>

        </div>
      </div>

    </main>
  );
}

function StatCard({ label, value, icon, highlight }: { label: string, value: string, icon: React.ReactNode, highlight?: boolean }) {
  return (
    <div className="glass-card flex flex-col gap-1 !p-4 border-white/5 hover:border-white/10">
      <div className="flex items-center gap-2 text-slate-500">
        {icon}
        <span className="text-[10px] uppercase tracking-widest font-bold">{label}</span>
      </div>
      <span className={cn(
        "text-xl font-bold tracking-tight",
        highlight ? "text-emerald-400" : "text-slate-100"
      )}>
        {value}
      </span>
    </div>
  );
}
