"use client";

import React from 'react';
import { Navbar } from '@/components/Navbar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Zap, Users, Shield, Cpu, ArrowRight, Github } from 'lucide-react';
import Link from 'next/link';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background flex flex-col overflow-x-hidden">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative pt-20 pb-32 overflow-hidden border-b">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 opacity-30 pointer-events-none">
            <div className="absolute top-20 left-1/4 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px]" />
          </div>

          <div className="container mx-auto px-6 text-center">
            <Badge variant="outline" className="mb-4 text-primary border-primary/30 uppercase tracking-widest px-4 py-1">Our Mission</Badge>
            <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-8 leading-tight">
              Visualizing the Invisible. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary animate-gradient-x bg-[length:200%_auto]">Empowering Every Engineer.</span>
            </h1>
            <p className="max-w-3xl mx-auto text-xl text-muted-foreground leading-relaxed mb-12">
              We believe that understanding software shouldn't be a guessing game. CodeFlow Visualizer was built to peel back the abstraction layers of modern runtimes, making complex concepts like the Event Loop and Memory Management accessible to everyone.
            </p>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-24 bg-muted/5">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              <div className="space-y-6">
                <div className="w-12 h-12 rounded-2xl js-flow-gradient flex items-center justify-center text-white">
                  <Cpu className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold">Runtime Fidelity</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Our simulator isn't just a toy. We strive for high-fidelity representations of how languages like JavaScript, Go, and C++ actually interact with the CPU and Memory.
                </p>
              </div>
              <div className="space-y-6">
                <div className="w-12 h-12 rounded-2xl js-flow-gradient flex items-center justify-center text-white">
                  <Users className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold">Built for Education</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Education is at our core. With AI-driven narration and batch-generated explanations, we turn code execution into a personalized storytelling experience.
                </p>
              </div>
              <div className="space-y-6">
                <div className="w-12 h-12 rounded-2xl js-flow-gradient flex items-center justify-center text-white">
                  <Shield className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold">Open Standards</h3>
                <p className="text-muted-foreground leading-relaxed">
                  We believe in transparency. Our tools are built on modern web standards and we contribute back to the developer community through open documentation.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-32 border-t">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-4xl font-black mb-12 text-center">The CodeFlow Story</h2>
              <div className="space-y-8 text-lg text-muted-foreground leading-relaxed">
                <p>
                  CodeFlow Visualizer started as a simple prototype in a Google Cloud Workstation. Our goal was simple: visualize why an <code>await</code> keyword behaved differently in a <code>for</code> loop than in a <code>forEach</code>.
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
        <section className="py-24 border-t bg-muted/10">
          <div className="container mx-auto px-6 text-center">
            <h2 className="text-4xl font-black mb-8">Ready to see your code?</h2>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link href="/visualizer">
                <Button size="lg" className="h-16 px-10 text-xl font-bold js-flow-gradient text-white border-none shadow-xl shadow-primary/20 hover:scale-105 transition-all group rounded-2xl">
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
          </div>
        </section>
      </main>

      <footer className="border-t py-12 bg-muted/10">
        <div className="container mx-auto px-6 text-center text-xs font-black text-muted-foreground/50 uppercase tracking-widest">
          © {new Date().getFullYear()} CodeFlow Visualizer. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
