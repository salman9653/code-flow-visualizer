"use client";

import React from 'react';
import { Navbar } from '@/components/Navbar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Check, Zap, Sparkles, Terminal, Database } from 'lucide-react';
import Link from 'next/link';

export default function PricingPage() {
  const plans = [
    {
      name: "Free",
      price: "0",
      description: "Perfect for students and casual learners.",
      features: [
        "All Basic Language Runtimes",
        "Visual Call Stack & Variables",
        "5 AI Trace Explanations / day",
        "Public Snippets only",
        "Community Support"
      ],
      buttonText: "Start Learning",
      variant: "outline" as const,
      icon: Terminal
    },
    {
      name: "Pro",
      price: "12",
      description: "The ultimate tool for professional developers.",
      features: [
        "Unlimited AI Trace Explanations",
        "Full AI Audio Narration",
        "Advanced Heap & Flame Graphs",
        "Private Code Snippets",
        "Cloud Sync Across Devices",
        "Priority Support"
      ],
      buttonText: "Go Pro Now",
      variant: "default" as const,
      popular: true,
      icon: Zap
    },
    {
      name: "Enterprise",
      price: "49",
      description: "Built for teams and educational institutions.",
      features: [
        "Custom Shared Workspaces",
        "SSO & Role-Based Access",
        "Custom Runtime Configurations",
        "API Access for LMS Integration",
        "Dedicated Success Manager",
        "White-label Embedding"
      ],
      buttonText: "Contact Sales",
      variant: "outline" as const,
      icon: Database
    }
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />

      <main className="flex-1">
        <section className="pt-24 pb-40 text-center container mx-auto px-6">
          <Badge variant="outline" className="mb-6 text-primary border-primary/30 uppercase tracking-[0.3em] px-6 py-1.5 font-black text-[10px]">Pricing</Badge>
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-10 leading-tight">
            Invest in your <span className="text-primary">Logic.</span>
          </h1>
          <p className="text-2xl text-muted-foreground max-w-2xl mx-auto mb-20 font-medium leading-relaxed">
            Choose the plan that fits your growth. From basic stack visualization to advanced AI-led narration.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-7xl mx-auto">
            {plans.map((plan, i) => (
              <div 
                key={i} 
                className={`relative p-12 rounded-[4rem] border bg-card flex flex-col items-start text-left transition-all duration-500 hover:scale-[1.03] ${plan.popular ? 'border-primary shadow-[0_0_100px_rgba(94,154,255,0.15)] ring-2 ring-primary/20' : 'border-border/50 hover:border-primary/30'}`}
              >
                {plan.popular && (
                  <div className="absolute -top-5 left-1/2 -translate-x-1/2 px-6 py-1.5 js-flow-gradient text-white text-[11px] font-black rounded-full shadow-2xl tracking-[0.1em] uppercase">
                    MOST POPULAR
                  </div>
                )}
                
                <div className={`w-16 h-16 rounded-[1.5rem] flex items-center justify-center mb-8 ${plan.popular ? 'bg-primary/20 text-primary' : 'bg-muted/20 text-muted-foreground'}`}>
                  <plan.icon className="w-8 h-8" />
                </div>
                
                <h3 className="text-4xl font-black mb-3 tracking-tight">{plan.name}</h3>
                <div className="flex items-baseline gap-2 mb-6">
                  <span className="text-6xl font-black tracking-tighter">${plan.price}</span>
                  <span className="text-muted-foreground font-black text-lg uppercase tracking-widest opacity-40">/mo</span>
                </div>
                <p className="text-muted-foreground mb-10 text-base font-medium leading-relaxed">
                  {plan.description}
                </p>

                <div className="space-y-5 mb-12 flex-1 w-full">
                  {plan.features.map((feature, j) => (
                    <div key={j} className="flex items-center gap-4 text-[15px] font-bold text-foreground/80">
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${plan.popular ? 'bg-primary/10 text-primary' : 'bg-emerald-500/10 text-emerald-500'}`}>
                        <Check className="w-3.5 h-3.5" />
                      </div>
                      {feature}
                    </div>
                  ))}
                </div>

                <Link href="/visualizer" className="w-full">
                  <Button 
                    variant={plan.variant} 
                    className={`w-full h-16 rounded-2xl text-xl font-black transition-all uppercase tracking-widest ${plan.popular ? 'js-flow-gradient text-white border-none shadow-xl shadow-primary/20' : 'hover:bg-muted'}`}
                  >
                    {plan.buttonText}
                  </Button>
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-40 bg-muted/5 border-t">
          <div className="container mx-auto px-6 max-w-5xl">
            <h2 className="text-5xl font-black text-center mb-24 tracking-tighter">Frequently Asked Questions</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              {[
                {
                  q: "What's the difference between AI Trace and AI Narration?",
                  a: "AI Trace provides written explanations for every step in a single request. AI Narration uses high-quality TTS to speak those explanations as the simulation plays, effectively acting as a teacher."
                },
                {
                  q: "Can I use CodeFlow for team code reviews?",
                  a: "Absolutely. Our Enterprise plan includes Workspaces where you can share traces and snippets with teammates for deep-dive technical reviews."
                },
                {
                  q: "Which languages are currently supported?",
                  a: "We currently support high-fidelity simulations for JavaScript, TypeScript, Python, Java, C++, and Go. More runtimes are added monthly."
                },
                {
                  q: "Is there a free trial for Pro features?",
                  a: "Yes, you can experience all Pro features including full Narration and Heap Maps for a limited time when you create a new account."
                }
              ].map((faq, i) => (
                <div key={i} className="p-10 bg-card border border-border/50 rounded-[3rem] space-y-6 hover:border-primary/20 transition-colors">
                  <h4 className="text-2xl font-black flex items-center gap-4 tracking-tight">
                    <Sparkles className="w-6 h-6 text-primary shrink-0" />
                    {faq.q}
                  </h4>
                  <p className="text-muted-foreground text-lg leading-relaxed font-medium">
                    {faq.a}
                  </p>
                </div>
              ))}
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
