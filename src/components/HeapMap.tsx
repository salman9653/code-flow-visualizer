'use client';

import React from 'react';
import { RuntimeState, HeapBlock } from '@/lib/simulator';
import { cn } from '@/lib/utils';
import { 
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface HeapMapProps {
  currentStep: RuntimeState | null;
}

export function HeapMap({ currentStep }: HeapMapProps) {
  // A static heap of 64 blocks for visualization
  const TOTAL_BLOCKS = 64;
  
  // Map simulated heap blocks to visual slots based on address hash
  const getSlotIndex = (address: string) => {
    let hash = 0;
    for (let i = 0; i < address.length; i++) {
      hash = address.charCodeAt(i) + ((hash << 5) - hash);
    }
    return Math.abs(hash) % TOTAL_BLOCKS;
  };

  const occupiedSlots: Record<number, HeapBlock> = {};
  currentStep?.heap.forEach(block => {
    occupiedSlots[getSlotIndex(block.address)] = block;
  });

  const blocks = Array.from({ length: TOTAL_BLOCKS });

  return (
    <div className="h-full flex flex-col gap-4">
      <div className="grid grid-cols-8 gap-1.5 flex-1 min-h-0 overflow-hidden">
        <TooltipProvider delayDuration={0}>
          {blocks.map((_, i) => {
            const block = occupiedSlots[i];
            return (
              <Tooltip key={i}>
                <TooltipTrigger asChild>
                  <div 
                    className={cn(
                      "aspect-square rounded-[4px] border transition-all duration-300 relative group",
                      !block && "bg-muted/10 border-border/20",
                      block?.status === 'active' && "bg-primary/40 border-primary shadow-[inset_0_0_10px_rgba(94,154,255,0.2)] animate-pulse",
                      block?.status === 'freed' && "bg-emerald-500/20 border-emerald-500/40 opacity-40",
                      block?.status === 'leaked' && "bg-destructive/40 border-destructive shadow-[inset_0_0_10px_rgba(239,68,68,0.2)]"
                    )}
                  >
                    {block?.status === 'active' && (
                      <div className="absolute inset-1 bg-primary rounded-sm opacity-50 blur-[2px]" />
                    )}
                  </div>
                </TooltipTrigger>
                <TooltipContent side="top" className="text-[10px] font-code p-2">
                  {block ? (
                    <div className="space-y-1">
                      <div className="flex justify-between gap-4">
                        <span className="opacity-50">Address:</span>
                        <span className="font-bold text-primary">{block.address}</span>
                      </div>
                      <div className="flex justify-between gap-4">
                        <span className="opacity-50">Label:</span>
                        <span>{block.label}</span>
                      </div>
                      <div className="flex justify-between gap-4">
                        <span className="opacity-50">Status:</span>
                        <span className={cn(
                          "font-black uppercase tracking-tighter",
                          block.status === 'active' ? "text-primary" : 
                          block.status === 'freed' ? "text-emerald-500" : "text-destructive"
                        )}>{block.status}</span>
                      </div>
                    </div>
                  ) : (
                    <span className="opacity-50 italic">Memory Slot Available (0x...)</span>
                  )}
                </TooltipContent>
              </Tooltip>
            );
          })}
        </TooltipProvider>
      </div>

      <div className="flex items-center justify-between pt-2 border-t border-border/30">
        <div className="flex gap-4">
          <div className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded bg-primary/40 border border-primary" />
            <span className="text-[9px] uppercase font-bold text-muted-foreground">Active</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded bg-emerald-500/20 border border-emerald-500/40" />
            <span className="text-[9px] uppercase font-bold text-muted-foreground">Freed</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded bg-destructive/40 border border-destructive" />
            <span className="text-[9px] uppercase font-bold text-muted-foreground">Leak</span>
          </div>
        </div>
        <span className="text-[9px] font-black tracking-widest text-muted-foreground/30 uppercase">Heap Map 1024KB</span>
      </div>
    </div>
  );
}
