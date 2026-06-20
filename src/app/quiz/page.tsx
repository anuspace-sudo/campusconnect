
"use client"

import { useState, useEffect } from 'react';
import { aiDiscoveryQuizDomainMatch } from '@/ai/flows/ai-discovery-quiz-domain-match-flow';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { BrainCircuit, CheckCircle2, ChevronRight, RefreshCcw, Loader2 } from 'lucide-react';
import Link from 'next/link';

const questions = [
  {
    id: 1,
    question: "How do you prefer to solve problems?",
    options: [
      { text: "Through creative visual design and user experience", value: "Creative, Visual, User-focused" },
      { text: "By diving into complex logic and data structures", value: "Logical, Structural, Data-focused" },
      { text: "By identifying risks and securing systems", value: "Protective, Strategic, Risk-aware" },
      { text: "Through automation and system orchestration", value: "Process-oriented, Automation, Scale" }
    ]
  },
  {
    id: 2,
    question: "Which subject excites you more?",
    options: [
      { text: "Art and Human Psychology", value: "Design, UX, Psychology" },
      { text: "Mathematics and Statistics", value: "Math, Stats, Data" },
      { text: "Law, Ethics, and Investigation", value: "Security, Ethics, Forensics" },
      { text: "Engineering and Construction", value: "Infrastructure, Back-end, DevOps" }
    ]
  },
  {
    id: 3,
    question: "What's your ideal work output?",
    options: [
      { text: "A beautiful, interactive app someone can use", value: "Front-end, Product, Visual" },
      { text: "A predictive model or insightful report", value: "AI, ML, Data Science" },
      { text: "A fortress-like system that blocks attackers", value: "Cybersecurity, Infrastructure" },
      { text: "A smooth, automated pipeline that never fails", value: "DevOps, SRE, Cloud" }
    ]
  }
];

export default function QuizPage() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [loadingStep, setLoadingStep] = useState('Connecting to neural engine...');
  const [results, setResults] = useState<{ recommendedDomains: string[], explanation: string } | null>(null);

  useEffect(() => {
    if (isAnalyzing) {
      const steps = [
        "Analyzing your traits...",
        "Scanning 50+ tech domains...",
        "Matching your skills to market demand...",
        "Finalizing your career profile..."
      ];
      let i = 0;
      const interval = setInterval(() => {
        setLoadingStep(steps[i % steps.length]);
        i++;
      }, 1200);
      return () => clearInterval(interval);
    }
  }, [isAnalyzing]);

  const handleAnswer = (answer: string) => {
    const nextAnswers = [...answers, answer];
    setAnswers(nextAnswers);
    if (step < questions.length - 1) {
      setStep(step + 1);
    } else {
      processResults(nextAnswers);
    }
  };

  const processResults = async (finalAnswers: string[]) => {
    setIsAnalyzing(true);
    const profile = finalAnswers.join(". ");
    try {
      const result = await aiDiscoveryQuizDomainMatch({ userProfile: profile });
      setResults(result);
    } catch (error) {
      console.error(error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const reset = () => {
    setStep(0);
    setAnswers([]);
    setResults(null);
  };

  if (isAnalyzing) {
    return (
      <div className="flex flex-col items-center justify-center h-[80vh] p-8 text-center animate-fade-in">
        <div className="relative mb-12">
          <div className="h-24 w-24 rounded-full bg-primary/10 flex items-center justify-center">
            <BrainCircuit className="h-10 w-10 text-primary animate-pulse" />
          </div>
          <div className="absolute inset-0 h-24 w-24 rounded-full border-2 border-primary border-t-transparent animate-spin" />
        </div>
        <h2 className="text-3xl font-bold font-headline mb-4">Finding Your Match</h2>
        <p className="text-muted-foreground max-w-md h-6">{loadingStep}</p>
      </div>
    );
  }

  if (results) {
    return (
      <div className="p-8 max-w-4xl mx-auto animate-fade-in">
        <div className="text-center mb-12">
          <div className="h-16 w-16 rounded-2xl bg-emerald-500/10 flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="h-8 w-8 text-emerald-500" />
          </div>
          <h1 className="text-4xl font-bold font-headline mb-4">Discovery Results</h1>
          <p className="text-muted-foreground">Based on your unique profile, here are your best technology domain matches.</p>
        </div>

        <div className="space-y-6">
          <div className="glass-card rounded-2xl p-8 border-primary/20">
            <h3 className="text-xl font-bold font-headline mb-4 flex items-center gap-2">
              <BrainCircuit className="h-5 w-5 text-primary" /> Why these domains?
            </h3>
            <p className="text-muted-foreground leading-relaxed italic">"{results.explanation}"</p>
          </div>

          <div className="grid md:grid-cols-1 gap-4">
            {results.recommendedDomains.map((domain, i) => (
              <div key={i} className="glass rounded-2xl p-6 flex justify-between items-center group hover:bg-white/5 transition-colors animate-fade-in" style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary font-bold">
                    {i + 1}
                  </div>
                  <div>
                    <h4 className="text-lg font-bold font-headline">{domain}</h4>
                    <p className="text-xs text-muted-foreground uppercase tracking-wider">Top Recommendation</p>
                  </div>
                </div>
                <Button variant="ghost" size="icon" className="group-hover:translate-x-1 transition-transform" asChild>
                  <Link href="/explorer"><ChevronRight className="h-5 w-5" /></Link>
                </Button>
              </div>
            ))}
          </div>

          <div className="flex justify-center gap-4 pt-8">
            <Button variant="outline" className="rounded-full px-8 glass" onClick={reset}>
              <RefreshCcw className="h-4 w-4 mr-2" /> Retake Quiz
            </Button>
            <Button className="rounded-full px-8" asChild>
              <Link href="/explorer">Visit Explorer</Link>
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8 max-w-3xl mx-auto min-h-[80vh] flex flex-col justify-center">
      <div className="mb-12 space-y-4">
        <div className="flex justify-between items-end mb-2">
          <h1 className="text-3xl font-bold font-headline">Discovery Quiz</h1>
          <span className="text-sm text-muted-foreground">Question {step + 1} of {questions.length}</span>
        </div>
        <Progress value={((step + 1) / questions.length) * 100} className="h-2" />
      </div>

      <div className="animate-fade-in" key={step}>
        <h2 className="text-2xl font-bold mb-8">{questions[step].question}</h2>
        <div className="grid gap-4">
          {questions[step].options.map((option, i) => (
            <button
              key={i}
              onClick={() => handleAnswer(option.value)}
              className="glass-card p-6 rounded-2xl text-left hover:bg-primary/10 hover:border-primary/50 transition-all flex justify-between items-center group"
            >
              <span className="text-lg font-medium">{option.text}</span>
              <div className="h-8 w-8 rounded-full border border-white/10 group-hover:border-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all">
                <ChevronRight className="h-4 w-4" />
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
