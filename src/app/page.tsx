"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  Zap, 
  Code2, 
  Layers, 
  Globe, 
  Terminal, 
  Cpu, 
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Play,
  RotateCcw,
  Mic2,
  Database,
  Flame,
  MousePointer2,
  Github,
  Moon,
  Sun,
  Monitor
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';

export default function LandingPage() {
  const words = ["Execution", "Recursion", "Memory", "Async I/O", "Logic"];
  const [wordIndex, setWordIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light' | 'system'>('dark');

  useEffect(() => {
    const interval = setInterval(() => {
      setIsAnimating(true);
      setTimeout(() => {
        setWordIndex((prev) => (prev + 1) % words.length);
        setIsAnimating(false);
      }, 500);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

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
    <div className="min-h-screen bg-background flex flex-col overflow-x-hidden">
      {/* Navigation */}
      <nav className="border-b bg-background/50 backdrop-blur-xl sticky top-0 z-50">
        <div className="container mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 js-flow-gradient rounded-lg flex items-center justify-center text-white shadow-lg shadow-primary/20">
              <Zap className="w-5 h-5 fill-current" />
            </div>
            <span className="text-xl font-bold tracking-tight">CodeFlow <span className="text-primary">Visualizer</span></span>
          </div>
          
          <div className="hidden lg:flex items-center gap-8 text-sm font-medium text-muted-foreground">
            <a href="/" className="text-primary">Home</a>
            <a href="#features" className="hover:text-primary transition-colors">Features</a>
            <Link href="/visualizer" className="hover:text-primary transition-colors">Visualizer</Link>
            <a href="#" className="hover:text-primary transition-colors">About</a>
            <a href="#" className="hover:text-primary transition-colors">Pricing</a>
          </div>

          <div className="flex items-center gap-3">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="rounded-full">
                  {theme === 'dark' ? <Moon className="w-4 h-4" /> : theme === 'light' ? <Sun className="w-4 h-4" /> : <Monitor className="w-4 h-4" />}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => setTheme('light')}>Light</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setTheme('dark')}>Dark</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setTheme('system')}>System</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <div className="h-6 w-px bg-border mx-2" />
            
            <Link href="/visualizer">
              <Button variant="ghost" size="sm" className="font-semibold px-4">
                Sign In
              </Button>
            </Link>
            <Link href="/visualizer">
              <Button size="sm" className="js-flow-gradient text-white border-none shadow-lg shadow-primary/20 font-bold px-6">
                Sign Up
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative pt-20 pb-32 overflow-hidden">
          {/* Background Blobs */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 opacity-30 pointer-events-none">
            <div className="absolute top-20 left-1/4 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] animate-pulse" />
            <div className="absolute top-40 right-1/4 w-[500px] h-[500px] bg-secondary/20 rounded-full blur-[120px] animate-pulse delay-700" />
          </div>

          <div className="container mx-auto px-6 text-center">
            <div className="inline-flex items-center gap-2 mb-8 p-1 pr-4 rounded-full border border-primary/20 bg-primary/5 group hover:border-primary/40 transition-all cursor-default">
              <Badge className="rounded-full px-3 py-1 js-flow-gradient border-none text-white font-bold">NEW</Badge>
              <span className="text-xs font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
                AI-Powered Code Visualizer v2.0 is live
              </span>
            </div>
            
            <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100">
              See Your Code's <br />
              <span className={cn(
                "inline-block transition-all duration-500 transform",
                isAnimating ? "opacity-0 -translate-y-4 scale-95" : "opacity-100 translate-y-0 scale-100",
                "text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-primary bg-[length:200%_auto] animate-gradient-x"
              )}>
                {words[wordIndex]}
              </span> <br />
              in Real-Time
            </h1>
            
            <p className="max-w-2xl mx-auto text-xl text-muted-foreground mb-12 animate-in fade-in slide-in-from-bottom-5 duration-700 delay-200 leading-relaxed font-medium">
              The ultimate high-performance programming simulator. Visualize asynchronous flows, recursive stacks, and memory heaps with AI-driven narration and time-travel debugging.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-in fade-in slide-in-from-bottom-6 duration-700 delay-300">
              <Link href="/visualizer">
                <Button size="lg" className="h-16 px-10 text-xl font-bold js-flow-gradient text-white border-none shadow-2xl shadow-primary/40 hover:scale-105 transition-all group rounded-2xl">
                  Launch Visualizer
                  <ArrowRight className="ml-2 w-6 h-6 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <a href="https://github.com/salman9653/code-flow-visualizer" target="_blank" rel="noopener noreferrer">
                <Button size="lg" variant="outline" className="h-16 px-10 text-xl font-bold rounded-2xl bg-background/50 backdrop-blur-sm border-border/50 hover:bg-muted/50 transition-all gap-3">
                  <Github className="w-6 h-6" />
                  View Source
                </Button>
              </a>
            </div>

            {/* Redesigned App Preview Mockup (Reflecting 4-row structure) */}
            <div className="mt-24 relative max-w-6xl mx-auto animate-in fade-in zoom-in-95 duration-1000 delay-500">
              <div className="absolute -inset-1 bg-gradient-to-r from-primary/30 to-secondary/30 rounded-[3rem] blur-2xl opacity-40" />
              <div className="relative bg-card border rounded-[2.5rem] shadow-2xl overflow-hidden aspect-[16/10] group border-white/10 flex flex-col">
                {/* Browser Top Bar */}
                <div className="h-12 bg-muted/40 flex items-center px-8 gap-2 border-b border-white/5 shrink-0">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-destructive/50" />
                    <div className="w-3 h-3 rounded-full bg-amber-500/50" />
                    <div className="w-3 h-3 rounded-full bg-emerald-500/50" />
                  </div>
                  <div className="ml-6 flex-1 max-w-md h-7 bg-background/40 rounded-full flex items-center px-4 gap-2 text-[10px] text-muted-foreground/60 font-code border border-white/5">
                    <Globe className="w-3 h-3" />
                    codeflow.visualizer/v2/js-runtime
                  </div>
                </div>

                {/* Mock Visualizer Layout */}
                <div className="flex-1 p-6 flex gap-6 overflow-hidden bg-background">
                  {/* Mock Editor Column */}
                  <div className="w-[35%] bg-muted/10 rounded-[1.5rem] border border-white/5 p-5 font-code text-[11px] leading-relaxed text-left relative overflow-hidden">
                    <div className="text-purple-400">async <span className="text-blue-400">function</span> <span className="text-yellow-400">fetchData</span>() {"{"}</div>
                    <div className="pl-4 text-purple-400">const <span className="text-gray-300">res =</span> await <span className="text-emerald-400">api.get</span>("/user");</div>
                    <div className="pl-4 text-blue-400">console<span className="text-gray-400">.</span><span className="text-yellow-400">log</span>(<span className="text-orange-300">"Data ready!"</span>);</div>
                    <div className="text-gray-400">{"}"}</div>
                    <div className="mt-4 text-blue-400">fetchData();</div>
                    <div className="mt-2 text-blue-400">setTimeout<span className="text-gray-400">(() ={">"} ... , </span><span className="text-orange-400">2000</span><span className="text-gray-400">);</span></div>
                    
                    {/* Floating Active Line Indicator */}
                    <div className="absolute left-0 top-[28px] right-0 h-6 bg-primary/10 border-l-2 border-primary" />
                    <div className="absolute left-2 top-[34px] w-2 h-2 rounded-full bg-primary animate-pulse shadow-[0_0_10px_rgba(94,154,255,1)]" />
                  </div>

                  {/* Mock Visualization Side */}
                  <div className="flex-1 flex flex-col gap-4 overflow-hidden">
                    {/* Row 1: Core */}
                    <div className="grid grid-cols-3 gap-4">
                      <div className="h-24 bg-muted/20 rounded-xl border border-white/5 p-3 flex flex-col gap-2">
                        <div className="text-[8px] font-black uppercase opacity-30">Stack</div>
                        <div className="bg-primary/20 text-primary border border-primary/30 rounded px-2 py-1 text-[9px] font-bold">main()</div>
                      </div>
                      <div className="h-24 bg-muted/20 rounded-xl border border-white/5 p-3 flex flex-col items-center justify-center gap-1">
                        <RotateCcw className="w-5 h-5 text-primary animate-spin-slow" />
                        <div className="text-[8px] font-black opacity-30">Event Loop</div>
                        <div className="px-2 py-0.5 bg-primary/10 text-primary text-[7px] rounded-full font-black">POLLING</div>
                      </div>
                      <div className="h-24 bg-muted/20 rounded-xl border border-white/5 p-3 flex flex-col gap-1">
                        <div className="text-[8px] font-black opacity-30">Variables</div>
                        <div className="flex justify-between text-[8px] font-code opacity-70">
                          <span className="text-secondary">userId</span>
                          <span className="text-emerald-400">101</span>
                        </div>
                      </div>
                    </div>

                    {/* Row 2: Analysis (Flame Graph Mock) */}
                    <div className="h-32 bg-muted/10 rounded-xl border border-white/5 p-3 flex flex-col gap-2">
                      <div className="text-[8px] font-black uppercase opacity-30">Flame Graph</div>
                      <div className="flex-1 flex items-end gap-0.5">
                        {[40, 70, 45, 90, 60, 100, 30, 80, 55, 95, 20, 75].map((h, i) => (
                          <div key={i} className="flex-1 bg-secondary/20 border-t border-secondary/40 rounded-t-sm" style={{ height: `${h}%` }} />
                        ))}
                      </div>
                    </div>

                    {/* Row 3: Network / Heap */}
                    <div className="h-32 bg-muted/5 rounded-xl border border-white/5 p-4 flex items-center justify-between gap-4">
                      <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center"><Globe className="w-5 h-5 text-primary" /></div>
                      <div className="flex-1 h-1 bg-muted/20 rounded-full relative">
                        <div className="absolute inset-0 bg-primary/50 w-[60%] animate-pulse rounded-full" />
                        <div className="absolute top-1/2 left-[60%] -translate-y-1/2 w-2 h-2 bg-white rounded-full shadow-[0_0_10px_white]" />
                      </div>
                      <div className="w-10 h-10 rounded-lg bg-muted/20 flex items-center justify-center"><Terminal className="w-5 h-5 text-muted-foreground/50" /></div>
                    </div>
                  </div>
                </div>

                {/* Bottom Controls Bar */}
                <div className="h-16 bg-muted/30 border-t border-white/5 flex items-center px-10 justify-between">
                  <div className="flex gap-4">
                    <div className="w-8 h-8 rounded-lg bg-emerald-500/20 flex items-center justify-center text-emerald-500"><Play className="w-4 h-4 fill-current" /></div>
                    <div className="flex items-center gap-1 font-code text-[10px] opacity-40">STEP 12 / 45</div>
                  </div>
                  <div className="flex-1 max-w-sm h-1.5 bg-muted rounded-full mx-10 relative overflow-hidden">
                    <div className="absolute inset-0 js-flow-gradient w-[40%] rounded-full shadow-[0_0_10px_rgba(94,154,255,1)]" />
                  </div>
                  <div className="flex gap-4">
                    <div className="px-4 py-1.5 rounded-lg bg-primary/10 text-primary text-[10px] font-black border border-primary/20 flex items-center gap-2">
                      <Mic2 className="w-3 h-3" /> TEACHER MODE
                    </div>
                    <div className="px-4 py-1.5 rounded-lg js-flow-gradient text-white text-[10px] font-black border-none shadow-lg">
                      AI EXPLAIN
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section id="features" className="py-32 bg-muted/5 relative">
          <div className="container mx-auto px-6">
            <div className="text-center mb-24">
              <Badge variant="outline" className="mb-4 text-primary border-primary/30">CAPABILITIES</Badge>
              <h2 className="text-4xl md:text-6xl font-black mb-6 tracking-tight">The Future of Code Learning</h2>
              <p className="text-muted-foreground text-xl max-w-2xl mx-auto leading-relaxed">
                Experience high-fidelity simulations of how modern languages interact with the machine and the cloud.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  title: "AI Teacher Mode",
                  desc: "High-quality female voice narration (TTS) explains every execution step like a personal mentor.",
                  icon: Mic2,
                  color: "text-blue-500",
                  bg: "bg-blue-500/10"
                },
                {
                  title: "Time-Travel Debugging",
                  desc: "Click anywhere on the execution timeline to jump the entire memory state back or forward in time.",
                  icon: MousePointer2,
                  color: "text-amber-500",
                  bg: "bg-amber-500/10"
                },
                {
                  title: "Network I/O Simulator",
                  desc: "Visualize fetch calls leaving the event loop, traveling to a mock server, and returning as async callbacks.",
                  icon: Globe,
                  color: "text-emerald-500",
                  bg: "bg-emerald-500/10"
                },
                {
                  title: "Recursive Flame Graphs",
                  desc: "Understand deep recursion patterns like Fibonacci with a real-time heat map of your stack frames.",
                  icon: Flame,
                  color: "text-rose-500",
                  bg: "bg-rose-500/10"
                },
                {
                  title: "Memory Heap Mapping",
                  desc: "Monitor C++ and Java heap allocations. Spot leaks and orphaned blocks in a live 64-bit memory grid.",
                  icon: Database,
                  color: "text-primary",
                  bg: "bg-primary/10"
                },
                {
                  title: "Context-Aware UI",
                  desc: "The interface adapts automatically to your language, rebranding for JS Event Loops or Go Schedulers.",
                  icon: Cpu,
                  color: "text-purple-500",
                  bg: "bg-purple-500/10"
                }
              ].map((feature, i) => (
                <div key={i} className="group p-8 bg-card border border-white/5 rounded-[2.5rem] hover:border-primary/50 hover:shadow-[0_0_50px_rgba(94,154,255,0.1)] transition-all duration-500">
                  <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center mb-8 shadow-inner", feature.bg, feature.color)}>
                    <feature.icon className="w-7 h-7" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
                  <p className="text-muted-foreground text-lg leading-relaxed">
                    {feature.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-32 relative overflow-hidden">
          <div className="absolute inset-0 js-flow-gradient opacity-[0.03]" />
          <div className="container mx-auto px-6 relative">
            <div className="max-w-5xl mx-auto bg-card border border-white/5 p-12 md:p-24 rounded-[4rem] text-center shadow-2xl relative overflow-hidden group">
              <div className="absolute -top-32 -right-32 w-80 h-80 bg-primary/20 rounded-full blur-[120px] group-hover:bg-primary/30 transition-all duration-700" />
              <div className="absolute -bottom-32 -left-32 w-80 h-80 bg-secondary/20 rounded-full blur-[120px] group-hover:bg-secondary/30 transition-all duration-700" />
              
              <h2 className="text-5xl md:text-7xl font-black mb-8 tracking-tighter">Master the Runtime. <br />Level up your logic.</h2>
              <p className="text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed">
                Stop guessing how your code runs. Visualize the invisible with CodeFlow.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                <Link href="/visualizer">
                  <Button size="lg" className="h-20 px-14 text-2xl font-black js-flow-gradient text-white border-none shadow-[0_0_50px_rgba(94,154,255,0.4)] hover:scale-105 transition-all group rounded-[2rem]">
                    Start Visualizing
                    <ArrowRight className="ml-3 w-8 h-8 group-hover:translate-x-2 transition-transform" />
                  </Button>
                </Link>
              </div>

              <div className="mt-16 flex flex-wrap justify-center gap-10 text-xs font-black text-muted-foreground/60 uppercase tracking-[0.2em]">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" /> AI TUTOR INCLUDED
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" /> 6 LANGUAGES SUPPORTED
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" /> ZERO SETUP
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t py-20 bg-muted/10 border-white/5">
        <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="md:col-span-2 flex flex-col gap-6">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 js-flow-gradient rounded-lg flex items-center justify-center text-white">
                <Zap className="w-5 h-5 fill-current" />
              </div>
              <span className="text-2xl font-bold tracking-tight">CodeFlow <span className="text-primary">Visualizer</span></span>
            </div>
            <p className="text-muted-foreground max-w-sm text-sm leading-relaxed">
              Elevating the world's understanding of software runtimes through interactive AI-powered simulation. Built for the next generation of engineers.
            </p>
          </div>
          
          <div className="flex flex-col gap-6">
            <h4 className="text-sm font-black uppercase tracking-widest text-foreground">Product</h4>
            <div className="flex flex-col gap-4 text-sm text-muted-foreground font-medium">
              <a href="#features" className="hover:text-primary transition-colors">Features</a>
              <Link href="/visualizer" className="hover:text-primary transition-colors">Visualizer</Link>
              <a href="#" className="hover:text-primary transition-colors">Pricing</a>
              <a href="#" className="hover:text-primary transition-colors">Changelog</a>
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <h4 className="text-sm font-black uppercase tracking-widest text-foreground">Connect</h4>
            <div className="flex flex-col gap-4 text-sm text-muted-foreground font-medium">
              <a href="https://github.com/salman9653/code-flow-visualizer" className="hover:text-primary transition-colors flex items-center gap-2">
                <Github className="w-4 h-4" /> GitHub
              </a>
              <a href="#" className="hover:text-primary transition-colors">Discord</a>
              <a href="#" className="hover:text-primary transition-colors">Twitter</a>
              <a href="#" className="hover:text-primary transition-colors">Contact</a>
            </div>
          </div>
        </div>
        
        <div className="container mx-auto px-6 mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6 text-[10px] font-black uppercase tracking-widest text-muted-foreground/50">
          <span>© {new Date().getFullYear()} CodeFlow Visualizer. All rights reserved.</span>
          <div className="flex gap-8">
            <a href="#" className="hover:text-foreground">Privacy Policy</a>
            <a href="#" className="hover:text-foreground">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
