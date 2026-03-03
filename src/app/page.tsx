"use client";

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { 
  Zap, 
  Globe, 
  Terminal, 
  Cpu, 
  ArrowRight,
  CheckCircle2,
  Play,
  RotateCcw,
  Mic2,
  Database,
  Flame,
  MousePointer2,
  Github,
  HelpCircle,
  Sparkles
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { Navbar } from '@/components/Navbar';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function LandingPage() {
  const words = ["Execution", "Recursion", "Memory", "Async I/O", "Logic"];
  const [wordIndex, setWordIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // Scale up from 0.8 to 1.0 as it approaches center
  const scale = useTransform(scrollYProgress, [0, 0.3, 0.5], [0.8, 1, 1]);
  // Dramatic tilt back as it passes the center - significantly increased
  const rotateX = useTransform(scrollYProgress, [0.5, 0.8, 1], [0, 65, 85]);
  // Move it away as it tilts - doubled the translation for more depth
  const translateY = useTransform(scrollYProgress, [0.5, 1], [0, -400]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.4, 1, 1, 0.1]);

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
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative pt-24 pb-32">
          {/* Background Blobs */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 opacity-30 pointer-events-none">
            <div className="absolute top-20 left-1/4 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] animate-pulse" />
            <div className="absolute top-40 right-1/4 w-[500px] h-[500px] bg-secondary/20 rounded-full blur-[120px] animate-pulse delay-700" />
          </div>

          <div className="container mx-auto px-6 text-center">
            <div className="inline-flex items-center gap-3 mb-10 p-1.5 pr-8 rounded-full border border-primary/20 bg-primary/5 group hover:border-primary/40 transition-all cursor-default">
              <div className="rounded-full p-2 js-flow-gradient text-white shadow-lg shadow-primary/20">
                <Sparkles className="w-3.5 h-3.5 animate-pulse" />
              </div>
              <span className="text-[10px] md:text-xs font-black uppercase tracking-[0.2em] text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                AI-Powered High-Fidelity Runtime Simulator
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
                <Button size="lg" className="h-20 px-12 text-2xl font-black js-flow-gradient text-white border-none shadow-2xl shadow-primary/40 hover:scale-105 transition-all group rounded-2xl">
                  Launch Visualizer
                  <ArrowRight className="ml-3 w-8 h-8 group-hover:translate-x-2 transition-transform" />
                </Button>
              </Link>
              <a href="https://github.com/salman9653/code-flow-visualizer" target="_blank" rel="noopener noreferrer">
                <Button size="lg" variant="outline" className="h-20 px-12 text-2xl font-black rounded-2xl bg-background/50 backdrop-blur-sm border-border/50 hover:bg-muted/50 transition-all gap-4">
                  <Github className="w-8 h-8" />
                  View Source
                </Button>
              </a>
            </div>

            {/* App Preview Mockup with Scroll Animation */}
            <div ref={containerRef} className="mt-32 relative max-w-6xl mx-auto perspective-[1200px]">
              <motion.div 
                style={{ scale, rotateX, translateY, opacity }}
                className="relative origin-top"
              >
                <div className="absolute -inset-4 bg-gradient-to-r from-primary/30 to-secondary/30 rounded-[4rem] blur-[100px] opacity-40" />
                <div className="relative bg-card border rounded-[3rem] shadow-2xl overflow-hidden aspect-[16/10] group border-white/10 flex flex-col">
                  {/* Browser Top Bar */}
                  <div className="h-14 bg-muted/40 flex items-center px-8 gap-2 border-b border-white/5 shrink-0">
                    <div className="flex gap-1.5">
                      <div className="w-3.5 h-3.5 rounded-full bg-destructive/50" />
                      <div className="w-3.5 h-3.5 rounded-full bg-amber-500/50" />
                      <div className="w-3.5 h-3.5 rounded-full bg-emerald-500/50" />
                    </div>
                    <div className="ml-8 flex-1 max-w-lg h-8 bg-background/40 rounded-full flex items-center px-6 gap-3 text-[11px] text-muted-foreground/60 font-code border border-white/5">
                      <Globe className="w-3.5 h-3.5" />
                      codeflow.visualizer/v2/js-runtime
                    </div>
                  </div>

                  {/* Mock Visualizer Content */}
                  <div className="flex-1 p-8 flex gap-8 overflow-hidden bg-background">
                    {/* Editor */}
                    <div className="w-[38%] bg-muted/10 rounded-[2rem] border border-white/5 p-6 font-code text-[12px] leading-relaxed text-left relative overflow-hidden">
                      <div className="text-purple-400">async <span className="text-blue-400">function</span> <span className="text-yellow-400">fetchData</span>() {"{"}</div>
                      <div className="pl-4 text-purple-400">const <span className="text-gray-300">res =</span> await <span className="text-emerald-400">api.get</span>("/user");</div>
                      <div className="pl-4 text-blue-400">console<span className="text-gray-400">.</span><span className="text-yellow-400">log</span>(<span className="text-orange-300">"Data ready!"</span>);</div>
                      <div className="text-gray-400">{"}"}</div>
                      <div className="mt-2 text-blue-400">fetchData();</div>
                      
                      <div className="absolute left-0 top-[32px] right-0 h-7 bg-primary/15 border-l-4 border-primary" />
                      <div className="absolute left-3 top-[40px] w-2.5 h-2.5 rounded-full bg-primary animate-pulse shadow-[0_0_15px_rgba(94,154,255,1)]" />
                    </div>

                    {/* Visualization */}
                    <div className="flex-1 flex flex-col gap-6">
                      <div className="grid grid-cols-3 gap-6">
                        <div className="h-28 bg-muted/20 rounded-2xl border border-white/5 p-4 flex flex-col gap-2">
                          <div className="text-[9px] font-black uppercase tracking-widest opacity-30">Stack</div>
                          <div className="bg-primary/20 text-primary border border-primary/30 rounded-lg px-3 py-2 text-[10px] font-bold">main()</div>
                        </div>
                        <div className="h-28 bg-muted/20 rounded-2xl border border-white/5 p-4 flex flex-col items-center justify-center gap-2">
                          <RotateCcw className="w-6 h-6 text-primary animate-spin-slow" />
                          <div className="text-[9px] font-black tracking-widest opacity-30 uppercase">Event Loop</div>
                          <div className="px-3 py-1 bg-primary/10 text-primary text-[8px] rounded-full font-black">POLLING</div>
                        </div>
                        <div className="h-28 bg-muted/20 rounded-2xl border border-white/5 p-4 flex flex-col gap-2">
                          <div className="text-[9px] font-black opacity-30 uppercase tracking-widest">Variables</div>
                          <div className="flex justify-between text-[10px] font-code opacity-70">
                            <span className="text-secondary font-bold">userId</span>
                            <span className="text-emerald-400">101</span>
                          </div>
                        </div>
                      </div>

                      <div className="h-40 bg-muted/10 rounded-2xl border border-white/5 p-4 flex flex-col gap-3">
                        <div className="text-[9px] font-black uppercase tracking-widest opacity-30">Flame Graph</div>
                        <div className="flex-1 flex items-end gap-1">
                          {[40, 70, 45, 90, 60, 100, 30, 80, 55, 95, 20, 75, 40, 60, 85].map((h, i) => (
                            <div key={i} className="flex-1 bg-secondary/20 border-t border-secondary/40 rounded-t-md" style={{ height: `${h}%` }} />
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Bottom Bar */}
                  <div className="h-20 bg-muted/30 border-t border-white/5 flex items-center px-12 justify-between shrink-0">
                    <div className="flex gap-6 items-center">
                      <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center text-emerald-500 shadow-lg shadow-emerald-500/10"><Play className="w-5 h-5 fill-current" /></div>
                      <div className="flex flex-col">
                        <div className="font-code text-[11px] font-black tracking-tighter">STEP 12 / 45</div>
                        <div className="text-[8px] opacity-40 font-black uppercase tracking-widest">Execution Active</div>
                      </div>
                    </div>
                    <div className="flex-1 max-md:hidden h-2 bg-muted rounded-full mx-14 relative overflow-hidden">
                      <div className="absolute inset-0 js-flow-gradient w-[40%] rounded-full shadow-[0_0_20px_rgba(94,154,255,0.6)]" />
                    </div>
                    <div className="flex gap-5">
                      <div className="px-5 py-2 rounded-xl bg-secondary/10 text-secondary text-[11px] font-black border border-secondary/20 flex items-center gap-3">
                        <Mic2 className="w-4 h-4" /> TEACHER MODE
                      </div>
                      <div className="px-5 py-2 rounded-xl js-flow-gradient text-white text-[11px] font-black border-none shadow-xl shadow-primary/20">
                        AI EXPLAIN
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section id="features" className="py-32 bg-muted/5 border-t">
          <div className="container mx-auto px-6">
            <div className="text-center mb-24">
              <Badge variant="outline" className="mb-6 text-primary border-primary/30 font-black uppercase tracking-[0.2em] px-5 py-1.5">CAPABILITIES</Badge>
              <h2 className="text-4xl md:text-6xl font-black mb-8 tracking-tighter">The Future of Code Learning</h2>
              <p className="text-muted-foreground text-xl max-w-2xl mx-auto leading-relaxed font-medium">
                Experience high-fidelity simulations of how modern languages interact with the machine and the cloud.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {[
                {
                  title: "AI Teacher Mode",
                  desc: "High-quality female voice narration (TTS) explains every execution step like a personal mentor.",
                  icon: Mic2,
                  color: "text-blue-500",
                  bg: "bg-blue-500/10"
                },
                {
                  title: "AI 'What If?' Analysis",
                  desc: "Simulate hypothetical changes to your code without editing it to see how the trace would change.",
                  icon: HelpCircle,
                  color: "text-purple-500",
                  bg: "bg-purple-500/10"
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
                }
              ].map((feature, i) => (
                <div key={i} className="group p-10 bg-card border border-white/5 rounded-[3rem] hover:border-primary/50 hover:shadow-[0_0_80px_rgba(94,154,255,0.1)] transition-all duration-500">
                  <div className={cn("w-16 h-16 rounded-2xl flex items-center justify-center mb-8 shadow-inner", feature.bg, feature.color)}>
                    <feature.icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-black mb-4 tracking-tight">{feature.title}</h3>
                  <p className="text-muted-foreground text-lg leading-relaxed font-medium">
                    {feature.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-40 relative">
          <div className="container mx-auto px-6 relative">
            <div className="max-w-5xl mx-auto bg-card border border-white/5 p-16 md:p-32 rounded-[5rem] text-center shadow-2xl relative overflow-hidden group">
              <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary/20 rounded-full blur-[150px] group-hover:bg-primary/30 transition-all duration-1000" />
              <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-secondary/20 rounded-full blur-[150px] group-hover:bg-secondary/30 transition-all duration-1000" />
              
              <h2 className="text-5xl md:text-8xl font-black mb-10 tracking-tighter">Master the Runtime. <br />Level up your logic.</h2>
              <p className="text-2xl text-muted-foreground mb-16 max-w-3xl mx-auto leading-relaxed font-medium">
                Stop guessing how your code runs. Visualize the invisible with CodeFlow.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
                <Link href="/visualizer">
                  <Button size="lg" className="h-24 px-16 text-3xl font-black js-flow-gradient text-white border-none shadow-[0_0_60px_rgba(94,154,255,0.4)] hover:scale-105 transition-all group rounded-[2.5rem]">
                    Start Visualizing
                    <ArrowRight className="ml-4 w-10 h-10 group-hover:translate-x-3 transition-transform" />
                  </Button>
                </Link>
              </div>

              <div className="mt-20 flex flex-wrap justify-center gap-12 text-xs font-black text-muted-foreground/60 uppercase tracking-[0.3em]">
                <div className="flex items-center gap-4">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500" /> AI TUTOR INCLUDED
                </div>
                <div className="flex items-center gap-4">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500" /> 6 LANGUAGES SUPPORTED
                </div>
                <div className="flex items-center gap-4">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500" /> ZERO SETUP
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t py-24 bg-muted/10 border-white/5">
        <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-16">
          <div className="md:col-span-2 flex flex-col gap-8">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 js-flow-gradient rounded-xl flex items-center justify-center text-white shadow-lg shadow-primary/20">
                <Zap className="w-6 h-6 fill-current" />
              </div>
              <span className="text-3xl font-black tracking-tighter">CodeFlow <span className="text-primary">Visualizer</span></span>
            </div>
            <p className="text-muted-foreground max-w-md text-lg leading-relaxed font-medium">
              Elevating the world's understanding of software runtimes through interactive AI-powered simulation. Built for the next generation of engineers.
            </p>
          </div>
          
          <div className="flex flex-col gap-8">
            <h4 className="text-sm font-black uppercase tracking-widest text-foreground">Product</h4>
            <div className="flex flex-col gap-5 text-base text-muted-foreground font-bold uppercase tracking-tight">
              <a href="#features" className="hover:text-primary transition-colors">Features</a>
              <Link href="/visualizer" className="hover:text-primary transition-colors">Visualizer</Link>
              <Link href="/pricing" className="hover:text-primary transition-colors">Pricing</Link>
              <a href="#" className="hover:text-primary transition-colors">Changelog</a>
            </div>
          </div>

          <div className="flex flex-col gap-8">
            <h4 className="text-sm font-black uppercase tracking-widest text-foreground">Connect</h4>
            <div className="flex flex-col gap-5 text-base text-muted-foreground font-bold uppercase tracking-tight">
              <a href="https://github.com/salman9653/code-flow-visualizer" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors flex items-center gap-3">
                <Github className="w-5 h-5" /> GitHub
              </a>
              <a href="#" className="hover:text-primary transition-colors">Discord</a>
              <a href="#" className="hover:text-primary transition-colors">Twitter</a>
              <a href="#" className="hover:text-primary transition-colors">Contact</a>
            </div>
          </div>
        </div>
        
        <div className="container mx-auto px-6 mt-24 pt-10 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-8 text-[11px] font-black uppercase tracking-[0.2em] text-muted-foreground/40">
          <span>© {new Date().getFullYear()} CodeFlow Visualizer. All rights reserved.</span>
          <div className="flex gap-10">
            <a href="#" className="hover:text-foreground transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-foreground transition-colors">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
