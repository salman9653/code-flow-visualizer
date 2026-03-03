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
        {/* Interactive Progress Bar */}
        <div className="h-2 flex items-center">
          <div 
            ref={progressRef}
            onClick={handleProgressClick}
            className="group relative w-full h-1 bg-muted/30 rounded-full cursor-pointer overflow-hidden transition-all duration-200 hover:h-2"
          >
            <div 
              className="absolute top-0 left-0 h-full js-flow-gradient transition-all duration-300 ease-out shadow-[0_0_15px_rgba(94,154,255,0.6)] z-10" 
              style={{ width: `${progress}%` }}
            />
            <div className="absolute inset-0 animate-progress-stripes opacity-10 z-0" />
          </div>
        </div>
        
        <div className="flex items-center">
          {/* LEFT: Run Actions */}
          <div className="flex-1 flex items-center justify-start gap-3">
            <Button 
              onClick={onRun}
              className="run-gradient text-white font-bold gap-2 px-6 h-10 rounded-xl transition-all hover:scale-[1.02] active:scale-95 shadow-lg shadow-emerald-500/20 border-none group"
            >
              <Play className="w-4 h-4 fill-current group-hover:animate-pulse" />
              RUN <span className="text-[9px] opacity-60 font-medium hidden sm:inline-block ml-1 px-1.5 py-0.5 bg-black/10 rounded uppercase">Enter</span>
            </Button>
            
            <Button 
              variant="outline" 
              size="icon" 
              onClick={onReset}
              className="rounded-xl h-10 w-10 hover:bg-muted/50 border-muted-foreground/10"
              title="Reset (R)"
            >
              <RotateCcw className="w-4 h-4 text-muted-foreground" />
            </Button>
          </div>

          {/* CENTER: Playback Controls (Strictly centered) */}
          <div className="flex items-center gap-3 bg-muted/20 px-4 py-1.5 rounded-2xl border border-border/40 shadow-inner">
            <Button 
              variant="ghost" 
              size="icon" 
              disabled={currentStep <= 0} 
              onClick={onPrev}
              className="rounded-lg h-8 w-8 hover:bg-background/50"
              title="Previous (Left Arrow)"
            >
              <ChevronLeft className="w-4 h-4" />
            </Button>
            
            <div className="flex items-center gap-1 min-w-[3.5rem] justify-center text-[11px] font-code font-bold tabular-nums text-muted-foreground tracking-tight">
              {currentStep + 1} <span className="opacity-30">/</span> {totalSteps || 0}
            </div>

            <Button
              variant="outline"
              size="icon"
              onClick={onToggleAutoplay}
              disabled={!isExecuting || (totalSteps > 0 && currentStep >= totalSteps - 1)}
              className={cn(
                "rounded-full w-10 h-10 border-2 transition-all duration-300",
                isAutoplaying && !isNarrating
                  ? "border-primary bg-primary/10 text-primary shadow-[0_0_15px_rgba(94,154,255,0.3)]" 
                  : "border-muted-foreground/20 text-muted-foreground hover:border-primary/50"
              )}
              title="Autoplay (Space)"
            >
              {isAutoplaying && !isNarrating ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 ml-0.5 fill-current" />}
            </Button>

            <Button 
              variant="ghost" 
              size="icon" 
              disabled={totalSteps === 0 || currentStep >= totalSteps - 1} 
              onClick={onNext}
              className="rounded-lg h-8 w-8 hover:bg-background/50"
              title="Next (Right Arrow)"
            >
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>

          {/* RIGHT: Speed & AI Actions */}
          <div className="flex-1 flex items-center justify-end gap-3">
            <div className="flex items-center gap-2 pr-4 border-r border-border/50">
              <span className="text-[9px] text-muted-foreground uppercase font-black tracking-widest">Speed</span>
              <Select value={playbackSpeed.toString()} onValueChange={onSpeedChange}>
                <SelectTrigger className="w-20 h-9 rounded-xl bg-muted/20 border-border/40 text-[10px] font-bold hover:bg-muted/30 transition-colors">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="rounded-xl border-border/40">
                  <SelectItem value="2" className="text-xs">🐢 0.5x</SelectItem>
                  <SelectItem value="1" className="text-xs">⚡ 1x</SelectItem>
                  <SelectItem value="0.5" className="text-xs">🚀 2x</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Button 
              variant="outline"
              onClick={onWhatIf}
              className="h-10 px-4 rounded-xl font-bold gap-2 border-primary/30 text-primary hover:bg-primary/5 text-xs"
            >
              <HelpCircle className="w-4 h-4" />
              WHAT IF?
            </Button>

            <Button 
              onClick={onToggleNarration}
              className={cn(
                "h-10 px-4 rounded-xl font-bold gap-2 transition-all shadow-lg border-none group text-xs",
                isNarrating 
                  ? "bg-secondary text-white shadow-secondary/20" 
                  : "bg-muted/20 text-muted-foreground hover:bg-muted/30"
              )}
            >
              <Mic2 className={cn("w-4 h-4", isNarrating && "animate-pulse")} />
              NARRATION
            </Button>

            <Button 
              onClick={onExplainCode}
              className="js-flow-gradient text-white font-bold gap-2 px-6 h-10 rounded-xl hover:scale-[1.02] active:scale-95 transition-all shadow-xl shadow-primary/20 border-none relative group text-xs"
            >
              <Zap className="w-4 h-4 fill-current group-hover:animate-bounce" />
              AI EXPLAIN
            </Button>
          </div>
        </div>

        {/* Keyboard Shortcuts Hint */}
        <div className="flex items-center justify-center gap-6 pt-1 opacity-50 hover:opacity-100 transition-opacity">
          <div className="flex items-center gap-2 text-[9px] text-muted-foreground uppercase tracking-widest font-black">
            <Keyboard className="w-3 h-3" /> Shortcuts:
          </div>
          <div className="flex gap-4">
            {[
              { key: 'ENTER', label: 'Run' },
              { key: 'SPACE', label: 'Play' },
              { key: 'R', label: 'Reset' },
              { key: '←', label: 'Prev' },
              { key: '→', label: 'Next' },
            ].map((shortcut) => (
              <div key={shortcut.key} className="flex items-center gap-1.5 text-[9px] text-muted-foreground font-black uppercase tracking-tighter">
                <kbd className="px-1.5 py-0.5 rounded bg-muted/80 border border-border/50 text-foreground font-sans shadow-sm">{shortcut.key}</kbd> 
                <span>{shortcut.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
