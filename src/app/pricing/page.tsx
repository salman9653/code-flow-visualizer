"use client";

import React from 'react';
import { Navbar } from '@/components/Navbar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Check, Zap, Sparkles, Globe, Terminal, Database } from 'lucide-react';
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
    <div className="min-h-screen bg-background flex flex-col overflow-x-hidden">
      <Navbar />

      <main className="flex-1">
        <section className="pt-24 pb-32 text-center container mx-auto px-6">
          <Badge variant="outline" className="mb-4 text-primary border-primary/30 uppercase tracking-widest px-4 py-1">Pricing</Badge>
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-8">
            Invest in your <span className="text-primary">Logic.</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-16 font-medium">
            Choose the plan that fits your growth. From basic stack visualization to advanced AI-led narration.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {plans.map((plan, i) => (
              <div 
                key={i} 
                className={`relative p-10 rounded-[3rem] border bg-card flex flex-col items-start text-left transition-all duration-500 hover:scale-[1.02] ${plan.popular ? 'border-primary shadow-[0_0_80px_rgba(94,154,255,0.1)] ring-1 ring-primary/50' : 'border-border/50 hover:border-primary/30'}`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 js-flow-gradient text-white text-[10px] font-black rounded-full shadow-lg">
                    MOST POPULAR
                  </div>
                )}
                
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-6 ${plan.popular ? 'bg-primary/20 text-primary' : 'bg-muted/20 text-muted-foreground'}`}>
                  <plan.icon className="w-6 h-6" />
                </div>
                
                <h3 className="text-3xl font-black mb-2">{plan.name}</h3>
                <div className="flex items-baseline gap-1 mb-4">
                  <span className="text-5xl font-black">${plan.price}</span>
                  <span className="text-muted-foreground font-bold">/mo</span>
                </div>
                <p className="text-muted-foreground mb-8 text-sm font-medium leading-relaxed">
                  {plan.description}
                </p>

                <div className="space-y-4 mb-10 flex-1">
                  {plan.features.map((feature, j) => (
                    <div key={j} className="flex items-center gap-3 text-sm font-bold text-foreground/80">
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center ${plan.popular ? 'bg-primary/10 text-primary' : 'bg-emerald-500/10 text-emerald-500'}`}>
                        <Check className="w-3 h-3" />
                      </div>
                      {feature}
                    </div>
                  ))}
                </div>

                <Link href="/visualizer" className="w-full">
                  <Button 
                    variant={plan.variant} 
                    className={`w-full h-14 rounded-2xl text-lg font-black transition-all ${plan.popular ? 'js-flow-gradient text-white border-none shadow-lg shadow-primary/20' : ''}`}
                  >
                    {plan.buttonText}
                  </Button>
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-32 bg-muted/5 border-t">
          <div className="container mx-auto px-6 max-w-4xl">
            <h2 className="text-4xl font-black text-center mb-16">Frequently Asked Questions</h2>
            <div className="grid grid-cols-1 gap-8">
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
                }
              ].map((faq, i) => (
                <div key={i} className="p-8 bg-card border border-border/50 rounded-[2rem] space-y-4">
                  <h4 className="text-xl font-bold flex items-center gap-3">
                    <Sparkles className="w-5 h-5 text-primary" />
                    {faq.q}
                  </h4>
                  <p className="text-muted-foreground leading-relaxed">
                    {faq.a}
                  </p>
                </div>
              ))}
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
