import React, { useRef } from 'react';
import { Button } from '@/components/ui/button';
import { 
  ChevronLeft, 
  ChevronRight, 
  Play, 
  Pause, 
  RotateCcw, 
  Zap,
  Keyboard,
  Mic2,
  HelpCircle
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
  onSeek: (step: number) => void;
  isExecuting: boolean;
  onExplainCode: () => void;
  onWhatIf?: () => void;
  isAutoplaying: boolean;
  onToggleAutoplay: () => void;
  playbackSpeed: number;
  onSpeedChange: (speed: string) => void;
  isNarrating?: boolean;
  onToggleNarration?: () => void;
}

export function ExecutionControls({
  currentStep,
  totalSteps,
  onPrev,
  onNext,
  onReset,
  onRun,
  onSeek,
  isExecuting,
  onExplainCode,
  onWhatIf,
  isAutoplaying,
  onToggleAutoplay,
  playbackSpeed,
  onSpeedChange,
  isNarrating,
  onToggleNarration
}: ExecutionControlsProps) {
  const progressRef = useRef<HTMLDivElement>(null);
  const progress = totalSteps > 1 ? (currentStep / (totalSteps - 1)) * 100 : 0;

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!progressRef.current || totalSteps <= 1) return;
    const rect = progressRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = Math.max(0, Math.min(1, x / rect.width));
    const step = Math.round(percentage * (totalSteps - 1));
    onSeek(step);
  };

  return (
    <footer className="shrink-0 p-4 border-t bg-background/95 backdrop-blur-md z-40">
      <div className="max-w-[1800px] mx-auto bg-card/50 border border-border/50 shadow-2xl rounded-2xl p-4 flex flex-col gap-4">
        {/* Interactive Progress Bar Container - Wrapped for stable height */}
        <div className="h-4 flex items-center">
          <div 
            ref={progressRef}
            onClick={handleProgressClick}
            className="group relative w-full h-1.5 bg-muted/30 rounded-full cursor-pointer overflow-hidden transition-all duration-200 hover:h-3"
          >
            <div 
              className="absolute top-0 left-0 h-full js-flow-gradient transition-all duration-300 ease-out shadow-[0_0_15px_rgba(94,154,255,0.6)] z-10" 
              style={{ width: `${progress}%` }}
            />
            {/* Subtle glow effect */}
            <div className="absolute inset-0 animate-progress-stripes opacity-10 z-0" />
            
            {/* Hover indicator */}
            <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
        </div>
        
        <div className="flex items-center justify-between gap-6">
          {/* LEFT: Run Actions */}
          <div className="flex items-center gap-3">
            <Button 
              onClick={onRun}
              className="run-gradient text-white font-bold gap-2 px-8 h-11 rounded-xl transition-all hover:scale-[1.02] active:scale-95 shadow-lg shadow-emerald-500/20 border-none group"
            >
              <Play className="w-4 h-4 fill-current group-hover:animate-pulse" />
              RUN <span className="text-[10px] opacity-60 font-medium hidden sm:inline-block ml-1 px-1.5 py-0.5 bg-black/10 rounded">ENTER</span>
            </Button>
            
            <Button 
              variant="outline" 
              size="icon" 
              onClick={onReset}
              className="rounded-xl h-11 w-11 hover:bg-muted/50 border-muted-foreground/10"
              title="Reset (R)"
            >
              <RotateCcw className="w-4 h-4 text-muted-foreground" />
            </Button>
          </div>

          {/* CENTER: Playback Controls */}
          <div className="flex items-center gap-4 bg-muted/20 px-4 py-1.5 rounded-2xl border border-border/40">
            <Button 
              variant="ghost" 
              size="icon" 
              disabled={currentStep <= 0} 
              onClick={onPrev}
              className="rounded-lg h-9 w-9 hover:bg-background/50"
              title="Previous (Left Arrow)"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>
            
            <div className="flex items-center gap-1 min-w-[4rem] justify-center text-xs font-code font-bold tabular-nums text-muted-foreground">
              {currentStep + 1} <span className="opacity-30">/</span> {totalSteps || 0}
            </div>

            <Button
              variant="outline"
              size="icon"
              onClick={onToggleAutoplay}
              disabled={!isExecuting || (totalSteps > 0 && currentStep >= totalSteps - 1)}
              className={cn(
                "rounded-full w-12 h-12 border-2 transition-all duration-300",
                isAutoplaying && !isNarrating
                  ? "border-primary bg-primary/10 text-primary shadow-[0_0_15px_rgba(94,154,255,0.3)]" 
                  : "border-muted-foreground/20 text-muted-foreground hover:border-primary/50"
              )}
              title="Autoplay (Space)"
            >
              {isAutoplaying && !isNarrating ? <Pause className="w-6 h-6 fill-current" /> : <Play className="w-6 h-6 ml-0.5 fill-current" />}
            </Button>

            <Button 
              variant="ghost" 
              size="icon" 
              disabled={totalSteps === 0 || currentStep >= totalSteps - 1} 
              onClick={onNext}
              className="rounded-lg h-9 w-9 hover:bg-background/50"
              title="Next (Right Arrow)"
            >
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>

          {/* RIGHT: Speed & Primary AI Actions */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 pr-4 border-r border-border/50">
              <span className="text-[10px] text-muted-foreground uppercase font-black tracking-widest">Speed</span>
              <Select value={playbackSpeed.toString()} onValueChange={onSpeedChange}>
                <SelectTrigger className="w-24 h-9 rounded-xl bg-muted/20 border-border/40 text-xs font-bold hover:bg-muted/30 transition-colors">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="rounded-xl border-border/40">
                  <SelectItem value="2" className="text-xs">🐢 0.5x</SelectItem>
                  <SelectItem value="1" className="text-xs">⚡ 1x</SelectItem>
                  <SelectItem value="0.5" className="text-xs">🚀 2x</SelectItem>
                  <SelectItem value="0.2" className="text-xs">🔥 5x</SelectItem>
                  <SelectItem value="0.1" className="text-xs">🌌 10x</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Button 
              variant="outline"
              onClick={onWhatIf}
              className="h-11 px-6 rounded-xl font-bold gap-2 border-primary/30 text-primary hover:bg-primary/5"
            >
              <HelpCircle className="w-4 h-4" />
              WHAT IF?
            </Button>

            <Button 
              onClick={onToggleNarration}
              className={cn(
                "h-11 px-6 rounded-xl font-bold gap-2 transition-all shadow-lg border-none group",
                isNarrating 
                  ? "bg-secondary text-white shadow-secondary/20" 
                  : "bg-muted/20 text-muted-foreground hover:bg-muted/30"
              )}
            >
              <Mic2 className={cn("w-4 h-4", isNarrating && "animate-pulse")} />
              AI NARRATION
            </Button>

            <Button 
              onClick={onExplainCode}
              className="js-flow-gradient text-white font-bold gap-2 px-8 h-11 rounded-xl hover:scale-[1.02] active:scale-95 transition-all shadow-xl shadow-primary/20 border-none relative group"
            >
              <Zap className="w-4 h-4 fill-current group-hover:animate-bounce" />
              AI EXPLAIN CODE
            </Button>
          </div>
        </div>

        {/* Keyboard Shortcuts Hint */}
        <div className="flex items-center justify-center gap-8 pt-1 opacity-50 hover:opacity-100 transition-opacity">
          <div className="flex items-center gap-2 text-[10px] text-muted-foreground uppercase tracking-widest font-bold">
            <Keyboard className="w-3 h-3" /> Shortcuts:
          </div>
          <div className="flex gap-6">
            <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
              <kbd className="px-1.5 py-0.5 rounded bg-muted/80 border border-border/50 text-foreground font-sans font-bold shadow-sm">ENTER</kbd> 
              <span className="tracking-tight">Run</span>
            </div>
            <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
              <kbd className="px-1.5 py-0.5 rounded bg-muted/80 border border-border/50 text-foreground font-sans font-bold shadow-sm">SPACE</kbd> 
              <span className="tracking-tight">Play/Pause</span>
            </div>
            <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
              <kbd className="px-1.5 py-0.5 rounded bg-muted/80 border border-border/50 text-foreground font-sans font-bold shadow-sm">R</kbd> 
              <span className="tracking-tight">Reset</span>
            </div>
            <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
              <kbd className="px-1.5 py-0.5 rounded bg-muted/80 border border-border/50 text-foreground font-sans font-bold shadow-sm">←</kbd> 
              <span className="tracking-tight">Previous Step</span>
            </div>
            <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
              <kbd className="px-1.5 py-0.5 rounded bg-muted/80 border border-border/50 text-foreground font-sans font-bold shadow-sm">→</kbd> 
              <span className="tracking-tight">Next Step</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
