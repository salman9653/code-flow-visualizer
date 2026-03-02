import React from 'react';
import { cn } from '@/lib/utils';

interface VisualizerPanelProps {
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  badge?: string;
  badgeVariant?: 'primary' | 'secondary';
  headerExtra?: React.ReactNode;
}

export function VisualizerPanel({ 
  title, 
  icon, 
  children, 
  className, 
  badge, 
  badgeVariant = 'primary',
  headerExtra 
}: VisualizerPanelProps) {
  return (
    <div className={cn("bg-card border rounded-xl overflow-hidden flex flex-col shadow-sm transition-all duration-300", className)}>
      <div className="flex items-center justify-between px-4 py-3 border-b bg-muted/30">
        <div className="flex items-center gap-2">
          <span className="text-primary">{icon}</span>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">{title}</h3>
        </div>
        <div className="flex items-center gap-2">
          {headerExtra}
          {badge && (
            <span className={cn(
              "text-[10px] font-bold px-2 py-0.5 rounded-full uppercase",
              badgeVariant === 'primary' ? "bg-primary/20 text-primary" : "bg-secondary/20 text-secondary"
            )}>
              {badge}
            </span>
          )}
        </div>
      </div>
      <div className="flex-1 p-4 overflow-y-auto scrollbar-hide">
        {children}
      </div>
    </div>
  );
}
