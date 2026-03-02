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
  RotateCcw
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

export default function LandingPage() {
  const words = ["Runtime", "Execution", "Event Loop", "Logic", "Flow"];
  const [wordIndex, setWordIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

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
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
            <a href="#features" className="hover:text-primary transition-colors">Features</a>
            <a href="#languages" className="hover:text-primary transition-colors">Languages</a>
            <Link href="/visualizer">
              <Button variant="ghost" size="sm" className="gap-2">
                Sign In
              </Button>
            </Link>
            <Link href="/visualizer">
              <Button size="sm" className="js-flow-gradient text-white border-none shadow-lg shadow-primary/20">
                Launch App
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
            <div className="absolute top-20 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] animate-pulse" />
            <div className="absolute top-40 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-[120px] animate-pulse delay-700" />
          </div>

          <div className="container mx-auto px-6 text-center">
            <Badge variant="outline" className="mb-6 py-1.5 px-4 border-primary/30 text-primary bg-primary/5 rounded-full animate-in fade-in slide-in-from-bottom-3 duration-700">
              <Sparkles className="w-3 h-3 mr-2" />
              Powered by Artificial Intelligence
            </Badge>
            
            <h1 className="text-5xl md:text-8xl font-black tracking-tighter mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100">
              Visualize the <br />
              <span className={cn(
                "inline-block transition-all duration-500 transform",
                isAnimating ? "opacity-0 -translate-y-4 scale-95" : "opacity-100 translate-y-0 scale-100",
                "text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-primary bg-[length:200%_auto] animate-gradient-x"
              )}>
                {words[wordIndex]}
              </span> <br />
              Like Never Before
            </h1>
            
            <p className="max-w-2xl mx-auto text-xl text-muted-foreground mb-12 animate-in fade-in slide-in-from-bottom-5 duration-700 delay-200 leading-relaxed">
              A high-performance programming runtime simulator designed to help developers visualize complex execution flows across multiple languages with real-time AI insights.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-in fade-in slide-in-from-bottom-6 duration-700 delay-300">
              <Link href="/visualizer">
                <Button size="lg" className="h-16 px-10 text-xl font-bold js-flow-gradient text-white border-none shadow-2xl shadow-primary/40 hover:scale-105 transition-all group rounded-2xl">
                  Open Visualizer
                  <ArrowRight className="ml-2 w-6 h-6 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="h-16 px-10 text-xl font-bold rounded-2xl bg-background/50 backdrop-blur-sm border-border/50 hover:bg-muted/50 transition-all">
                View Source
              </Button>
            </div>

            {/* App Preview Mockup */}
            <div className="mt-24 relative max-w-6xl mx-auto animate-in fade-in zoom-in-95 duration-1000 delay-500">
              <div className="absolute -inset-1 bg-gradient-to-r from-primary/30 to-secondary/30 rounded-[2rem] blur-2xl opacity-50" />
              <div className="relative bg-card border rounded-[2rem] shadow-2xl overflow-hidden aspect-video group border-white/10">
                <div className="h-10 bg-muted/50 flex items-center px-6 gap-1.5 border-b border-white/5">
                  <div className="w-3 h-3 rounded-full bg-destructive/50" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/50" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/50" />
                  <div className="ml-4 px-3 py-1 bg-background/50 rounded-md text-[10px] text-muted-foreground font-code">
                    codeflow.visualizer/javascript/event-loop
                  </div>
                </div>
                <div className="p-4 h-full flex gap-4 bg-background overflow-hidden">
                  {/* Mock Editor */}
                  <div className="w-1/3 bg-muted/10 rounded-xl border border-white/5 p-4 font-code text-[11px] leading-relaxed text-left flex flex-col gap-2">
                    <div className="flex gap-2">
                      <span className="text-purple-400">async</span>
                      <span className="text-blue-400">function</span>
                      <span className="text-yellow-400">fetchData</span>
                      <span className="text-gray-400">() {"{"}</span>
                    </div>
                    <div className="pl-4 flex gap-2">
                      <span className="text-purple-400">const</span>
                      <span className="text-gray-400">res =</span>
                      <span className="text-purple-400">await</span>
                      <span className="text-green-400">Promise.resolve</span>
                      <span className="text-gray-400">();</span>
                    </div>
                    <div className="pl-4 flex gap-2">
                      <span className="text-blue-400">console</span>
                      <span className="text-gray-400">.</span>
                      <span className="text-yellow-400">log</span>
                      <span className="text-gray-400">(</span>
                      <span className="text-orange-400">"Done!"</span>
                      <span className="text-gray-400">);</span>
                    </div>
                    <div className="flex text-gray-400">{"}"}</div>
                    <div className="h-px bg-white/5 my-2" />
                    <div className="flex gap-2">
                      <span className="text-blue-400">setTimeout</span>
                      <span className="text-gray-400">(() ={">"} ..., </span>
                      <span className="text-red-400">1000</span>
                      <span className="text-gray-400">);</span>
                    </div>
                    <div className="mt-auto h-20 bg-primary/5 rounded border border-primary/10 flex flex-col justify-center items-center gap-2">
                      <Zap className="w-4 h-4 text-primary animate-pulse" />
                      <span className="text-[8px] uppercase tracking-widest font-black opacity-40">Active Thread</span>
                    </div>
                  </div>

                  {/* Mock Visualization panels */}
                  <div className="flex-1 flex flex-col gap-4 overflow-hidden">
                    {/* Top Row: Stack & Loop */}
                    <div className="grid grid-cols-3 gap-4 shrink-0">
                      <div className="h-28 bg-muted/10 rounded-xl border border-white/5 p-3 flex flex-col gap-2">
                        <div className="text-[8px] uppercase font-bold opacity-30">Call Stack</div>
                        <div className="bg-primary/20 text-primary border border-primary/30 rounded px-2 py-1 text-[9px] font-bold">main()</div>
                        <div className="bg-primary/10 text-primary/60 border border-primary/20 rounded px-2 py-1 text-[9px] font-bold">fetchData()</div>
                      </div>
                      <div className="h-28 bg-muted/10 rounded-xl border border-white/5 p-3 flex flex-col items-center justify-center gap-2">
                        <RotateCcw className="w-6 h-6 text-primary animate-spin-slow" />
                        <div className="text-[8px] uppercase font-bold opacity-30">Event Loop</div>
                        <div className="px-2 py-0.5 bg-primary/10 text-primary text-[7px] rounded-full font-bold">POLLING</div>
                      </div>
                      <div className="h-28 bg-muted/10 rounded-xl border border-white/5 p-3 flex flex-col gap-2 overflow-hidden">
                        <div className="text-[8px] uppercase font-bold opacity-30">Variables</div>
                        <div className="flex justify-between text-[8px] font-code">
                          <span className="text-secondary">state</span>
                          <span className="text-emerald-400">"IDLE"</span>
                        </div>
                        <div className="flex justify-between text-[8px] font-code">
                          <span className="text-secondary">count</span>
                          <span className="text-emerald-400">42</span>
                        </div>
                      </div>
                    </div>

                    {/* Middle: Large Visualizer Area */}
                    <div className="flex-1 bg-muted/5 rounded-2xl border border-white/5 relative overflow-hidden p-6 flex items-center justify-center">
                      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent" />
                      <div className="relative flex flex-col items-center gap-4 text-center">
                        <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary shadow-2xl shadow-primary/20">
                          <Cpu className="w-8 h-8" />
                        </div>
                        <div className="space-y-1">
                          <div className="text-sm font-bold">Simulation Runtime Engine</div>
                          <div className="text-[10px] text-muted-foreground">Ready to process execution trace...</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Play Button Overlay */}
                <div className="absolute inset-0 flex items-center justify-center bg-background/40 backdrop-blur-[4px] opacity-0 group-hover:opacity-100 transition-all duration-500 cursor-pointer">
                  <Link href="/visualizer">
                    <div className="w-24 h-24 rounded-full js-flow-gradient flex items-center justify-center text-white shadow-[0_0_50px_rgba(94,154,255,0.6)] scale-90 group-hover:scale-100 transition-transform">
                      <Play className="w-10 h-10 ml-1 fill-current" />
                    </div>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section id="features" className="py-32 bg-muted/5 relative">
          <div className="container mx-auto px-6">
            <div className="text-center mb-20">
              <h2 className="text-4xl md:text-6xl font-black mb-6 tracking-tight">Built for Deep Learning</h2>
              <p className="text-muted-foreground text-xl max-w-2xl mx-auto leading-relaxed">
                Everything you need to understand how your code actually runs on the machine.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  title: "Multi-Language Support",
                  desc: "JS, Python, Java, C++, and Go. Visualize specialized runtimes like Goroutines and Heap management.",
                  icon: Globe,
                  color: "text-blue-500",
                  bg: "bg-blue-500/10"
                },
                {
                  title: "Single-Request AI",
                  desc: "One click generates deep, contextual explanations for every step using Gemini 2.5 Flash.",
                  icon: Sparkles,
                  color: "text-amber-500",
                  bg: "bg-amber-500/10"
                },
                {
                  title: "Runtime Precision",
                  desc: "Watch the Event Loop, Task Queues, and Call Stack evolve frame by frame in real-time.",
                  icon: Cpu,
                  color: "text-emerald-500",
                  bg: "bg-emerald-500/10"
                },
                {
                  title: "Interactive Playback",
                  desc: "Variable speeds from 0.5x to 10x. Keyboard shortcuts for power users to navigate traces.",
                  icon: Terminal,
                  color: "text-purple-500",
                  bg: "bg-purple-500/10"
                },
                {
                  title: "Memory Mapping",
                  desc: "Monitor heap allocations in C++ and goroutine statuses in Go's specialized runtime view.",
                  icon: Layers,
                  color: "text-rose-500",
                  bg: "bg-rose-500/10"
                },
                {
                  title: "IDE Experience",
                  desc: "A sleek, dark-themed code editor with line-highlighting synchronized to the simulator.",
                  icon: Code2,
                  color: "text-primary",
                  bg: "bg-primary/10"
                }
              ].map((feature, i) => (
                <div key={i} className="group p-8 bg-card border border-white/5 rounded-[2rem] hover:border-primary/50 hover:shadow-[0_0_40px_rgba(94,154,255,0.1)] transition-all duration-500">
                  <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center mb-8", feature.bg, feature.color)}>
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
              
              <h2 className="text-5xl md:text-7xl font-black mb-8 tracking-tighter">Ready to Master <br />the Runtime?</h2>
              <p className="text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed">
                Join thousands of developers using CodeFlow Visualizer to debug and learn complex execution models.
              </p>
              
              <Link href="/visualizer">
                <Button size="lg" className="h-20 px-14 text-2xl font-black js-flow-gradient text-white border-none shadow-[0_0_50px_rgba(94,154,255,0.4)] hover:scale-105 transition-all group rounded-[2rem]">
                  Start Visualizing Now
                  <ArrowRight className="ml-3 w-8 h-8 group-hover:translate-x-2 transition-transform" />
                </Button>
              </Link>

              <div className="mt-16 flex flex-wrap justify-center gap-10 text-base font-bold text-muted-foreground/60 uppercase tracking-widest">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500" /> Free for Students
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500" /> Open Source Core
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500" /> No Setup Required
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t py-20 bg-muted/10 border-white/5">
        <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 js-flow-gradient rounded-lg flex items-center justify-center text-white shadow-sm">
                <Zap className="w-5 h-5 fill-current" />
              </div>
              <span className="text-2xl font-bold tracking-tight">CodeFlow <span className="text-primary">Visualizer</span></span>
            </div>
            <p className="text-muted-foreground max-w-xs text-sm leading-relaxed">
              The ultimate interactive runtime simulator for modern developers. Visualize, learn, and debug with AI.
            </p>
          </div>
          
          <div className="flex gap-20 text-sm font-bold uppercase tracking-widest text-muted-foreground">
            <div className="flex flex-col gap-6">
              <span className="text-foreground">Resources</span>
              <a href="#" className="hover:text-primary transition-colors">Documentation</a>
              <a href="#" className="hover:text-primary transition-colors">API Reference</a>
              <a href="#" className="hover:text-primary transition-colors">Examples</a>
            </div>
            <div className="flex flex-col gap-6">
              <span className="text-foreground">Community</span>
              <a href="#" className="hover:text-primary transition-colors">GitHub</a>
              <a href="#" className="hover:text-primary transition-colors">Discord</a>
              <a href="#" className="hover:text-primary transition-colors">Twitter</a>
            </div>
          </div>

          <div className="text-sm font-medium text-muted-foreground/50 text-center md:text-right">
            © {new Date().getFullYear()} CodeFlow Visualizer. <br />
            Built with ❤️ for the developer community.
          </div>
        </div>
      </footer>
    </div>
  );
}
