"use client";

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { 
  Layers, 
  Globe, 
  ListOrdered, 
  Zap, 
  Terminal, 
  Code2, 
  Info,
  Moon,
  Sun,
  Monitor,
  Menu,
  RotateCcw,
  Sparkles,
  ChevronRight
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { VisualizerPanel } from '@/components/VisualizerPanel';
import { ExecutionControls } from '@/components/ExecutionControls';
import { AiCodeExplanationModal } from '@/components/AiCodeExplanationModal';
import { generateTrace, RuntimeState, DEFAULT_SNIPPET } from '@/lib/simulator';
import { explainJsRuntimeStep } from '@/ai/flows/explain-js-runtime-step';
import { explainFullCode, type ExplainFullCodeOutput } from '@/ai/flows/explain-full-code';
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
  const [isExplainingStep, setIsExplainingStep] = useState(false);
  const [isExplainingFullCode, setIsExplainingFullCode] = useState(false);
  const [stepExplanation, setStepExplanation] = useState<string | null>(null);
  const [fullCodeExplanation, setFullCodeExplanation] = useState<ExplainFullCodeOutput | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light' | 'system'>('dark');
  
  // Autoplay state
  const [isAutoplaying, setIsAutoplaying] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState(1); // 1s default
  const autoplayTimerRef = useRef<NodeJS.Timeout | null>(null);

  const currentStep = trace[currentStepIndex] || null;

  const handleRun = useCallback(() => {
    const newTrace = generateTrace(code);
    setTrace(newTrace);
    setCurrentStepIndex(0);
    setStepExplanation(null);
    setIsAutoplaying(true);
  }, [code]);

  const handleNext = useCallback(() => {
    if (currentStepIndex < trace.length - 1) {
      setCurrentStepIndex(prev => prev + 1);
    } else {
      setIsAutoplaying(false);
    }
  }, [currentStepIndex, trace.length]);

  const handlePrev = useCallback(() => {
    if (currentStepIndex > 0) {
      setCurrentStepIndex(prev => prev - 1);
    }
  }, [currentStepIndex]);

  const handleReset = useCallback(() => {
    setTrace([]);
    setCurrentStepIndex(-1);
    setStepExplanation(null);
    setIsAutoplaying(false);
  }, []);

  const handleToggleAutoplay = useCallback(() => {
    if (trace.length === 0) {
      handleRun();
      return;
    }
    if (currentStepIndex >= trace.length - 1) {
      setCurrentStepIndex(0);
    }
    setIsAutoplaying(prev => !prev);
  }, [isAutoplaying, currentStepIndex, trace.length, handleRun]);

  const handleExplainStep = async () => {
    if (!currentStep) return;
    setIsExplainingStep(true);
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
        previousExplanation: stepExplanation || undefined
      });
      setStepExplanation(result.explanation);
    } catch (error) {
      console.error(error);
    } finally {
      setIsExplainingStep(false);
    }
  };

  const handleExplainFullCode = async () => {
    setIsModalOpen(true);
    if (fullCodeExplanation) return;
    setIsExplainingFullCode(true);
    try {
      const result = await explainFullCode({ codeSnippet: code });
      setFullCodeExplanation(result);
    } catch (error) {
      console.error(error);
    } finally {
      setIsExplainingFullCode(false);
    }
  };

  // Autoplay logic
  useEffect(() => {
    if (isAutoplaying) {
      autoplayTimerRef.current = setInterval(() => {
        handleNext();
      }, playbackSpeed * 1000);
    } else if (autoplayTimerRef.current) {
      clearInterval(autoplayTimerRef.current);
    }
    return () => {
      if (autoplayTimerRef.current) clearInterval(autoplayTimerRef.current);
    };
  }, [isAutoplaying, playbackSpeed, handleNext]);

  // Keyboard Shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (document.activeElement?.tagName === 'TEXTAREA') {
        if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
          handleRun();
        }
        return;
      }

      switch (e.key) {
        case 'Enter':
          e.preventDefault();
          handleRun();
          break;
        case ' ':
          e.preventDefault();
          handleToggleAutoplay();
          break;
        case 'ArrowRight':
          e.preventDefault();
          handleNext();
          break;
        case 'ArrowLeft':
          e.preventDefault();
          handlePrev();
          break;
        case 'r':
        case 'R':
          e.preventDefault();
          handleReset();
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleRun, handleToggleAutoplay, handleNext, handlePrev, handleReset]);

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
    <div className="min-h-screen bg-background flex flex-col pb-48">
      {/* Header */}
      <header className="border-b px-6 py-4 flex items-center justify-between sticky top-0 z-40 bg-background/80 backdrop-blur-md">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 js-flow-gradient rounded-lg flex items-center justify-center text-white shadow-lg shadow-primary/20">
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

      <main className="flex-1 container max-w-[1700px] mx-auto p-4 md:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Code Editor & Console */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          <VisualizerPanel title="Code Editor" icon={<Code2 className="w-4 h-4" />} className="flex-1 min-h-[450px]">
            <div className="relative h-full flex flex-col font-code">
              <div className="absolute left-0 top-0 bottom-0 w-10 flex flex-col items-center pt-3 text-muted-foreground/30 border-r text-[11px] bg-muted/10">
                {code.split('\n').map((_, i) => (
                  <div key={i} className={cn("leading-6 h-6 flex items-center", currentStep?.lineNumber === i + 1 && "text-primary font-bold")}>
                    {i + 1}
                  </div>
                ))}
              </div>
              <textarea
                className="w-full h-full bg-transparent border-none focus:ring-0 pl-14 pt-3 leading-6 resize-none scrollbar-hide text-[13px] outline-none font-medium"
                spellCheck={false}
                value={code}
                onChange={(e) => {
                  setCode(e.target.value);
                  setFullCodeExplanation(null);
                }}
              />
              {currentStep && currentStep.lineNumber > 0 && (
                <div 
                  className="absolute left-0 right-0 bg-primary/10 border-l-2 border-primary pointer-events-none transition-all duration-200"
                  style={{ 
                    top: `${(currentStep.lineNumber - 1) * 24 + 12}px`,
                    height: '24px' 
                  }}
                >
                  <div className="absolute left-10 top-1.5 w-2 h-3 bg-primary rounded-r-full shadow-lg shadow-primary/50" />
                </div>
              )}
            </div>
          </VisualizerPanel>

          <VisualizerPanel title="Console Output" icon={<Terminal className="w-4 h-4" />} className="h-[200px]">
            <div className="space-y-1 font-code text-xs text-emerald-400">
              {currentStep ? (
                currentStep.console.map((log, i) => (
                  <div key={i} className="flex gap-2 items-center animate-in fade-in duration-300">
                    <span className="opacity-30 text-muted-foreground font-sans">[{new Date().toLocaleTimeString([], { hour12: false, minute: '2-digit', second: '2-digit' })}]</span>
                    <span className="opacity-40">{'>'}</span> {log}
                  </div>
                ))
              ) : (
                <div className="text-muted-foreground/50 italic py-2">Execute code to see output...</div>
              )}
            </div>
          </VisualizerPanel>
        </div>

        {/* Right Column: Runtime Visualization */}
        <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-12 gap-6">
          
          {/* Top Row: Stack & Web APIs */}
          <div className="md:col-span-5 space-y-6">
            <VisualizerPanel 
              title="Call Stack" 
              icon={<Layers className="w-4 h-4" />} 
              badge="LIFO"
              className="h-[350px]"
            >
              <div className="flex flex-col-reverse gap-2 h-full justify-end">
                {currentStep?.callStack.map((frame, i) => (
                  <div 
                    key={i} 
                    className="bg-primary/5 border border-primary/20 text-primary px-4 py-3 rounded-xl text-sm font-bold flex items-center justify-between animate-in slide-in-from-bottom-2 duration-300"
                  >
                    {frame}
                    {i === currentStep.callStack.length - 1 && (
                      <div className="flex items-center gap-2">
                         <span className="text-[10px] opacity-70 font-sans font-normal">Active</span>
                         <div className="w-2 h-2 rounded-full bg-primary animate-pulse shadow-sm shadow-primary/50" />
                      </div>
                    )}
                  </div>
                ))}
                {(!currentStep || currentStep.callStack.length === 0) && (
                  <div className="flex-1 flex flex-col items-center justify-center text-muted-foreground/40 text-sm border-2 border-dashed rounded-2xl border-muted/50">
                    <Layers className="w-10 h-10 mb-2 opacity-10" />
                    Stack Empty
                  </div>
                )}
              </div>
            </VisualizerPanel>

            <VisualizerPanel 
              title="Web APIs" 
              icon={<Globe className="w-4 h-4" />}
              badge="Browser"
              className="h-[250px]"
            >
              <div className="flex flex-col gap-2">
                {currentStep?.webApis.map((api) => (
                  <div 
                    key={api.id} 
                    className="bg-secondary/5 border border-secondary/20 text-secondary px-4 py-3 rounded-xl text-sm font-bold flex items-center justify-between animate-in zoom-in-95 duration-300"
                  >
                    <span>{api.label}</span>
                    <div className="h-1.5 w-12 bg-secondary/20 rounded-full overflow-hidden">
                      <div className="h-full bg-secondary animate-progress-stripes" style={{ width: '100%' }} />
                    </div>
                  </div>
                ))}
                {(!currentStep || currentStep.webApis.length === 0) && (
                  <div className="h-[150px] flex flex-col items-center justify-center text-muted-foreground/40 text-sm border-2 border-dashed rounded-2xl border-muted/50">
                    <Globe className="w-10 h-10 mb-2 opacity-10" />
                    No Active APIs
                  </div>
                )}
              </div>
            </VisualizerPanel>
          </div>

          {/* Middle Column: Queues & Event Loop */}
          <div className="md:col-span-7 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <VisualizerPanel 
                title="Microtask Queue" 
                icon={<Zap className="w-4 h-4 text-amber-500" />} 
                badge="High Priority"
                className="h-[280px]"
              >
                <div className="flex flex-col gap-2">
                  {currentStep?.microtaskQueue.map((task, i) => (
                    <div 
                      key={i} 
                      className="bg-amber-500/5 border border-amber-500/20 text-amber-500 px-4 py-2.5 rounded-xl text-xs font-bold animate-in fade-in slide-in-from-left-4 duration-300"
                    >
                      {task}
                    </div>
                  ))}
                  {(!currentStep || currentStep.microtaskQueue.length === 0) && (
                    <div className="h-[180px] flex flex-col items-center justify-center text-muted-foreground/40 text-sm border-2 border-dashed rounded-2xl border-muted/50">
                      <Zap className="w-10 h-10 mb-2 opacity-10" />
                      Empty
                    </div>
                  )}
                </div>
              </VisualizerPanel>

              <VisualizerPanel 
                title="Task Queue" 
                icon={<ListOrdered className="w-4 h-4 text-purple-500" />} 
                badge="Low Priority"
                className="h-[280px]"
              >
                <div className="flex flex-col gap-2">
                  {currentStep?.taskQueue.map((task, i) => (
                    <div 
                      key={i} 
                      className="bg-purple-500/5 border border-purple-500/20 text-purple-500 px-4 py-2.5 rounded-xl text-xs font-bold animate-in fade-in slide-in-from-left-4 duration-300"
                    >
                      {task}
                    </div>
                  ))}
                  {(!currentStep || currentStep.taskQueue.length === 0) && (
                    <div className="h-[180px] flex flex-col items-center justify-center text-muted-foreground/40 text-sm border-2 border-dashed rounded-2xl border-muted/50">
                      <ListOrdered className="w-10 h-10 mb-2 opacity-10" />
                      Empty
                    </div>
                  )}
                </div>
              </VisualizerPanel>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <VisualizerPanel title="Event Loop" icon={<RotateCcw className="w-4 h-4" />} className="h-[310px]">
                <div className="h-full flex flex-col items-center justify-center pt-2">
                  <div className="relative w-32 h-32 mb-6">
                    <div className={cn(
                      "absolute inset-0 border-4 border-dashed rounded-full border-primary/20",
                      currentStep?.eventLoopStatus !== 'Idle' && "animate-spin-slow"
                    )} />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className={cn(
                        "w-16 h-16 rounded-full bg-primary/5 flex items-center justify-center transition-all duration-500",
                        currentStep?.eventLoopStatus !== 'Idle' ? "scale-110 shadow-xl shadow-primary/20" : "scale-100"
                      )}>
                        <RotateCcw className={cn(
                          "w-8 h-8 text-primary transition-all duration-500",
                          currentStep?.eventLoopStatus !== 'Idle' ? "opacity-100" : "opacity-30"
                        )} />
                      </div>
                    </div>
                    {/* Direction indicators */}
                    <ChevronRight className="absolute -top-1 left-1/2 -translate-x-1/2 w-4 h-4 text-primary/30" />
                    <ChevronRight className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-4 h-4 text-primary/30 rotate-180" />
                  </div>
                  <div className="text-center">
                    <Badge variant="outline" className="text-[10px] font-bold text-primary mb-2 uppercase tracking-tighter bg-primary/5 px-3 py-1 border-primary/20">
                      {currentStep?.eventLoopStatus || 'Standby'}
                    </Badge>
                    <p className="text-[10px] text-muted-foreground/70 max-w-[140px] leading-tight mx-auto">
                      Coordinating stack and queues...
                    </p>
                  </div>
                </div>
              </VisualizerPanel>

              <VisualizerPanel 
                title="Step Explanation" 
                icon={<Info className="w-4 h-4" />} 
                className="md:col-span-2 h-[310px]"
              >
                <div className="flex flex-col gap-4 h-full">
                  <div className="flex-1 overflow-y-auto pr-2 scrollbar-hide">
                    {stepExplanation ? (
                      <div className="text-[13px] text-foreground leading-relaxed animate-in fade-in duration-700 whitespace-pre-wrap font-medium">
                        {stepExplanation}
                      </div>
                    ) : (
                      <div className="text-sm text-muted-foreground/60 italic h-full flex flex-col items-center justify-center text-center px-4">
                        <div className="w-12 h-12 bg-muted/30 rounded-full flex items-center justify-center mb-3">
                          <Sparkles className="w-6 h-6 opacity-30" />
                        </div>
                        {currentStep 
                          ? currentStep.description 
                          : "Execution details will appear here as you step through the code."}
                      </div>
                    )}
                  </div>
                  {currentStep && !stepExplanation && (
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      onClick={handleExplainStep} 
                      disabled={isExplainingStep}
                      className="self-start text-[11px] h-8 text-primary gap-1.5 hover:bg-primary/5 rounded-lg"
                    >
                      <Sparkles className={cn("w-3.5 h-3.5", isExplainingStep && "animate-pulse")} />
                      {isExplainingStep ? 'Analyzing Step...' : 'Explain this step'}
                    </Button>
                  )}
                </div>
              </VisualizerPanel>
            </div>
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
        onExplain={handleExplainStep}
        onExplainCode={handleExplainFullCode}
        isExplaining={isExplainingStep}
        isAutoplaying={isAutoplaying}
        onToggleAutoplay={handleToggleAutoplay}
        playbackSpeed={playbackSpeed}
        onSpeedChange={(val) => setPlaybackSpeed(parseFloat(val))}
      />

      {/* AI Explanation Modal */}
      <AiCodeExplanationModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        explanation={fullCodeExplanation}
        isLoading={isExplainingFullCode}
      />
    </div>
  );
}
