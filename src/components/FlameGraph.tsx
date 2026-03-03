'use client';

import React, { useMemo } from 'react';
import { RuntimeState } from '@/lib/simulator';
import { cn } from '@/lib/utils';

interface FlameGraphProps {
  trace: RuntimeState[];
  currentStepIndex: number;
  onSeek: (step: number) => void;
}

export function FlameGraph({ trace, currentStepIndex, onSeek }: FlameGraphProps) {
  // Determine max depth for scaling
  const maxDepth = useMemo(() => {
    return Math.max(...trace.map((step) => step.callStack.length), 1);
  }, [trace]);

  // Generate color based on function name
  const getFuncColor = (name: string, isActive: boolean) => {
    const colors = [
      { bg: 'bg-primary/40', border: 'border-primary/60', text: 'text-primary', active: 'bg-primary shadow-[0_-4px_15px_rgba(94,154,255,0.4)]' },
      { bg: 'bg-secondary/40', border: 'border-secondary/60', text: 'text-secondary', active: 'bg-secondary shadow-[0_-4px_15px_rgba(127,117,240,0.4)]' },
      { bg: 'bg-amber-500/40', border: 'border-amber-500/60', text: 'text-amber-500', active: 'bg-amber-500 shadow-[0_-4px_15px_rgba(245,158,11,0.4)]' },
      { bg: 'bg-emerald-500/40', border: 'border-emerald-500/60', text: 'text-emerald-500', active: 'bg-emerald-500 shadow-[0_-4px_15px_rgba(16,185,129,0.4)]' },
      { bg: 'bg-purple-500/40', border: 'border-purple-500/60', text: 'text-purple-500', active: 'bg-purple-500 shadow-[0_-4px_15px_rgba(168,85,247,0.4)]' },
      { bg: 'bg-rose-500/40', border: 'border-rose-500/60', text: 'text-rose-500', active: 'bg-rose-500 shadow-[0_-4px_15_rgba(244,63,94,0.4)]' },
    ];
    let hash = 0;
    for (let i = 0; i < name.length; i++) {
      hash = name.charCodeAt(i) + ((hash << 5) - hash);
    }
    const color = colors[Math.abs(hash) % colors.length];
    return isActive ? color.active : `${color.bg} ${color.border}`;
  };

  if (trace.length === 0) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-muted-foreground/30 text-xs italic border-2 border-dashed rounded-xl border-muted/20">
        Run code to see stack heatmap
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col gap-2">
      <div className="flex-1 relative overflow-x-auto scrollbar-hide flex items-end gap-1.5 min-h-[120px] pb-1 px-1">
        {trace.map((step, stepIdx) => (
          <div
            key={stepIdx}
            onClick={() => onSeek(stepIdx)}
            className={cn(
              "flex-1 min-w-[16px] flex flex-col-reverse cursor-pointer transition-all hover:opacity-100",
              currentStepIndex === stepIdx ? "opacity-100" : "opacity-30"
            )}
            style={{ height: '100%' }}
          >
            {step.callStack.map((frame, depthIdx) => {
              const isTopFrame = depthIdx === step.callStack.length - 1;
              return (
                <div
                  key={depthIdx}
                  className={cn(
                    "w-full border-t border-x transition-all relative group mb-[-1px]",
                    isTopFrame ? "rounded-t-[18px]" : "rounded-none",
                    getFuncColor(frame, currentStepIndex === stepIdx),
                    currentStepIndex === stepIdx && "z-10"
                  )}
                  style={{ 
                    height: `${100 / (maxDepth + 1)}%`,
                  }}
                >
                  {/* Tooltip on hover */}
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-popover text-[10px] font-bold rounded border shadow-xl opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap z-50 transition-opacity">
                    {frame} (Step {stepIdx + 1})
                  </div>
                </div>
              );
            })}
          </div>
        ))}
      </div>
      
      <div className="flex items-center justify-between text-[9px] font-black uppercase tracking-widest text-muted-foreground/40 mt-1 px-1">
        <span>Timeline Start</span>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-primary/40" />
          <span>Execution Path</span>
        </div>
        <span>End</span>
      </div>
    </div>
  );
}
