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
  Network,
  Volume2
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
import { narrateStep } from '@/ai/flows/narrate-step';
import { cn } from '@/lib/utils';
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';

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

  // AI Narration State
  const [isNarrating, setIsNarrating] = useState(false);
  const [isAudioLoading, setIsAudioLoading] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const currentStep = trace[currentStepIndex] || null;

  const isJsLike = ['javascript', 'typescript'].includes(language);
  const isPython = language === 'python';
  const isGo = language === 'go';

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
      setIsNarrating(false);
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
      setIsNarrating(false);
      // Stop current audio if seeking
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      }
    }
  }, [trace.length]);

  const handleReset = useCallback(() => {
    setTrace([]);
    setCurrentStepIndex(-1);
    setStepExplanations({});
    setIsAutoplaying(false);
    setIsNarrating(false);
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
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
    setIsNarrating(false);
  }, [currentStepIndex, trace.length, handleRun]);

  const handleToggleNarration = useCallback(() => {
    if (trace.length === 0) {
      handleRun();
    }
    const newNarratingState = !isNarrating;
    setIsNarrating(newNarratingState);
    setIsAutoplaying(false);
    
    // Cleanup if stopping
    if (!newNarratingState && audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  }, [trace.length, handleRun, isNarrating]);

  const handleNarrateCurrentStep = async () => {
    const explanation = stepExplanations[currentStepIndex] || currentStep?.description;
    if (!explanation || isAudioLoading) return;

    setIsAudioLoading(true);
    try {
      // Stop current playing audio
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      }

      const { media } = await narrateStep(explanation);
      if (audioRef.current) {
        audioRef.current.src = media;
        audioRef.current.onended = () => setIsAudioLoading(false);
        audioRef.current.play();
      }
    } catch (error) {
      console.error("Single step narration error:", error);
      setIsAudioLoading(false);
    }
  };

  // Audio Narration Logic (Teacher Mode)
  useEffect(() => {
    if (!isNarrating || currentStepIndex === -1) {
      return;
    }

    const playStepAudio = async () => {
      const explanation = stepExplanations[currentStepIndex] || currentStep?.description;
      if (!explanation) return;

      setIsAudioLoading(true);
      try {
        const { media } = await narrateStep(explanation);
        if (audioRef.current) {
          audioRef.current.src = media;
          audioRef.current.onended = () => {
            setIsAudioLoading(false);
            if (isNarrating) handleNext();
          };
          audioRef.current.play();
        }
      } catch (error) {
        console.error("Narration error:", error);
        setIsNarrating(false);
        setIsAudioLoading(false);
      }
    };

    playStepAudio();

    // Cleanup when step changes or narration stops
    return () => {
      if (audioRef.current) {
        audioRef.current.onended = null;
      }
    };
  }, [isNarrating, currentStepIndex]); // Re-run whenever step or narration status changes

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
    if (isAutoplaying && !isNarrating) {
      autoplayTimerRef.current = setInterval(() => {
        handleNext();
      }, playbackSpeed * 1000);
    } else if (autoplayTimerRef.current) {
      clearInterval(autoplayTimerRef.current);
    }
    return () => {
      if (autoplayTimerRef.current) clearInterval(autoplayTimerRef.current);
    };
  }, [isAutoplaying, isNarrating, playbackSpeed, handleNext]);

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
        
        {/* LEFT COLUMN: EDITOR */}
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

        {/* RIGHT COLUMN: 4 ROWS OF CARDS */}
        <div className="lg:col-span-8 flex flex-col gap-4 h-full overflow-hidden">
          
          {/* ROW 1: CORE RUNTIME */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 shrink-0">
            <VisualizerPanel title="Call Stack" icon={<Layers className="w-4 h-4" />} badge="LIFO">
              <div className="flex flex-col-reverse gap-2 h-32 justify-end overflow-y-auto scrollbar-hide">
                {currentStep?.callStack.map((frame, i) => (
                  <div key={i} className="bg-primary/5 border border-primary/20 text-primary px-3 py-1.5 rounded-lg text-xs font-bold flex items-center justify-between animate-in slide-in-from-bottom-1 duration-200">
                    {frame}
                  </div>
                ))}
                {(!currentStep || currentStep.callStack.length === 0) && (
                  <div className="flex-1 flex flex-col items-center justify-center text-muted-foreground/30 text-[10px] border-2 border-dashed rounded-lg border-muted/20">Stack Empty</div>
                )}
              </div>
            </VisualizerPanel>

            {(isJsLike || isPython || isGo) && (
              <VisualizerPanel title={isGo ? 'Scheduler' : 'Event Loop'} icon={<RotateCcw className="w-4 h-4" />}>
                <div className="h-32 flex flex-col items-center justify-center">
                  <div className="relative w-12 h-12 mb-2">
                    <div className={cn("absolute inset-0 border-2 border-dashed rounded-full border-primary/20", currentStep?.eventLoopStatus !== 'Idle' && "animate-spin-slow")} />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <RotateCcw className={cn("w-4 h-4 text-primary transition-all duration-500", currentStep?.eventLoopStatus !== 'Idle' ? "opacity-100 scale-110" : "opacity-20")} />
                    </div>
                  </div>
                  <Badge variant="outline" className="text-[9px] font-bold text-primary uppercase bg-primary/5">
                    {currentStep?.eventLoopStatus || 'Standby'}
                  </Badge>
                </div>
              </VisualizerPanel>
            )}

            <VisualizerPanel title="Variables" icon={<Variable className="w-4 h-4" />}>
              <div className="h-32 space-y-1 overflow-y-auto scrollbar-hide">
                {currentStep && Object.entries(currentStep.variables).map(([key, val]) => (
                  <div key={key} className="flex items-center justify-between p-1.5 bg-muted/20 rounded-lg border border-border/50 font-code text-[10px]">
                    <span className="text-secondary font-bold">{key}</span>
                    <span className="text-emerald-400">{val}</span>
                  </div>
                ))}
                {(!currentStep || Object.keys(currentStep.variables).length === 0) && (
                  <div className="h-full flex items-center justify-center text-muted-foreground/30 text-[10px] italic">Empty Scope</div>
                )}
              </div>
            </VisualizerPanel>
          </div>

          {/* ROW 2: QUEUES & WEB APIS (Context Dependent) */}
          {(isJsLike || isPython || isGo) && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 shrink-0 animate-in fade-in duration-500">
              <VisualizerPanel title={isGo ? 'Goroutines' : 'Web APIs'} icon={<Globe className="w-4 h-4" />} badge={isGo ? 'Concurrent' : 'Browser'}>
                <div className="h-32 flex flex-col gap-1.5 overflow-y-auto scrollbar-hide">
                  {currentStep?.webApis.map((api) => (
                    <div key={api.id} className="bg-secondary/5 border border-secondary/20 text-secondary px-3 py-1.5 rounded-lg text-[10px] font-bold flex items-center justify-between">
                      <span>{api.label}</span>
                      <div className="w-1.5 h-1.5 rounded-full bg-secondary animate-pulse" />
                    </div>
                  ))}
                  {(!currentStep || currentStep.webApis.length === 0) && (
                    <div className="h-full flex items-center justify-center text-muted-foreground/30 text-[10px] italic">Idle</div>
                  )}
                </div>
              </VisualizerPanel>

              <VisualizerPanel title={isGo ? 'Run Queue' : 'Task Queue'} icon={<ListOrdered className="w-4 h-4 text-purple-500" />} badge={isGo ? 'GRQ' : 'Macrotask'}>
                <div className="h-32 flex flex-col gap-1.5 overflow-y-auto scrollbar-hide">
                  {currentStep?.taskQueue.map((task, i) => (
                    <div key={i} className="bg-purple-500/5 border border-purple-500/20 text-purple-500 px-3 py-1.5 rounded-lg text-[10px] font-bold">
                      {task}
                    </div>
                  ))}
                  {(!currentStep || currentStep.taskQueue.length === 0) && (
                    <div className="h-full flex items-center justify-center text-muted-foreground/30 text-[10px] italic">Empty</div>
                  )}
                </div>
              </VisualizerPanel>

              <VisualizerPanel title="Microtask Queue" icon={<Zap className="w-4 h-4 text-amber-500" />} badge="Priority">
                <div className="h-32 flex flex-col gap-1.5 overflow-y-auto scrollbar-hide">
                  {currentStep?.microtaskQueue.map((task, i) => (
                    <div key={i} className="bg-amber-500/5 border border-amber-500/20 text-amber-500 px-3 py-1.5 rounded-lg text-[10px] font-bold">
                      {task}
                    </div>
                  ))}
                  {(!currentStep || currentStep.microtaskQueue.length === 0) && (
                    <div className="h-full flex items-center justify-center text-muted-foreground/30 text-[10px] italic">Empty</div>
                  )}
                </div>
              </VisualizerPanel>
            </div>
          )}

          {/* ROW 3: ANALYSIS & SIMULATIONS (DENSE ROW) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 shrink-0">
            <VisualizerPanel title="Flame Graph" icon={<Flame className="w-4 h-4 text-orange-500" />} className="h-44">
               <FlameGraph trace={trace} currentStepIndex={currentStepIndex} onSeek={handleSeek} />
            </VisualizerPanel>

            <VisualizerPanel title="Heap Map" icon={<Database className="w-4 h-4 text-blue-500" />} className="h-44">
               <HeapMap currentStep={currentStep} />
            </VisualizerPanel>

            <VisualizerPanel title="Network Simulator" icon={<Network className="w-4 h-4 text-emerald-500" />} className="h-44">
               <NetworkSimulator currentStep={currentStep} />
            </VisualizerPanel>
          </div>

          {/* ROW 4: AI & CONSOLE (EQUAL WIDTH) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 flex-1 overflow-hidden min-h-0">
            <VisualizerPanel 
              title="Step AI Explanation" 
              icon={<Info className="w-4 h-4" />} 
              className="h-full"
              headerExtra={
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-6 w-6 rounded-full"
                  onClick={handleNarrateCurrentStep}
                  disabled={isAutoplaying || isNarrating || currentStepIndex === -1}
                  title="Narrate this step"
                >
                  <Volume2 className={cn("w-3 h-3", isAudioLoading && "animate-pulse")} />
                </Button>
              }
            >
              <div className="text-[11px] text-foreground leading-relaxed whitespace-pre-wrap font-medium flex flex-col h-full">
                {isAudioLoading && (
                  <div className="flex items-center gap-2 mb-2 text-primary font-bold animate-pulse">
                    <Volume2 className="w-3 h-3" /> AI is thinking...
                  </div>
                )}
                {stepExplanations[currentStepIndex] || currentStep?.description || (
                  <div className="flex flex-col items-center justify-center h-full opacity-30 italic">
                    <Zap className="w-4 h-4 mb-1" />
                    State details appear here
                  </div>
                )}
              </div>
            </VisualizerPanel>

            <VisualizerPanel title="Console" icon={<Terminal className="w-4 h-4" />} className="h-full">
              <div className="space-y-1 font-code text-[10px] text-emerald-400 overflow-y-auto max-h-full scrollbar-hide">
                {currentStep && currentStep.console.length > 0 ? (
                  currentStep.console.map((log, i) => (
                    <div key={i} className="flex gap-1 items-center">
                      <span className="opacity-40">{'>'}</span> {log}
                    </div>
                  ))
                ) : (
                  <div className="h-full flex items-center justify-center text-muted-foreground/50 italic">No output...</div>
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
        isNarrating={isNarrating}
        onToggleNarration={handleToggleNarration}
      />

      <AiCodeExplanationModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        explanation={fullCodeExplanation}
        isLoading={isExplainingFullCode}
      />

      {/* Hidden Audio element for TTS */}
      <audio ref={audioRef} className="hidden" />
    </div>
  );
}
