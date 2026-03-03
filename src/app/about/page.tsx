"use client";

import React from 'react';
import { Navbar } from '@/components/Navbar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Users, Shield, Cpu, ArrowRight, Github } from 'lucide-react';
import Link from 'next/link';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative pt-24 pb-32 overflow-hidden border-b">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 opacity-30 pointer-events-none">
            <div className="absolute top-20 left-1/4 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px]" />
          </div>

          <div className="container mx-auto px-6 text-center">
            <Badge variant="outline" className="mb-6 text-primary border-primary/30 uppercase tracking-[0.2em] px-6 py-1.5 font-black text-[10px]">Our Mission</Badge>
            <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-10 leading-tight">
              Visualizing the Invisible. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary animate-gradient-x bg-[length:200%_auto]">Empowering Every Engineer.</span>
            </h1>
            <p className="max-w-3xl mx-auto text-2xl text-muted-foreground leading-relaxed mb-16 font-medium">
              We believe that understanding software shouldn't be a guessing game. CodeFlow Visualizer was built to peel back the abstraction layers of modern runtimes, making complex concepts like the Event Loop and Memory Management accessible to everyone.
            </p>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-32 bg-muted/5">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
              <div className="space-y-8 group">
                <div className="w-16 h-16 rounded-[1.5rem] js-flow-gradient flex items-center justify-center text-white shadow-xl shadow-primary/20 group-hover:scale-110 transition-transform duration-500">
                  <Cpu className="w-8 h-8" />
                </div>
                <h3 className="text-3xl font-black tracking-tight">Runtime Fidelity</h3>
                <p className="text-muted-foreground text-lg leading-relaxed font-medium">
                  Our simulator isn't just a toy. We strive for high-fidelity representations of how languages like JavaScript, Go, and C++ actually interact with the CPU and Memory.
                </p>
              </div>
              <div className="space-y-8 group">
                <div className="w-16 h-16 rounded-[1.5rem] js-flow-gradient flex items-center justify-center text-white shadow-xl shadow-primary/20 group-hover:scale-110 transition-transform duration-500">
                  <Users className="w-8 h-8" />
                </div>
                <h3 className="text-3xl font-black tracking-tight">Built for Education</h3>
                <p className="text-muted-foreground text-lg leading-relaxed font-medium">
                  Education is at our core. With AI-driven narration and batch-generated explanations, we turn code execution into a personalized storytelling experience.
                </p>
              </div>
              <div className="space-y-8 group">
                <div className="w-16 h-16 rounded-[1.5rem] js-flow-gradient flex items-center justify-center text-white shadow-xl shadow-primary/20 group-hover:scale-110 transition-transform duration-500">
                  <Shield className="w-8 h-8" />
                </div>
                <h3 className="text-3xl font-black tracking-tight">Open Standards</h3>
                <p className="text-muted-foreground text-lg leading-relaxed font-medium">
                  We believe in transparency. Our tools are built on modern web standards and we contribute back to the developer community through open documentation.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-40 border-t">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-5xl font-black mb-16 text-center tracking-tighter">The CodeFlow Story</h2>
              <div className="space-y-10 text-xl text-muted-foreground leading-relaxed font-medium">
                <p>
                  CodeFlow Visualizer started as a simple prototype. Our goal was simple: visualize why an <code>await</code> keyword behaved differently in a <code>for</code> loop than in a <code>for-each</code>.
                </p>
                <p>
                  As we shared the tool with fellow engineers, we realized the problem was much larger. Junior developers struggled with recursion, senior developers faced memory leaks in C++, and everyone was confused by the intricacies of the Go scheduler.
                </p>
                <p>
                  Today, CodeFlow is a comprehensive suite of high-performance simulators powered by Gemini 2.5, helping thousands of developers master their craft every single day.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-32 border-t bg-muted/10">
          <div className="container mx-auto px-6 text-center">
            <h2 className="text-5xl font-black mb-12 tracking-tighter">Ready to see your code?</h2>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
              <Link href="/visualizer">
                <Button size="lg" className="h-20 px-12 text-2xl font-black js-flow-gradient text-white border-none shadow-2xl shadow-primary/20 hover:scale-105 transition-all group rounded-2xl uppercase tracking-widest">
                  Launch Visualizer
                  <ArrowRight className="ml-3 w-8 h-8 group-hover:translate-x-2 transition-transform" />
                </Button>
              </Link>
              <a href="https://github.com/salman9653/code-flow-visualizer" target="_blank" rel="noopener noreferrer">
                <Button size="lg" variant="outline" className="h-20 px-12 text-2xl font-black rounded-2xl bg-background/50 backdrop-blur-sm border-border/50 hover:bg-muted/50 transition-all gap-4 uppercase tracking-widest">
                  <Github className="w-8 h-8" />
                  View Source
                </Button>
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t py-16 bg-muted/10">
        <div className="container mx-auto px-6 text-center text-[10px] font-black text-muted-foreground/40 uppercase tracking-[0.3em]">
          © {new Date().getFullYear()} CodeFlow Visualizer. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
