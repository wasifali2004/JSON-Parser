"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Copy, Check, Zap, ArrowRight, Save } from "lucide-react";
import { cn } from "../app/utils";

interface ResultModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  content: string;
  stats?: {
    original: number;
    compressed: number;
    reduction: number;
    percent: number;
  };
}

const ResultModal = ({ isOpen, onClose, title, content, stats }: ResultModalProps) => {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([content], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "result.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-950/80 backdrop-blur-md"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-2xl glass rounded-3xl overflow-hidden shadow-2xl border border-white/10"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-white/5">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-emerald-500/20 rounded-lg">
                  <Zap className="w-5 h-5 text-emerald-400" />
                </div>
                <h3 className="text-xl font-bold text-white">{title}</h3>
              </div>
              <button 
                onClick={onClose}
                className="p-2 hover:bg-white/5 rounded-full text-slate-400 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content */}
            <div className="p-6 space-y-6">
              {stats && (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <StatItem label="Original" value={`${stats.original} B`} />
                  <StatItem label="Final" value={`${stats.compressed} B`} />
                  <StatItem label="Saved" value={`${stats.reduction} B`} color="emerald" />
                  <StatItem label="Ratio" value={`${stats.percent.toFixed(1)}%`} color="emerald" />
                </div>
              )}

              <div className="relative">
                <div className="absolute top-3 right-3 flex gap-2">
                  <button 
                    onClick={handleCopy}
                    className={cn(
                      "p-2 rounded-lg transition-all",
                      copied ? "bg-emerald-500/20 text-emerald-400" : "bg-slate-800 text-slate-400 hover:text-white"
                    )}
                  >
                    {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
                <div className="bg-slate-900/80 rounded-2xl p-4 font-mono text-sm max-h-[300px] overflow-y-auto custom-scrollbar border border-white/5">
                  <pre className="text-slate-300 whitespace-pre-wrap break-all">{content}</pre>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="p-6 bg-white/5 flex items-center justify-end gap-3">
              <button
                onClick={onClose}
                className="px-6 py-2.5 rounded-xl text-slate-300 font-medium hover:bg-white/5 transition-colors"
              >
                Close
              </button>
              <button
                onClick={handleDownload}
                className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-primary text-white font-semibold hover:bg-primary-dark transition-all shadow-lg shadow-primary/25"
              >
                <Save className="w-4 h-4" />
                Download JSON
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

function StatItem({ label, value, color }: { label: string, value: string, color?: string }) {
  return (
    <div className="bg-slate-900/50 p-3 rounded-xl border border-white/5">
      <p className="text-[10px] uppercase text-slate-500 font-bold mb-1">{label}</p>
      <p className={cn(
        "text-sm font-bold",
        color === "emerald" ? "text-emerald-400" : "text-white"
      )}>
        {value}
      </p>
    </div>
  );
}

export default ResultModal;
