import React from 'react';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight, Play, RotateCcw, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ExecutionControlsProps {
  currentStep: number;
  totalSteps: number;
  onPrev: () => void;
  onNext: () => void;
  onReset: () => void;
  onRun: () => void;
  isExecuting: boolean;
  onExplain: () => void;
  isExplaining?: boolean;
}

export function ExecutionControls({
  currentStep,
  totalSteps,
  onPrev,
  onNext,
  onReset,
  onRun,
  isExecuting,
  onExplain,
  isExplaining
}: ExecutionControlsProps) {
  const progress = totalSteps > 0 ? (currentStep / (totalSteps - 1)) * 100 : 0;

  return (
    <footer className="fixed bottom-0 left-0 right-0 z-50 p-4 pointer-events-none">
      <div className="max-w-4xl mx-auto bg-background/80 backdrop-blur-xl border border-border/50 shadow-2xl rounded-2xl p-4 flex flex-col gap-4 pointer-events-auto">
        <div className="w-full bg-muted/30 h-1.5 rounded-full overflow-hidden">
          <div 
            className="h-full js-flow-gradient transition-all duration-500 ease-out" 
            style={{ width: `${progress}%` }}
          />
        </div>
        
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Button 
              variant="outline" 
              size="icon" 
              onClick={onReset}
              className="rounded-xl"
              title="Reset"
            >
              <RotateCcw className="w-4 h-4" />
            </Button>
            <div className="h-4 w-px bg-border mx-1" />
            <Button 
              variant="secondary" 
              size="sm"
              onClick={onExplain}
              disabled={isExplaining || !isExecuting}
              className="gap-2 rounded-xl"
            >
              <Sparkles className={cn("w-4 h-4", isExplaining && "animate-pulse")} />
              {isExplaining ? 'Thinking...' : 'AI Explain'}
            </Button>
          </div>

          <div className="flex items-center gap-3">
            <Button 
              variant="ghost" 
              size="icon" 
              disabled={currentStep <= 0} 
              onClick={onPrev}
              className="rounded-xl"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>
            
            <div className="px-4 py-1.5 bg-muted/50 rounded-lg text-xs font-medium min-w-[100px] text-center">
              Step {currentStep + 1} / {totalSteps || 1}
            </div>

            <Button 
              variant="ghost" 
              size="icon" 
              disabled={currentStep >= totalSteps - 1} 
              onClick={onNext}
              className="rounded-xl"
            >
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>

          <Button 
            onClick={onRun}
            className="js-flow-gradient text-white font-semibold gap-2 px-8 rounded-xl hover:opacity-90 transition-opacity"
          >
            <Play className="w-4 h-4 fill-current" />
            Run Snippet
          </Button>
        </div>
      </div>
    </footer>
  );
}
