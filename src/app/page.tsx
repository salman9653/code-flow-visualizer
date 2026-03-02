"use client";

import React from 'react';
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
  ChevronRight
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

export default function LandingPage() {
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
            <Badge variant="outline" className="mb-6 py-1 px-4 border-primary/30 text-primary bg-primary/5 rounded-full animate-in fade-in slide-in-from-bottom-3 duration-700">
              <Sparkles className="w-3 h-3 mr-2" />
              Powered by Gemini 2.5 Flash
            </Badge>
            
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100">
              Visualize the <span className="text-transparent bg-clip-text js-flow-gradient">Runtime</span> <br />
              Like Never Before
            </h1>
            
            <p className="max-w-2xl mx-auto text-xl text-muted-foreground mb-12 animate-in fade-in slide-in-from-bottom-5 duration-700 delay-200">
              A high-performance programming runtime simulator designed to help developers visualize execution flows across multiple languages with real-time AI insights.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-in fade-in slide-in-from-bottom-6 duration-700 delay-300">
              <Link href="/visualizer">
                <Button size="lg" className="h-14 px-10 text-lg font-bold js-flow-gradient text-white border-none shadow-2xl shadow-primary/40 hover:scale-105 transition-all group">
                  Open Visualizer
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="h-14 px-10 text-lg font-bold rounded-xl bg-background/50 backdrop-blur-sm border-border/50 hover:bg-muted/50 transition-all">
                View Source
              </Button>
            </div>

            {/* App Preview Mockup */}
            <div className="mt-20 relative max-w-5xl mx-auto animate-in fade-in zoom-in-95 duration-1000 delay-500">
              <div className="absolute -inset-1 bg-gradient-to-r from-primary/30 to-secondary/30 rounded-2xl blur-2xl opacity-50" />
              <div className="relative bg-card border rounded-2xl shadow-2xl overflow-hidden aspect-video group">
                <div className="h-8 bg-muted/50 flex items-center px-4 gap-1.5 border-b">
                  <div className="w-3 h-3 rounded-full bg-destructive/50" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/50" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/50" />
                </div>
                <div className="p-8 h-full flex gap-6 bg-background">
                  <div className="w-1/3 bg-muted/20 rounded-xl animate-pulse" />
                  <div className="flex-1 space-y-4">
                    <div className="h-8 bg-muted/30 rounded-lg w-3/4 animate-pulse" />
                    <div className="h-32 bg-primary/5 rounded-xl border border-primary/20 animate-pulse" />
                    <div className="grid grid-cols-2 gap-4">
                      <div className="h-20 bg-muted/20 rounded-xl animate-pulse" />
                      <div className="h-20 bg-muted/20 rounded-xl animate-pulse" />
                    </div>
                  </div>
                </div>
                {/* Play Button Overlay */}
                <div className="absolute inset-0 flex items-center justify-center bg-background/20 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 cursor-pointer">
                  <Link href="/visualizer">
                    <div className="w-20 h-20 rounded-full js-flow-gradient flex items-center justify-center text-white shadow-2xl shadow-primary/50">
                      <PlayIcon className="w-8 h-8 ml-1 fill-current" />
                    </div>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section id="features" className="py-32 bg-muted/10 relative">
          <div className="container mx-auto px-6">
            <div className="text-center mb-20">
              <h2 className="text-3xl md:text-5xl font-bold mb-6 tracking-tight">Built for Deep Learning</h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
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
                <div key={i} className="group p-8 bg-card border rounded-2xl hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/10 transition-all duration-300">
                  <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center mb-6", feature.bg, feature.color)}>
                    <feature.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {feature.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-32 relative overflow-hidden">
          <div className="absolute inset-0 js-flow-gradient opacity-10" />
          <div className="container mx-auto px-6 relative">
            <div className="max-w-4xl mx-auto bg-card border border-primary/20 p-12 md:p-20 rounded-[3rem] text-center shadow-2xl relative overflow-hidden group">
              <div className="absolute -top-24 -right-24 w-64 h-64 bg-primary/20 rounded-full blur-[100px] group-hover:bg-primary/30 transition-colors" />
              <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-secondary/20 rounded-full blur-[100px] group-hover:bg-secondary/30 transition-colors" />
              
              <h2 className="text-4xl md:text-6xl font-black mb-8 tracking-tight">Ready to Master the <br />Runtime?</h2>
              <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto">
                Join thousands of developers using CodeFlow Visualizer to debug and learn complex execution models.
              </p>
              
              <Link href="/visualizer">
                <Button size="lg" className="h-16 px-12 text-xl font-bold js-flow-gradient text-white border-none shadow-2xl shadow-primary/40 hover:scale-105 transition-all group">
                  Start Visualizing Now
                  <ArrowRight className="ml-2 w-6 h-6 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>

              <div className="mt-12 flex flex-wrap justify-center gap-8 text-sm font-medium text-muted-foreground opacity-70">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" /> Free for Students
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" /> Open Source Core
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" /> No Setup Required
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t py-12 bg-muted/30">
        <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 js-flow-gradient rounded flex items-center justify-center text-white shadow-sm">
              <Zap className="w-4 h-4 fill-current" />
            </div>
            <span className="text-lg font-bold tracking-tight">CodeFlow <span className="text-primary">Visualizer</span></span>
          </div>
          
          <div className="flex gap-12 text-sm text-muted-foreground">
            <div className="flex flex-col gap-4">
              <span className="font-bold text-foreground">Resources</span>
              <a href="#" className="hover:text-primary">Documentation</a>
              <a href="#" className="hover:text-primary">API Reference</a>
              <a href="#" className="hover:text-primary">Examples</a>
            </div>
            <div className="flex flex-col gap-4">
              <span className="font-bold text-foreground">Community</span>
              <a href="#" className="hover:text-primary">GitHub</a>
              <a href="#" className="hover:text-primary">Discord</a>
              <a href="#" className="hover:text-primary">Twitter</a>
            </div>
          </div>

          <div className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} CodeFlow Visualizer. Built with ❤️ for developers.
          </div>
        </div>
      </footer>
    </div>
  );
}

function PlayIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      {...props}
    >
      <polygon points="5 3 19 12 5 21 5 3" />
    </svg>
  );
}
