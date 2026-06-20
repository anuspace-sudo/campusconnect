
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { 
  ArrowRight, 
  BrainCircuit, 
  Search, 
  MessageSquare, 
  Map,
  ChevronRight,
  ShieldCheck,
  Code,
  Layout
} from 'lucide-react';
import Image from 'next/image';

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-24 pb-32 px-6 lg:px-12 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full -z-10">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 blur-[120px] rounded-full" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-accent/20 blur-[120px] rounded-full" />
        </div>

        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm mb-8 animate-fade-in">
            <span className="flex h-2 w-2 rounded-full bg-primary" />
            <span className="text-muted-foreground">The future of career exploration is here</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold font-headline mb-6 tracking-tight leading-[1.1] animate-fade-in" style={{ animationDelay: '0.1s' }}>
            Find Your Path in the <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
              World of Technology
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed animate-fade-in" style={{ animationDelay: '0.2s' }}>
            CareerCompass uses AI to help you navigate the complex landscape of tech careers. Discover, compare, and master your future domain.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in" style={{ animationDelay: '0.3s' }}>
            <Button size="lg" className="rounded-full px-8 h-12 text-base font-medium" asChild>
              <Link href="/quiz">
                Take the Quiz <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button variant="outline" size="lg" className="rounded-full px-8 h-12 text-base font-medium glass" asChild>
              <Link href="/explorer">Explore Domains</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Domains Preview */}
      <section className="py-20 px-6 lg:px-12 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-bold font-headline mb-4">Discover High-Impact Fields</h2>
              <p className="text-muted-foreground">We help you analyze domains based on your unique profile, market demand, and growth potential.</p>
            </div>
            <Button variant="link" className="text-primary p-0 h-auto font-medium" asChild>
              <Link href="/explorer" className="flex items-center">
                View all domains <ChevronRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <DomainCard 
              title="AI & Machine Learning" 
              description="Build the systems that power tomorrow's world."
              icon={BrainCircuit}
              demand="Explosive"
              color="text-primary"
            />
            <DomainCard 
              title="Cybersecurity" 
              description="Protect global infrastructure from digital threats."
              icon={ShieldCheck}
              demand="High"
              color="text-accent"
            />
            <DomainCard 
              title="Full-Stack Development" 
              description="Master both front-end and back-end architectures."
              icon={Code}
              demand="Steady"
              color="text-emerald-500"
            />
          </div>
        </div>
      </section>

      {/* AI Advisor Preview */}
      <section className="py-24 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto rounded-3xl overflow-hidden glass p-8 md:p-16 border border-white/10 relative">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="h-12 w-12 rounded-xl bg-primary/20 flex items-center justify-center text-primary mb-6">
                <MessageSquare className="h-6 w-6" />
              </div>
              <h2 className="text-4xl font-bold font-headline mb-6">Your Personal AI Career Advisor</h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Stuck on a specific question? Our AI Advisor is trained on thousands of industry data points to give you nuanced, personalized advice whenever you need it.
              </p>
              <Button size="lg" className="rounded-full" asChild>
                <Link href="/advisor">Chat with AI</Link>
              </Button>
            </div>
            <div className="relative group">
              <div className="absolute inset-0 bg-primary/20 blur-3xl opacity-50 group-hover:opacity-100 transition-opacity" />
              <div className="relative glass-card rounded-2xl p-6 border border-white/10 space-y-4">
                <div className="flex gap-3">
                  <div className="h-8 w-8 rounded-full bg-primary/20 flex-shrink-0" />
                  <div className="bg-white/5 rounded-2xl rounded-tl-none p-4 text-sm">
                    "Is Cybersecurity harder to learn than Web Dev if I'm not good at math?"
                  </div>
                </div>
                <div className="flex gap-3 justify-end">
                  <div className="bg-primary/20 rounded-2xl rounded-tr-none p-4 text-sm max-w-[80%]">
                    "Great question! Cybersecurity focuses more on logic and networking than heavy calculus. While some crypto-math exists, it's often more accessible if you're a systems-thinker..."
                  </div>
                  <div className="h-8 w-8 rounded-full bg-primary flex-shrink-0" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function DomainCard({ title, description, icon: Icon, demand, color }: { 
  title: string; 
  description: string; 
  icon: any; 
  demand: string;
  color: string;
}) {
  return (
    <div className="glass-card rounded-2xl p-6 group cursor-pointer hover:-translate-y-1 transition-all">
      <div className={`h-12 w-12 rounded-xl bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform ${color}`}>
        <Icon className="h-6 w-6" />
      </div>
      <h3 className="text-xl font-bold font-headline mb-3">{title}</h3>
      <p className="text-muted-foreground text-sm mb-6 leading-relaxed">
        {description}
      </p>
      <div className="flex items-center justify-between pt-4 border-t border-white/5">
        <span className="text-xs text-muted-foreground uppercase tracking-wider font-medium">Market Demand</span>
        <span className={`text-xs font-bold ${color}`}>{demand}</span>
      </div>
    </div>
  );
}
