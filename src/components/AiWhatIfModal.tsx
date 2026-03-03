'use client';

import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Sparkles, HelpCircle, Code2, MoveRight, Zap, Terminal } from 'lucide-react';
import { whatIfAnalysis, type WhatIfOutput } from '@/ai/flows/what-if-analysis';
import { cn } from '@/lib/utils';

interface AiWhatIfModalProps {
  isOpen: boolean;
  onClose: () => void;
  originalCode: string;
  language: string;
}

export function AiWhatIfModal({
  isOpen,
  onClose,
  originalCode,
  language,
}: AiWhatIfModalProps) {
  const [query, setQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<WhatIfOutput | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim() || isLoading) return;

    setIsLoading(true);
    try {
      const analysis = await whatIfAnalysis({
        originalCode,
        language,
        query,
      });
      setResult(analysis);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl h-[85vh] flex flex-col p-0 overflow-hidden border-border/50 shadow-2xl">
        <DialogHeader className="p-6 pb-4 border-b bg-muted/20 shrink-0">
          <DialogTitle className="flex items-center gap-2 text-2xl font-black">
            <HelpCircle className="w-6 h-6 text-primary" />
            AI "What If?" Mode
          </DialogTitle>
          <DialogDescription className="text-muted-foreground font-medium">
            Simulate hypothetical code changes and explore how they impact the runtime.
          </DialogDescription>
        </DialogHeader>

        <div className="p-6 border-b bg-muted/5">
          <form onSubmit={handleSubmit} className="flex gap-3">
            <Input
              placeholder="e.g., What if line 3 was a Promise.resolve()?"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="flex-1 bg-background border-border/50 h-12 text-sm"
              disabled={isLoading}
            />
            <Button 
              type="submit" 
              className="js-flow-gradient text-white font-bold h-12 px-6 rounded-xl"
              disabled={isLoading || !query.trim()}
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <Sparkles className="w-4 h-4 mr-2" />
                  ANALYZE
                </>
              )}
            </Button>
          </form>
        </div>

        <ScrollArea className="flex-1 w-full min-h-0">
          <div className="p-6 space-y-8">
            {isLoading ? (
              <div className="flex flex-col items-center justify-center py-20 gap-4">
                <div className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
                <p className="text-muted-foreground font-bold animate-pulse uppercase tracking-widest text-[10px]">Simulating alternate reality...</p>
              </div>
            ) : result ? (
              <div className="space-y-8 pb-8 animate-in fade-in duration-500">
                {/* HYPOTHETICAL CODE */}
                <section>
                  <h3 className="text-[10px] font-black uppercase tracking-widest mb-4 flex items-center gap-2 text-primary">
                    <Code2 className="w-4 h-4" />
                    Hypothetical Version
                  </h3>
                  <div className="bg-muted/30 border border-border/50 rounded-2xl p-4 font-code text-[12px] leading-relaxed relative group">
                    <pre className="whitespace-pre-wrap text-foreground/80">{result.hypotheticalCode}</pre>
                    <Badge variant="outline" className="absolute top-4 right-4 bg-primary/10 text-primary border-primary/20 text-[9px] uppercase tracking-tighter">
                      MODIFIED
                    </Badge>
                  </div>
                </section>

                {/* BEHAVIORAL DIFFERENCE */}
                <section>
                  <h3 className="text-[10px] font-black uppercase tracking-widest mb-4 flex items-center gap-2 text-secondary">
                    <Zap className="w-4 h-4" />
                    Behavioral Difference
                  </h3>
                  <div className="bg-secondary/5 border border-secondary/10 p-6 rounded-2xl">
                    <p className="text-foreground leading-relaxed font-medium">
                      {result.behavioralDifference}
                    </p>
                  </div>
                </section>

                {/* SIMULATED TRACE */}
                <section>
                  <h3 className="text-[10px] font-black uppercase tracking-widest mb-4 flex items-center gap-2 text-muted-foreground">
                    <Terminal className="w-4 h-4" />
                    Hypothetical Execution Trace
                  </h3>
                  <div className="space-y-3">
                    {result.hypotheticalTrace.map((step, i) => (
                      <div key={i} className="flex items-start gap-4 group">
                        <div className="mt-1.5 w-5 h-5 rounded-full bg-muted flex items-center justify-center text-[10px] font-black shrink-0">
                          {i + 1}
                        </div>
                        <div className="flex-1 bg-muted/20 p-4 rounded-xl border border-border/40 group-hover:border-primary/30 transition-colors">
                          <div className="text-[13px] font-bold text-foreground/90 mb-1">{step.step}</div>
                          <div className="text-[11px] text-primary/70 font-code flex items-center gap-2">
                            <MoveRight className="w-3 h-3" />
                            {step.impact}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              </div>
            ) : (
              <div className="text-center py-20 flex flex-col items-center gap-4 opacity-30">
                <div className="w-16 h-16 rounded-full bg-muted/20 flex items-center justify-center">
                  <HelpCircle className="w-8 h-8" />
                </div>
                <div className="max-w-xs mx-auto">
                  <p className="font-bold uppercase tracking-widest text-[10px] mb-2">Ready for Simulation</p>
                  <p className="text-[11px] font-medium leading-relaxed">Ask a question above to see how changing your code would impact its execution trace.</p>
                </div>
              </div>
            )}
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
