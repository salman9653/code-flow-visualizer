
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
  const getFuncColor = (name: string) => {
    const colors = [
      'bg-primary/40 border-primary/60 text-primary',
      'bg-secondary/40 border-secondary/60 text-secondary',
      'bg-amber-500/40 border-amber-500/60 text-amber-500',
      'bg-emerald-500/40 border-emerald-500/60 text-emerald-500',
      'bg-purple-500/40 border-purple-500/60 text-purple-500',
      'bg-rose-500/40 border-rose-500/60 text-rose-500',
    ];
    let hash = 0;
    for (let i = 0; i < name.length; i++) {
      hash = name.charCodeAt(i) + ((hash << 5) - hash);
    }
    return colors[Math.abs(hash) % colors.length];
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
      <div className="flex-1 relative overflow-x-auto scrollbar-hide flex items-end gap-0.5 min-h-[120px]">
        {trace.map((step, stepIdx) => (
          <div
            key={stepIdx}
            onClick={() => onSeek(stepIdx)}
            className={cn(
              "flex-1 min-w-[12px] flex flex-col-reverse cursor-pointer transition-all hover:opacity-100",
              currentStepIndex === stepIdx ? "opacity-100" : "opacity-40"
            )}
            style={{ height: '100%' }}
          >
            {step.callStack.map((frame, depthIdx) => (
              <div
                key={depthIdx}
                className={cn(
                  "w-full border-t border-x rounded-t-sm transition-all relative group",
                  getFuncColor(frame),
                  currentStepIndex === stepIdx && "shadow-[0_0_10px_rgba(94,154,255,0.4)] z-10"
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
            ))}
          </div>
        ))}
      </div>
      
      <div className="flex items-center justify-between text-[9px] font-black uppercase tracking-widest text-muted-foreground/40 mt-1">
        <span>Start</span>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-primary/40" />
          <span>Execution Timeline</span>
        </div>
        <span>End</span>
      </div>
    </div>
  );
}
