import React from 'react';
import { Button } from '@/components/ui/button';
import { 
  ChevronLeft, 
  ChevronRight, 
  Play, 
  Pause, 
  RotateCcw, 
  Sparkles,
  Zap
} from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface ExecutionControlsProps {
  currentStep: number;
  totalSteps: number;
  onPrev: () => void;
  onNext: () => void;
  onReset: () => void;
  onRun: () => void;
  isExecuting: boolean;
  onExplain: () => void;
  onExplainCode: () => void;
  isExplaining?: boolean;
  isAutoplaying: boolean;
  onToggleAutoplay: () => void;
  playbackSpeed: number;
  onSpeedChange: (speed: string) => void;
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
  onExplainCode,
  isExplaining,
  isAutoplaying,
  onToggleAutoplay,
  playbackSpeed,
  onSpeedChange
}: ExecutionControlsProps) {
  const progress = totalSteps > 0 ? (currentStep / (totalSteps - 1)) * 100 : 0;

  return (
    <footer className="fixed bottom-0 left-0 right-0 z-50 p-4 pointer-events-none">
      <div className="max-w-5xl mx-auto bg-background/90 backdrop-blur-xl border border-border/50 shadow-2xl rounded-2xl p-4 flex flex-col gap-4 pointer-events-auto">
        {/* Progress Bar */}
        <div className="w-full bg-muted/30 h-1.5 rounded-full overflow-hidden">
          <div 
            className="h-full js-flow-gradient transition-all duration-300 ease-out" 
            style={{ width: `${progress}%` }}
          />
        </div>
        
        <div className="flex items-center justify-between gap-4">
          {/* Left Actions */}
          <div className="flex items-center gap-2">
            <Button 
              variant="outline" 
              size="icon" 
              onClick={onReset}
              className="rounded-xl h-9 w-9"
              title="Reset (R)"
            >
              <RotateCcw className="w-4 h-4" />
            </Button>
            <div className="h-4 w-px bg-border mx-1" />
            <Button 
              variant="secondary" 
              size="sm"
              onClick={onExplain}
              disabled={isExplaining || !isExecuting}
              className="gap-2 rounded-xl h-9 text-xs"
            >
              <Sparkles className={cn("w-3.5 h-3.5", isExplaining && "animate-pulse")} />
              Step Detail
            </Button>
            <Button 
              variant="ghost" 
              size="sm"
              onClick={onExplainCode}
              className="gap-2 rounded-xl h-9 text-xs text-primary"
            >
              <Zap className="w-3.5 h-3.5" />
              AI Explain Code
            </Button>
          </div>

          {/* Center Playback Controls */}
          <div className="flex items-center gap-3">
            <Button 
              variant="ghost" 
              size="icon" 
              disabled={currentStep <= 0} 
              onClick={onPrev}
              className="rounded-xl h-9 w-9"
              title="Previous (Left Arrow)"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>
            
            <Button
              variant="outline"
              size="icon"
              onClick={onToggleAutoplay}
              disabled={!isExecuting || currentStep >= totalSteps - 1}
              className={cn(
                "rounded-full w-10 h-10 border-2",
                isAutoplaying ? "border-primary text-primary" : "border-muted"
              )}
              title="Autoplay (Space)"
            >
              {isAutoplaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-0.5" />}
            </Button>

            <Button 
              variant="ghost" 
              size="icon" 
              disabled={currentStep >= totalSteps - 1} 
              onClick={onNext}
              className="rounded-xl h-9 w-9"
              title="Next (Right Arrow)"
            >
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>

          {/* Right Speed & Run Controls */}
          <div className="flex items-center gap-3">
            <div className="flex flex-col items-end mr-2">
              <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest mb-1">Speed</span>
              <Select value={playbackSpeed.toString()} onValueChange={onSpeedChange}>
                <SelectTrigger className="w-20 h-8 rounded-lg text-xs">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="2">0.5x</SelectItem>
                  <SelectItem value="1">1x</SelectItem>
                  <SelectItem value="0.5">2x</SelectItem>
                  <SelectItem value="0.2">5x</SelectItem>
                  <SelectItem value="0.1">10x</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Button 
              onClick={onRun}
              className="js-flow-gradient text-white font-bold gap-2 px-6 h-10 rounded-xl hover:opacity-90 transition-opacity shadow-lg shadow-primary/20"
            >
              <Play className="w-4 h-4 fill-current" />
              RUN <span className="text-[10px] opacity-70">(Enter)</span>
            </Button>
          </div>
        </div>

        {/* Keyboard Shortcuts Hint */}
        <div className="flex items-center justify-center gap-6 pt-1">
          <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground uppercase tracking-wider">
            <kbd className="px-1.5 py-0.5 rounded bg-muted/50 border border-border/50 text-foreground font-sans">Enter</kbd> Run
          </div>
          <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground uppercase tracking-wider">
            <kbd className="px-1.5 py-0.5 rounded bg-muted/50 border border-border/50 text-foreground font-sans">Space</kbd> Pause/Play
          </div>
          <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground uppercase tracking-wider">
            <kbd className="px-1.5 py-0.5 rounded bg-muted/50 border border-border/50 text-foreground font-sans">← →</kbd> Step
          </div>
          <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground uppercase tracking-wider">
            <kbd className="px-1.5 py-0.5 rounded bg-muted/50 border border-border/50 text-foreground font-sans">R</kbd> Reset
          </div>
        </div>
      </div>
    </footer>
  );
}
