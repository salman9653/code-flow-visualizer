"use client";

import React, { useState, useEffect } from 'react';
import { 
  Layers, 
  Globe, 
  ListOrdered, 
  Zap, 
  Terminal, 
  Code2, 
  Info,
  CirclePlay,
  Moon,
  Sun,
  Monitor,
  Menu,
  RotateCcw,
  Sparkles
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { VisualizerPanel } from '@/components/VisualizerPanel';
import { ExecutionControls } from '@/components/ExecutionControls';
import { generateTrace, RuntimeState, DEFAULT_SNIPPET } from '@/lib/simulator';
import { explainJsRuntimeStep } from '@/ai/flows/explain-js-runtime-step';
import { cn } from '@/lib/utils';
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';

export default function JsEventFlow() {
  const [code, setCode] = useState(DEFAULT_SNIPPET);
  const [trace, setTrace] = useState<RuntimeState[]>([]);
  const [currentStepIndex, setCurrentStepIndex] = useState(-1);
  const [isExplaining, setIsExplaining] = useState(false);
  const [aiExplanation, setAiExplanation] = useState<string | null>(null);
  const [theme, setTheme] = useState<'dark' | 'light' | 'system'>('dark');

  const currentStep = trace[currentStepIndex] || null;

  const handleRun = () => {
    const newTrace = generateTrace(code);
    setTrace(newTrace);
    setCurrentStepIndex(0);
    setAiExplanation(null);
  };

  const handleNext = () => {
    if (currentStepIndex < trace.length - 1) {
      setCurrentStepIndex(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentStepIndex > 0) {
      setCurrentStepIndex(prev => prev - 1);
    }
  };

  const handleReset = () => {
    setTrace([]);
    setCurrentStepIndex(-1);
    setAiExplanation(null);
  };

  const handleExplain = async () => {
    if (!currentStep) return;
    setIsExplaining(true);
    try {
      const result = await explainJsRuntimeStep({
        codeSnippet: code,
        currentLineNumber: currentStep.lineNumber,
        currentLineContent: currentStep.lineContent,
        callStackState: currentStep.callStack.join(' -> ') || 'Empty',
        webApiState: currentStep.webApis.map(w => w.label).join(', ') || 'None',
        taskQueueState: `[${currentStep.taskQueue.join(', ')}]`,
        microtaskQueueState: `[${currentStep.microtaskQueue.join(', ')}]`,
        eventLoopDescription: currentStep.eventLoopStatus,
        consoleOutput: currentStep.console.join('\n'),
        previousExplanation: aiExplanation || undefined
      });
      setAiExplanation(result.explanation);
    } catch (error) {
      console.error(error);
    } finally {
      setIsExplaining(false);
    }
  };

  // Sync theme
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else if (theme === 'light') {
      root.classList.remove('dark');
    } else {
      const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      root.classList.toggle('dark', systemDark);
    }
  }, [theme]);

  return (
    <div className="min-h-screen bg-background flex flex-col pb-32">
      {/* Header */}
      <header className="border-b px-6 py-4 flex items-center justify-between sticky top-0 z-40 bg-background/80 backdrop-blur-md">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 js-flow-gradient rounded-lg flex items-center justify-center text-white">
            <Zap className="w-5 h-5 fill-current" />
          </div>
          <h1 className="text-xl font-bold tracking-tight">JS <span className="text-primary">EventFlow</span></h1>
        </div>

        <div className="flex items-center gap-4">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="rounded-full">
                {theme === 'dark' ? <Moon className="w-5 h-5" /> : theme === 'light' ? <Sun className="w-5 h-5" /> : <Monitor className="w-5 h-5" />}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => setTheme('light')}>Light</DropdownMenuItem>
              <DropdownMenuItem onClick={() => setTheme('dark')}>Dark</DropdownMenuItem>
              <DropdownMenuItem onClick={() => setTheme('system')}>System</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <Button variant="outline" size="icon" className="md:hidden">
            <Menu className="w-5 h-5" />
          </Button>
        </div>
      </header>

      <main className="flex-1 container max-w-[1600px] mx-auto p-4 md:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Code Editor */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          <VisualizerPanel title="Code Editor" icon={<Code2 className="w-4 h-4" />} className="flex-1 min-h-[400px]">
            <div className="relative h-full flex flex-col font-code">
              <div className="absolute left-0 top-0 bottom-0 w-8 flex flex-col items-center pt-2 text-muted-foreground/40 border-r text-[12px] bg-muted/20">
                {code.split('\n').map((_, i) => (
                  <div key={i} className={cn("leading-6", currentStep?.lineNumber === i + 1 && "text-primary font-bold")}>
                    {i + 1}
                  </div>
                ))}
              </div>
              <textarea
                className="w-full h-full bg-transparent border-none focus:ring-0 pl-12 pt-2 leading-6 resize-none scrollbar-hide text-sm outline-none"
                spellCheck={false}
                value={code}
                onChange={(e) => setCode(e.target.value)}
              />
              {currentStep && (
                <div 
                  className="absolute left-0 right-0 bg-primary/10 border-l-2 border-primary pointer-events-none transition-all duration-300"
                  style={{ 
                    top: `${(currentStep.lineNumber - 1) * 24 + 8}px`,
                    height: '24px' 
                  }}
                />
              )}
            </div>
          </VisualizerPanel>

          <VisualizerPanel title="Console" icon={<Terminal className="w-4 h-4" />} className="h-[200px]">
            <div className="space-y-1 font-code text-xs text-emerald-500">
              {currentStep ? (
                currentStep.console.map((log, i) => (
                  <div key={i} className="flex gap-2">
                    <span className="opacity-40">{'>'}</span> {log}
                  </div>
                ))
              ) : (
                <div className="text-muted-foreground italic">Execute code to see output...</div>
              )}
              {currentStep && currentStep.console.length === 0 && (
                <div className="text-muted-foreground italic">Waiting for logs...</div>
              )}
            </div>
          </VisualizerPanel>
        </div>

        {/* Right Column: Visualization Panels */}
        <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Call Stack */}
          <VisualizerPanel 
            title="Call Stack" 
            icon={<Layers className="w-4 h-4" />} 
            badge="LIFO"
            className="h-[300px]"
          >
            <div className="flex flex-col-reverse gap-2 h-full">
              {currentStep?.callStack.map((frame, i) => (
                <div 
                  key={i} 
                  className="bg-primary/10 border border-primary/20 text-primary px-4 py-3 rounded-lg text-sm font-semibold flex items-center justify-between animate-in slide-in-from-bottom-2 duration-300"
                >
                  {frame}
                  {i === currentStep.callStack.length - 1 && <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />}
                </div>
              ))}
              {(!currentStep || currentStep.callStack.length === 0) && (
                <div className="flex-1 flex flex-col items-center justify-center text-muted-foreground text-sm border-2 border-dashed rounded-xl border-muted">
                  <Layers className="w-8 h-8 opacity-20 mb-2" />
                  Stack Empty
                </div>
              )}
            </div>
          </VisualizerPanel>

          {/* Web APIs */}
          <VisualizerPanel 
            title="Web APIs" 
            icon={<Globe className="w-4 h-4" />}
            badge="Browser"
            className="h-[300px]"
          >
            <div className="grid grid-cols-1 gap-2">
              {currentStep?.webApis.map((api) => (
                <div 
                  key={api.id} 
                  className="bg-secondary/10 border border-secondary/20 text-secondary px-4 py-3 rounded-lg text-sm font-semibold animate-in zoom-in-95 duration-300"
                >
                  {api.label}
                </div>
              ))}
              {(!currentStep || currentStep.webApis.length === 0) && (
                <div className="h-[200px] flex flex-col items-center justify-center text-muted-foreground text-sm border-2 border-dashed rounded-xl border-muted">
                  <Globe className="w-8 h-8 opacity-20 mb-2" />
                  No Active APIs
                </div>
              )}
            </div>
          </VisualizerPanel>

          {/* Microtask Queue */}
          <VisualizerPanel 
            title="Microtask Queue" 
            icon={<Zap className="w-4 h-4" />} 
            badge="High Priority"
            className="h-[250px]"
          >
            <div className="flex gap-2 overflow-x-auto scrollbar-hide">
              {currentStep?.microtaskQueue.map((task, i) => (
                <div 
                  key={i} 
                  className="bg-amber-500/10 border border-amber-500/20 text-amber-500 px-4 py-2 rounded-lg text-xs font-bold whitespace-nowrap animate-in fade-in slide-in-from-left-4 duration-300"
                >
                  {task}
                </div>
              ))}
              {(!currentStep || currentStep.microtaskQueue.length === 0) && (
                <div className="flex-1 flex flex-col items-center justify-center text-muted-foreground text-sm border-2 border-dashed rounded-xl border-muted">
                  <Zap className="w-8 h-8 opacity-20 mb-2" />
                  Queue Empty
                </div>
              )}
            </div>
          </VisualizerPanel>

          {/* Task Queue */}
          <VisualizerPanel 
            title="Task Queue" 
            icon={<ListOrdered className="w-4 h-4" />} 
            badge="Macrotasks"
            className="h-[250px]"
          >
            <div className="flex gap-2 overflow-x-auto scrollbar-hide">
              {currentStep?.taskQueue.map((task, i) => (
                <div 
                  key={i} 
                  className="bg-purple-500/10 border border-purple-500/20 text-purple-500 px-4 py-2 rounded-lg text-xs font-bold whitespace-nowrap animate-in fade-in slide-in-from-left-4 duration-300"
                >
                  {task}
                </div>
              ))}
              {(!currentStep || currentStep.taskQueue.length === 0) && (
                <div className="flex-1 flex flex-col items-center justify-center text-muted-foreground text-sm border-2 border-dashed rounded-xl border-muted">
                  <ListOrdered className="w-8 h-8 opacity-20 mb-2" />
                  Queue Empty
                </div>
              )}
            </div>
          </VisualizerPanel>

          {/* Event Loop & AI Info */}
          <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-3 gap-6">
            <VisualizerPanel title="Event Loop" icon={<RotateCcw className="w-4 h-4" />} className="h-[250px]">
              <div className="h-full flex flex-col items-center justify-center">
                <div className="relative w-24 h-24 mb-4">
                  <div className={cn(
                    "absolute inset-0 border-4 border-dashed rounded-full border-primary/30",
                    currentStep?.eventLoopStatus !== 'Idle' && "animate-spin duration-[3s]"
                  )} />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <CirclePlay className={cn(
                      "w-10 h-10 text-primary transition-all duration-500",
                      currentStep?.eventLoopStatus !== 'Idle' ? "opacity-100 scale-110" : "opacity-40 scale-100"
                    )} />
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-sm font-bold text-primary mb-1 uppercase tracking-tighter">
                    {currentStep?.eventLoopStatus || 'Ready'}
                  </div>
                  <div className="text-[10px] text-muted-foreground max-w-[150px] leading-tight">
                    Checking for pending tasks and microtasks...
                  </div>
                </div>
              </div>
            </VisualizerPanel>

            <VisualizerPanel 
              title="Step Explanation" 
              icon={<Info className="w-4 h-4" />} 
              className="md:col-span-2 h-[250px]"
            >
              <div className="flex flex-col gap-4 h-full">
                <div className="flex-1 overflow-y-auto pr-2 scrollbar-hide">
                  {aiExplanation ? (
                    <div className="text-sm text-foreground leading-relaxed animate-in fade-in duration-700 whitespace-pre-wrap">
                      {aiExplanation}
                    </div>
                  ) : (
                    <div className="text-sm text-muted-foreground italic h-full flex flex-col items-center justify-center text-center">
                      <Sparkles className="w-6 h-6 mb-2 opacity-20" />
                      {currentStep 
                        ? currentStep.description 
                        : "Execution details will appear here. Click 'AI Explain' for a deep dive into the runtime logic."}
                    </div>
                  )}
                </div>
                {currentStep && !aiExplanation && (
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    onClick={handleExplain} 
                    className="self-start text-xs text-primary gap-1"
                  >
                    <Sparkles className="w-3 h-3" />
                    Deep AI Dive
                  </Button>
                )}
              </div>
            </VisualizerPanel>
          </div>
        </div>
      </main>

      {/* Execution Controls */}
      <ExecutionControls 
        currentStep={currentStepIndex}
        totalSteps={trace.length}
        onPrev={handlePrev}
        onNext={handleNext}
        onReset={handleReset}
        onRun={handleRun}
        isExecuting={currentStepIndex !== -1}
        onExplain={handleExplain}
        isExplaining={isExplaining}
      />
    </div>
  );
}
