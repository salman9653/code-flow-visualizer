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
  RotateCcw,
  Variable,
  ChevronDown,
  ArrowLeft,
  FileCode,
  Flame,
  Database,
  Network
} from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { VisualizerPanel } from '@/components/VisualizerPanel';
import { ExecutionControls } from '@/components/ExecutionControls';
import { AiCodeExplanationModal } from '@/components/AiCodeExplanationModal';
import { FlameGraph } from '@/components/FlameGraph';
import { HeapMap } from '@/components/HeapMap';
import { NetworkSimulator } from '@/components/NetworkSimulator';
import { generateTrace, RuntimeState, DEFAULT_SNIPPETS, Language, LANGUAGE_EXAMPLES } from '@/lib/simulator';
import { explainTraceSteps } from '@/ai/flows/explain-trace-steps';
import { explainFullCode, type ExplainFullCodeOutput } from '@/ai/flows/explain-full-code';
import { cn } from '@/lib/utils';
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function VisualizerPage() {
  const [language, setLanguage] = useState<Language>('javascript');
  const [code, setCode] = useState(DEFAULT_SNIPPETS.javascript);
  const [trace, setTrace] = useState<RuntimeState[]>([]);
  const [currentStepIndex, setCurrentStepIndex] = useState(-1);
  const [stepExplanations, setStepExplanations] = useState<Record<number, string>>({});
  const [isExplainingFullCode, setIsExplainingFullCode] = useState(false);
  const [fullCodeExplanation, setFullCodeExplanation] = useState<ExplainFullCodeOutput | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light' | 'system'>('dark');
  
  const [isAutoplaying, setIsAutoplaying] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const autoplayTimerRef = useRef<NodeJS.Timeout | null>(null);

  const currentStep = trace[currentStepIndex] || null;

  const isJsLike = ['javascript', 'typescript'].includes(language);
  const isPython = language === 'python';
  const isGo = language === 'go';
  const hasEventLoop = isJsLike || isPython || isGo;
  const hasQueues = isJsLike || isGo;
  const hasHeap = ['cpp', 'java'].includes(language);

  const generateAllExplanations = useCallback(async (newTrace: RuntimeState[], sourceCode: string, lang: Language) => {
    try {
      const result = await explainTraceSteps({
        codeSnippet: `[Language: ${lang}]\n${sourceCode}`,
        trace: newTrace.map((step, idx) => ({
          stepIndex: idx,
          lineNumber: step.lineNumber,
          lineContent: step.lineContent,
          callStack: step.callStack,
          webApis: step.webApis.map(w => w.label),
          taskQueue: step.taskQueue,
          microtaskQueue: step.microtaskQueue,
          eventLoopStatus: step.eventLoopStatus,
          console: step.console
        }))
      });
      
      const mappedExplanations: Record<number, string> = {};
      result.explanations.forEach((exp, i) => {
        mappedExplanations[i] = exp;
      });
      setStepExplanations(mappedExplanations);
    } catch (err) {
      console.warn(`Failed to generate batch explanations`, err);
    }
  }, []);

  const handleRun = useCallback(() => {
    const newTrace = generateTrace(code, language);
    setTrace(newTrace);
    setCurrentStepIndex(0);
    setStepExplanations({});
    setIsAutoplaying(true);
    generateAllExplanations(newTrace, code, language);
  }, [code, language, generateAllExplanations]);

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

  const handleSeek = useCallback((step: number) => {
    if (step >= 0 && step < trace.length) {
      setCurrentStepIndex(step);
      setIsAutoplaying(false);
    }
  }, [trace.length]);

  const handleReset = useCallback(() => {
    setTrace([]);
    setCurrentStepIndex(-1);
    setStepExplanations({});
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

  const handleExplainFullCode = async () => {
    setIsModalOpen(true);
    if (fullCodeExplanation) return;
    setIsExplainingFullCode(true);
    try {
      const result = await explainFullCode({ 
        codeSnippet: `[Language: ${language}]\n${code}` 
      });
      setFullCodeExplanation(result);
    } catch (error) {
      console.error(error);
    } finally {
      setIsExplainingFullCode(false);
    }
  };

  const handleLanguageChange = (newLang: Language) => {
    setLanguage(newLang);
    setCode(DEFAULT_SNIPPETS[newLang]);
    handleReset();
    setFullCodeExplanation(null);
  };

  const handleExampleSelect = (exampleCode: string) => {
    setCode(exampleCode);
    handleReset();
    setFullCodeExplanation(null);
  };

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

  const LANGUAGES: { id: Language; label: string }[] = [
    { id: 'javascript', label: 'JavaScript' },
    { id: 'typescript', label: 'TypeScript' },
    { id: 'python', label: 'Python' },
    { id: 'java', label: 'Java' },
    { id: 'cpp', label: 'C++' },
    { id: 'go', label: 'Go' },
  ];

  const currentExamples = LANGUAGE_EXAMPLES[language] || [];

  return (
    <div className="h-screen bg-background flex flex-col overflow-hidden">
      <header className="border-b px-6 py-3 flex items-center justify-between z-40 bg-background/80 backdrop-blur-md shrink-0">
        <div className="flex items-center gap-4">
          <Link href="/">
            <Button variant="ghost" size="icon" className="rounded-full">
              <ArrowLeft className="w-5 h-5" />
            </Button>
          </Link>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 js-flow-gradient rounded-lg flex items-center justify-center text-white shadow-lg shadow-primary/20">
              <Zap className="w-5 h-5 fill-current" />
            </div>
            <h1 className="text-xl font-bold tracking-tight">CodeFlow <span className="text-primary">Visualizer</span></h1>
          </div>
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
        </div>
      </header>

      <main className="flex-1 container max-w-[1800px] mx-auto p-4 md:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 overflow-hidden">
        
        <div className="lg:col-span-4 h-full flex flex-col overflow-hidden">
          <VisualizerPanel 
            title="Code Editor" 
            icon={<Code2 className="w-4 h-4" />} 
            className="flex-1"
            headerExtra={
              <div className="flex items-center gap-2">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline" size="sm" className="h-7 text-[10px] font-bold gap-2 bg-background/50 border-border/50">
                      <FileCode className="w-3 h-3 opacity-50" />
                      EXAMPLES
                      <ChevronDown className="w-3 h-3 opacity-50" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-48">
                    {currentExamples.map((example) => (
                      <DropdownMenuItem key={example.id} onClick={() => handleExampleSelect(example.code)}>
                        {example.label}
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline" size="sm" className="h-7 text-[10px] font-bold gap-2 bg-background/50 border-border/50">
                      {language.toUpperCase()}
                      <ChevronDown className="w-3 h-3 opacity-50" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    {LANGUAGES.map((lang) => (
                      <DropdownMenuItem key={lang.id} onClick={() => handleLanguageChange(lang.id)}>
                        {lang.label}
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            }
          >
            <div className="relative h-full flex flex-col font-code overflow-hidden">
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
        </div>

        <div className="lg:col-span-8 flex flex-col gap-6 h-full overflow-hidden">
          
          <div className={cn("grid gap-6 flex-1 min-h-0", hasEventLoop ? "grid-cols-1 md:grid-cols-3" : "grid-cols-1 md:grid-cols-2")}>
            <VisualizerPanel title="Call Stack" icon={<Layers className="w-4 h-4" />} badge="LIFO" className="h-full">
              <div className="flex flex-col-reverse gap-2 h-full justify-end">
                {currentStep?.callStack.map((frame, i) => (
                  <div key={i} className="bg-primary/5 border border-primary/20 text-primary px-4 py-2.5 rounded-xl text-sm font-bold flex items-center justify-between animate-in slide-in-from-bottom-2 duration-300">
                    {frame}
                  </div>
                ))}
                {(!currentStep || currentStep.callStack.length === 0) && (
                  <div className="flex-1 flex flex-col items-center justify-center text-muted-foreground/30 text-xs border-2 border-dashed rounded-xl border-muted/20">Stack Empty</div>
                )}
              </div>
            </VisualizerPanel>

            {hasEventLoop && (
              <VisualizerPanel title={isGo ? 'Scheduler' : 'Event Loop'} icon={<RotateCcw className="w-4 h-4" />} className="h-full">
                <div className="h-full flex flex-col items-center justify-center">
                  <div className="relative w-20 h-20 mb-4">
                    <div className={cn("absolute inset-0 border-4 border-dashed rounded-full border-primary/20", currentStep?.eventLoopStatus !== 'Idle' && "animate-spin-slow")} />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <RotateCcw className={cn("w-6 h-6 text-primary transition-all duration-500", currentStep?.eventLoopStatus !== 'Idle' ? "opacity-100 scale-110" : "opacity-20")} />
                    </div>
                  </div>
                  <Badge variant="outline" className="text-[10px] font-bold text-primary uppercase bg-primary/5">
                    {currentStep?.eventLoopStatus || 'Standby'}
                  </Badge>
                </div>
              </VisualizerPanel>
            )}

            <VisualizerPanel title="Variables" icon={<Variable className="w-4 h-4" />} className="h-full">
              <div className="space-y-2">
                {currentStep && Object.entries(currentStep.variables).map(([key, val]) => (
                  <div key={key} className="flex items-center justify-between p-2 bg-muted/20 rounded-lg border border-border/50 font-code text-xs">
                    <span className="text-secondary font-bold">{key}</span>
                    <span className="text-emerald-400">{val}</span>
                  </div>
                ))}
                {(!currentStep || Object.keys(currentStep.variables).length === 0) && (
                  <div className="h-full flex items-center justify-center text-muted-foreground/30 text-xs italic">No variables in scope</div>
                )}
              </div>
            </VisualizerPanel>
          </div>

          {hasQueues && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 flex-1 min-h-0">
              <VisualizerPanel title={isGo ? 'Goroutines' : 'Web APIs'} icon={<Globe className="w-4 h-4" />} badge={isGo ? 'Concurrent' : 'Browser'} className="h-full">
                <div className="flex flex-col gap-2">
                  {currentStep?.webApis.map((api) => (
                    <div key={api.id} className="bg-secondary/5 border border-secondary/20 text-secondary px-4 py-2 rounded-xl text-xs font-bold flex items-center justify-between">
                      <span>{api.label}</span>
                      <div className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
                    </div>
                  ))}
                  {(!currentStep || currentStep.webApis.length === 0) && (
                    <div className="h-full flex items-center justify-center text-muted-foreground/30 text-xs italic">Idle</div>
                  )}
                </div>
              </VisualizerPanel>

              <VisualizerPanel title={isGo ? 'Run Queue' : 'Task Queue'} icon={<ListOrdered className="w-4 h-4 text-purple-500" />} badge={isGo ? 'GRQ' : 'Macrotask'} className="h-full">
                <div className="flex flex-col gap-2">
                  {currentStep?.taskQueue.map((task, i) => (
                    <div key={i} className="bg-purple-500/5 border border-purple-500/20 text-purple-500 px-3 py-2 rounded-lg text-[11px] font-bold">
                      {task}
                    </div>
                  ))}
                  {(!currentStep || currentStep.taskQueue.length === 0) && (
                    <div className="h-full flex items-center justify-center text-muted-foreground/30 text-xs italic">Empty</div>
                  )}
                </div>
              </VisualizerPanel>

              <VisualizerPanel title="Microtask Queue" icon={<Zap className="w-4 h-4 text-amber-500" />} badge="Priority" className="h-full">
                <div className="flex flex-col gap-2">
                  {currentStep?.microtaskQueue.map((task, i) => (
                    <div key={i} className="bg-amber-500/5 border border-amber-500/20 text-amber-500 px-3 py-2 rounded-lg text-[11px] font-bold">
                      {task}
                    </div>
                  ))}
                  {(!currentStep || currentStep.microtaskQueue.length === 0) && (
                    <div className="h-full flex items-center justify-center text-muted-foreground/30 text-xs italic">Empty</div>
                  )}
                </div>
              </VisualizerPanel>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 flex-1 min-h-0">
            <VisualizerPanel 
              title="Analysis & Insights" 
              icon={<Database className="w-4 h-4 text-orange-500" />} 
              className="h-full"
            >
              <Tabs defaultValue={hasHeap ? "heap" : "flame"} className="h-full flex flex-col">
                <TabsList className="grid w-full grid-cols-3 h-8 bg-muted/20">
                  <TabsTrigger value="flame" className="text-[10px] font-bold gap-1.5 uppercase">
                    <Flame className="w-3 h-3" /> Flame
                  </TabsTrigger>
                  <TabsTrigger value="heap" className="text-[10px] font-bold gap-1.5 uppercase">
                    <Database className="w-3 h-3" /> Heap
                  </TabsTrigger>
                  <TabsTrigger value="network" className="text-[10px] font-bold gap-1.5 uppercase">
                    <Network className="w-3 h-3" /> Network
                  </TabsTrigger>
                </TabsList>
                <TabsContent value="flame" className="flex-1 min-h-0 mt-4 overflow-hidden">
                  <FlameGraph trace={trace} currentStepIndex={currentStepIndex} onSeek={handleSeek} />
                </TabsContent>
                <TabsContent value="heap" className="flex-1 min-h-0 mt-4 overflow-hidden">
                  <HeapMap currentStep={currentStep} />
                </TabsContent>
                <TabsContent value="network" className="flex-1 min-h-0 mt-4 overflow-hidden">
                  <NetworkSimulator currentStep={currentStep} />
                </TabsContent>
              </Tabs>
            </VisualizerPanel>

            <VisualizerPanel title="Step AI Explanation" icon={<Info className="w-4 h-4" />} className="h-full">
              <div className="text-[13px] text-foreground leading-relaxed whitespace-pre-wrap font-medium">
                {stepExplanations[currentStepIndex] || currentStep?.description || (
                  <div className="flex flex-col items-center justify-center h-full opacity-30 italic">
                    <Zap className="w-8 h-8 mb-2" />
                    Details appear here
                  </div>
                )}
              </div>
            </VisualizerPanel>

            <VisualizerPanel title="Console Output" icon={<Terminal className="w-4 h-4" />} className="h-full">
              <div className="space-y-1 font-code text-xs text-emerald-400">
                {currentStep ? (
                  currentStep.console.map((log, i) => (
                    <div key={i} className="flex gap-2 items-center">
                      <span className="opacity-40">{'>'}</span> {log}
                    </div>
                  ))
                ) : (
                  <div className="h-full flex items-center justify-center text-muted-foreground/50 italic">Execute code to see output...</div>
                )}
              </div>
            </VisualizerPanel>
          </div>
        </div>
      </main>

      <ExecutionControls 
        currentStep={currentStepIndex}
        totalSteps={trace.length}
        onPrev={handlePrev}
        onNext={handleNext}
        onReset={handleReset}
        onRun={handleRun}
        onSeek={handleSeek}
        isExecuting={currentStepIndex !== -1}
        onExplainCode={handleExplainFullCode}
        isAutoplaying={isAutoplaying}
        onToggleAutoplay={handleToggleAutoplay}
        playbackSpeed={playbackSpeed}
        onSpeedChange={(val) => setPlaybackSpeed(parseFloat(val))}
      />

      <AiCodeExplanationModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        explanation={fullCodeExplanation}
        isLoading={isExplainingFullCode}
      />
    </div>
  );
}
