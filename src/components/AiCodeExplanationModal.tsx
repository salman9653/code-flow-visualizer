'use client';

import React from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { Sparkles, CheckCircle2, Info } from 'lucide-react';
import type { ExplainFullCodeOutput } from '@/ai/flows/explain-full-code';

interface AiCodeExplanationModalProps {
  isOpen: boolean;
  onClose: () => void;
  explanation: ExplainFullCodeOutput | null;
  isLoading: boolean;
}

export function AiCodeExplanationModal({
  isOpen,
  onClose,
  explanation,
  isLoading,
}: AiCodeExplanationModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[90vh] flex flex-col p-0 overflow-hidden border-border/50 shadow-2xl">
        <DialogHeader className="p-6 pb-4 border-b bg-muted/20 shrink-0">
          <DialogTitle className="flex items-center gap-2 text-2xl font-black">
            <Sparkles className="w-6 h-6 text-primary animate-pulse" />
            AI Runtime Analysis
          </DialogTitle>
          <DialogDescription className="text-muted-foreground font-medium">
            A deep dive into the architectural logic and execution patterns of your code.
          </DialogDescription>
        </DialogHeader>

        <div className="flex-1 min-h-0 overflow-hidden">
          <ScrollArea className="h-full">
            <div className="p-6 space-y-8">
              {isLoading ? (
                <div className="flex flex-col items-center justify-center py-20 gap-4">
                  <div className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
                  <p className="text-muted-foreground font-bold animate-pulse uppercase tracking-widest text-[10px]">Analyzing execution patterns...</p>
                </div>
              ) : explanation ? (
                <div className="space-y-8 pb-4 animate-in fade-in duration-500">
                  <section>
                    <h3 className="text-sm font-black uppercase tracking-widest mb-4 flex items-center gap-2 text-primary">
                      <Info className="w-4 h-4" />
                      Executive Summary
                    </h3>
                    <p className="text-foreground leading-relaxed font-medium bg-primary/5 border border-primary/10 p-4 rounded-2xl">
                      {explanation.summary}
                    </p>
                  </section>

                  <section>
                    <h3 className="text-sm font-black uppercase tracking-widest mb-4">Execution Phases</h3>
                    <div className="space-y-4">
                      {explanation.executionFlow.map((phase, i) => (
                        <div key={i} className="bg-muted/30 p-5 rounded-2xl border border-border/50 relative overflow-hidden group hover:border-primary/30 transition-colors">
                          <div className="absolute top-0 left-0 w-1 h-full bg-primary/20 group-hover:bg-primary transition-colors" />
                          <Badge variant="outline" className="mb-3 text-[10px] font-black tracking-tighter text-primary border-primary/30 bg-primary/5">
                            PHASE {i + 1}: {phase.phase.toUpperCase()}
                          </Badge>
                          <p className="text-[13px] leading-relaxed font-medium text-muted-foreground">{phase.explanation}</p>
                        </div>
                      ))}
                    </div>
                  </section>

                  <section>
                    <h3 className="text-sm font-black uppercase tracking-widest mb-4 flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                      Key Insights
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {explanation.keyTakeaways.map((takeaway, i) => (
                        <div key={i} className="flex gap-3 text-[12px] font-bold bg-emerald-500/5 border border-emerald-500/10 p-4 rounded-2xl">
                          <div className="w-2 h-2 rounded-full bg-emerald-500 mt-1 shrink-0 shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
                          <span className="text-emerald-500/80">{takeaway}</span>
                        </div>
                      ))}
                    </div>
                  </section>
                </div>
              ) : (
                <div className="text-center py-20 flex flex-col items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-muted/20 flex items-center justify-center">
                    <Zap className="w-8 h-8 text-muted-foreground/30" />
                  </div>
                  <p className="text-muted-foreground font-bold uppercase tracking-widest text-[10px]">
                    No analysis available. Please try running the code again.
                  </p>
                </div>
              )}
            </div>
          </ScrollArea>
        </div>
      </DialogContent>
    </Dialog>
  );
}

import { Zap } from 'lucide-react';
