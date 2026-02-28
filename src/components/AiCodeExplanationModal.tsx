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
      <DialogContent className="max-w-3xl max-h-[85vh] flex flex-col p-0 overflow-hidden">
        <DialogHeader className="p-6 pb-2">
          <DialogTitle className="flex items-center gap-2 text-2xl">
            <Sparkles className="w-6 h-6 text-primary animate-pulse" />
            AI Runtime Analysis
          </DialogTitle>
          <DialogDescription>
            A deep dive into how the JavaScript engine processes this code.
          </DialogDescription>
        </DialogHeader>

        <ScrollArea className="flex-1 p-6 pt-2">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-20 gap-4">
              <div className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
              <p className="text-muted-foreground animate-pulse">Analyzing event loop patterns...</p>
            </div>
          ) : explanation ? (
            <div className="space-y-8 pb-4">
              <section>
                <h3 className="text-lg font-bold mb-2 flex items-center gap-2">
                  <Info className="w-4 h-4 text-primary" />
                  Summary
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {explanation.summary}
                </p>
              </section>

              <section>
                <h3 className="text-lg font-bold mb-4">Execution Phases</h3>
                <div className="space-y-4">
                  {explanation.executionFlow.map((phase, i) => (
                    <div key={i} className="bg-muted/30 p-4 rounded-lg border border-border/50">
                      <Badge variant="outline" className="mb-2 text-primary border-primary/30">
                        Phase {i + 1}: {phase.phase}
                      </Badge>
                      <p className="text-sm leading-relaxed">{phase.explanation}</p>
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  Key Concepts
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {explanation.keyTakeaways.map((takeaway, i) => (
                    <div key={i} className="flex gap-3 text-sm bg-emerald-500/5 border border-emerald-500/10 p-3 rounded-lg">
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
                      {takeaway}
                    </div>
                  ))}
                </div>
              </section>
            </div>
          ) : (
            <div className="text-center py-10 text-muted-foreground">
              No analysis available.
            </div>
          )}
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
