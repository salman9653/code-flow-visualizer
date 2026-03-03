'use client';

import React from 'react';
import { RuntimeState } from '@/lib/simulator';
import { cn } from '@/lib/utils';
import { Globe, Server, ArrowRight, ArrowLeft } from 'lucide-react';

interface NetworkSimulatorProps {
  currentStep: RuntimeState | null;
}

export function NetworkSimulator({ currentStep }: NetworkSimulatorProps) {
  const requests = currentStep?.network || [];

  if (requests.length === 0) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-muted-foreground/30 text-xs italic border-2 border-dashed rounded-xl border-muted/20">
        No active network requests
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col gap-6">
      <div className="flex-1 flex flex-col gap-4">
        {requests.map((req) => (
          <div key={req.id} className="relative flex items-center justify-between px-6 py-8 bg-muted/20 rounded-2xl border border-border/50">
            {/* Client Node */}
            <div className="flex flex-col items-center gap-2 z-10">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary border border-primary/20 shadow-lg shadow-primary/10">
                <Globe className="w-6 h-6" />
              </div>
              <span className="text-[10px] font-black uppercase tracking-tighter opacity-40">Client</span>
            </div>

            {/* Path & Animation */}
            <div className="flex-1 px-8 relative h-1 bg-muted/30 rounded-full mx-4 overflow-hidden">
              <div 
                className={cn(
                  "absolute inset-0 js-flow-gradient transition-all duration-500",
                  req.status === 'pending' ? "animate-pulse" : ""
                )}
                style={{ width: `${req.progress}%` }}
              />
              
              {/* Animated Request Packet */}
              {req.status !== 'completed' && (
                <div 
                  className={cn(
                    "absolute top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full shadow-[0_0_15px_rgba(255,255,255,0.8)]",
                    req.status === 'pending' ? "animate-[move-right_2s_linear_infinite]" : "animate-[move-left_2s_linear_infinite]"
                  )}
                  style={{ left: `${req.progress}%` }}
                />
              )}
            </div>

            {/* Server Node */}
            <div className="flex flex-col items-center gap-2 z-10">
              <div className={cn(
                "w-12 h-12 rounded-xl flex items-center justify-center transition-colors duration-500",
                req.status === 'completed' ? "bg-emerald-500/20 text-emerald-500 border-emerald-500/20" : "bg-muted/30 text-muted-foreground border-white/5"
              )}>
                <Server className="w-6 h-6" />
              </div>
              <span className="text-[10px] font-black uppercase tracking-tighter opacity-40">Server</span>
            </div>

            {/* Label Overlay */}
            <div className="absolute top-2 left-1/2 -translate-x-1/2">
               <div className="px-3 py-1 bg-background border rounded-full text-[9px] font-bold flex items-center gap-2 shadow-sm">
                  <span className="text-secondary">{req.method}</span>
                  <span className="opacity-30">|</span>
                  <span className="text-foreground/60">{req.url}</span>
               </div>
            </div>

            {/* Status Overlay */}
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2">
               <span className={cn(
                 "text-[8px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full",
                 req.status === 'pending' ? "bg-amber-500/10 text-amber-500" :
                 req.status === 'resolving' ? "bg-primary/10 text-primary" : "bg-emerald-500/10 text-emerald-500"
               )}>
                 {req.status}
               </span>
            </div>
          </div>
        ))}
      </div>

      <style jsx global>{`
        @keyframes move-right {
          0% { left: 0%; opacity: 0; }
          20% { opacity: 1; }
          80% { opacity: 1; }
          100% { left: 100%; opacity: 0; }
        }
        @keyframes move-left {
          0% { left: 100%; opacity: 0; }
          20% { opacity: 1; }
          80% { opacity: 1; }
          100% { left: 0%; opacity: 0; }
        }
      `}</style>
    </div>
  );
}
