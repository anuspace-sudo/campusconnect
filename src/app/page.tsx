'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useUser } from '@/firebase';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import {
  Compass,
  ArrowRight,
  BrainCircuit,
  ShieldCheck,
  Code,
  ChevronRight,
  Target,
  Users,
  TrendingUp,
  Sparkles,
  Search,
  CheckCircle2,
  HelpCircle,
  BarChart3,
  MessageSquare,
  ArrowRightLeft,
  Map,
  Briefcase,
  Play,
  X,
  Clock,
  Sparkle,
  ArrowUpRight,
  Terminal,
  Cpu,
  Lock,
  Globe,
  Database,
  Layers,
  ChevronDown
} from 'lucide-react';

export default function LandingPage() {
  const { user } = useUser();
  const [isScrolled, setIsScrolled] = useState(false);
  const [showDemoModal, setShowDemoModal] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  // AI Advisor Mock Chat State
  const [chatMessages, setChatMessages] = useState<Array<{ sender: 'user' | 'ai'; text: string }>>([
    { sender: 'user', text: "Which career suits someone who enjoys problem solving and security?" },
    { sender: 'ai', text: "Cybersecurity Analyst or DevSecOps Engineer may be a strong match. These roles focus on identifying vulnerabilities, designing defense mechanisms, and securing application pipelines. Would you like to explore a typical 6-month roadmap for Cybersecurity?" }
  ]);
  const [chatInput, setChatInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSendChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userMsg = chatInput;
    setChatMessages(prev => [...prev, { sender: 'user', text: userMsg }]);
    setChatInput('');
    setIsTyping(true);

    setTimeout(() => {
      let reply = "That sounds fascinating! Based on your interest in " + userMsg.toLowerCase() + ", you might want to look into Solution Architecture or Artificial Intelligence. Taking our Discovery Quiz will help map your traits to the exact domain.";
      if (userMsg.toLowerCase().includes('code') || userMsg.toLowerCase().includes('build')) {
        reply = "A Software Engineer or Full-Stack Developer path would be highly aligned. You'll build web interfaces, APIs, and databases. Our Tools Hub has top recommendations for learning React and Node.js.";
      } else if (userMsg.toLowerCase().includes('data') || userMsg.toLowerCase().includes('math')) {
        reply = "Data Science or AI Engineering seems perfect. You'll work with statistics, databases, and machine learning models. Average entry salaries start around $110,000.";
      }
      setChatMessages(prev => [...prev, { sender: 'ai', text: reply }]);
      setIsTyping(false);
    }, 1500);
  };

  const samplePrompts = [
    "I like coding but also business and strategy.",
    "What coding difficulty is DevOps vs AI Engineering?",
    "Show me a roadmap to become a Cloud Engineer."
  ];

  const handleSamplePromptClick = (promptText: string) => {
    setChatInput(promptText);
  };

  const domains = [
    {
      title: "Artificial Intelligence",
      icon: Cpu,
      growth: "+35% Growth",
      salary: "$145,000 Avg Salary",
      color: "from-blue-500/20 to-indigo-500/20 text-blue-400 border-blue-500/30",
      description: "Design generative models, neural networks, and intelligent search systems."
    },
    {
      title: "Cybersecurity",
      icon: ShieldCheck,
      growth: "+28% Growth",
      salary: "$120,000 Avg Salary",
      color: "from-red-500/20 to-purple-500/20 text-red-400 border-red-500/30",
      description: "Establish defense architectures, run threat modeling, and prevent global hacks."
    },
    {
      title: "Cloud Computing",
      icon: Globe,
      growth: "+22% Growth",
      salary: "$132,000 Avg Salary",
      color: "from-cyan-500/20 to-blue-500/20 text-cyan-400 border-cyan-500/30",
      description: "Manage global cloud infrastructure, virtual systems, and load balancing configurations."
    },
    {
      title: "Data Science",
      icon: Database,
      growth: "+26% Growth",
      salary: "$125,000 Avg Salary",
      color: "from-emerald-500/20 to-teal-500/20 text-emerald-400 border-emerald-500/30",
      description: "Analyze massive datasets, derive statistical models, and drive business intelligence."
    },
    {
      title: "Web Development",
      icon: Code,
      growth: "+18% Growth",
      salary: "$105,000 Avg Salary",
      color: "from-amber-500/20 to-orange-500/20 text-amber-400 border-amber-500/30",
      description: "Build beautiful user interfaces, responsive modern apps, and scalable backends."
    },
    {
      title: "DevOps",
      icon: Layers,
      growth: "+24% Growth",
      salary: "$128,000 Avg Salary",
      color: "from-purple-500/20 to-pink-500/20 text-purple-400 border-purple-500/30",
      description: "Automate build deployments, manage CI/CD pipelines, and secure scale infrastructure."
    }
  ];

  const testimonials = [
    {
      name: "Sarah Chen",
      role: "AI Engineer at Microsoft",
      outcome: "Found direction in AI/ML",
      quote: "The Discovery Quiz matched me to AI/ML when I was completely lost in front-end. The personalized roadmap guided me straight to a Microsoft internship.",
      avatar: "S"
    },
    {
      name: "Marcus Johnson",
      role: "Cloud Architect at AWS",
      outcome: "Transitioned from MechEng",
      quote: "The Career Comparison Tool was a game changer. I compared DevOps with Cloud Engineering, saw the demand, and studied AWS path step-by-step.",
      avatar: "M"
    },
    {
      name: "Elena Rodriguez",
      role: "Security Consultant",
      outcome: "Land Cybersecurity Job",
      quote: "Getting personalized advice from the AI Career Advisor was like having a senior staff engineer mentoring me 24/7. Worth every second.",
      avatar: "E"
    }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-background relative selection:bg-primary/30 selection:text-white">
      {/* Sticky Header / Navbar */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled 
            ? 'bg-background/80 backdrop-blur-md border-b border-white/5 py-4 shadow-lg shadow-black/20' 
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <Link href="#home" className="flex items-center gap-2 group">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-lg shadow-primary/20 group-hover:scale-105 transition-transform">
              <Compass className="h-5 w-5 animate-pulse" />
            </div>
            <span className="font-headline font-bold text-2xl tracking-tight text-foreground bg-clip-text bg-gradient-to-r from-white to-white/70">
              CareerCompass
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
            <Link href="#home" className="hover:text-foreground transition-colors">Home</Link>
            <Link href="#explorer" className="hover:text-foreground transition-colors">Career Explorer</Link>
            <Link href="#advisor" className="hover:text-foreground transition-colors">AI Advisor</Link>
            <Link href="#roadmaps" className="hover:text-foreground transition-colors">Roadmaps</Link>
            <Link href="#community" className="hover:text-foreground transition-colors">Community</Link>
            <Link href="#about" className="hover:text-foreground transition-colors">About</Link>
            <Link href="#contact" className="hover:text-foreground transition-colors">Contact</Link>
          </nav>

          <div className="flex items-center gap-4">
            {user ? (
              <Button asChild className="rounded-full px-6 bg-primary hover:bg-primary/95 text-white shadow-lg shadow-primary/20">
                <Link href="/dashboard">
                  Go to Dashboard <ArrowUpRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            ) : (
              <Button asChild className="rounded-full px-6 bg-primary hover:bg-primary/95 text-white shadow-lg shadow-primary/20">
                <Link href="/login">Get Started</Link>
              </Button>
            )}
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="relative pt-40 pb-28 px-6 overflow-hidden border-b border-white/5">
        {/* Glow Effects */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full -z-10 opacity-40">
          <div className="absolute top-[-10%] left-[5%] w-[45%] h-[45%] bg-primary/25 blur-[130px] rounded-full" />
          <div className="absolute top-[10%] right-[5%] w-[45%] h-[45%] bg-accent/20 blur-[130px] rounded-full" />
        </div>

        <div className="max-w-4xl mx-auto flex flex-col items-center text-center space-y-8">
          <Badge variant="outline" className="w-fit px-4 py-1.5 rounded-full glass border-white/10 text-primary animate-fade-in-up">
            <Sparkles className="mr-2 h-4 w-4 text-accent animate-spin-slow" />
            Powered by Advanced AI Career Engine
          </Badge>

          <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.05] premium-gradient-text animate-fade-in-up">
            Discover Your Ideal <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-indigo-400 to-accent">Tech Career</span> with AI
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed animate-fade-in-up mx-auto">
            CareerCompass helps students and aspiring professionals explore careers, compare paths, generate personalized roadmaps, and receive AI-powered career guidance.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-4 animate-fade-in-up justify-center w-full">
            {user ? (
              <Button size="lg" className="rounded-full px-8 h-14 text-base font-semibold shadow-2xl shadow-primary/25 bg-primary hover:bg-primary/95 text-white" asChild>
                <Link href="/dashboard">
                  Go to Dashboard <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            ) : (
              <Button size="lg" className="rounded-full px-8 h-14 text-base font-semibold shadow-2xl shadow-primary/25 bg-primary hover:bg-primary/95 text-white" asChild>
                <Link href="/login">
                  Start Career Discovery <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            )}
            <Button
              variant="outline"
              size="lg"
              className="rounded-full px-8 h-14 text-base font-semibold glass border-white/10 hover:bg-white/5 transition-all text-white"
              onClick={() => setShowDemoModal(true)}
            >
              <Play className="mr-2 h-4 w-4 text-primary fill-primary" /> Watch Demo
            </Button>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-16 px-6 bg-white/[0.01] border-b border-white/5">
        <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          <div className="flex flex-col space-y-1 relative">
            <div className="absolute inset-0 bg-primary/10 blur-[40px] rounded-full -z-10" />
            <span className="text-4xl md:text-5xl font-extrabold text-white">10,000+</span>
            <span className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Students Guided</span>
          </div>
          <div className="flex flex-col space-y-1 relative">
            <div className="absolute inset-0 bg-accent/10 blur-[40px] rounded-full -z-10" />
            <span className="text-4xl md:text-5xl font-extrabold text-white">50+</span>
            <span className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Career Paths</span>
          </div>
          <div className="flex flex-col space-y-1 relative">
            <div className="absolute inset-0 bg-indigo-500/10 blur-[40px] rounded-full -z-10" />
            <span className="text-4xl md:text-5xl font-extrabold text-white">500+</span>
            <span className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Learning Resources</span>
          </div>
          <div className="flex flex-col space-y-1 relative">
            <div className="absolute inset-0 bg-emerald-500/10 blur-[40px] rounded-full -z-10" />
            <span className="text-4xl md:text-5xl font-extrabold text-white">95%</span>
            <span className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">User Satisfaction</span>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="explorer" className="py-28 px-6 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20 space-y-4">
            <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20 py-1 px-4 rounded-full">
              Platform Features
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold">Unify Your Career Search</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Everything you need to discover, plan, and secure your place in the technology ecosystem.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <Card className="glass-card p-8 group relative overflow-hidden flex flex-col justify-between">
              <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/10 rounded-bl-[100px] -z-10 group-hover:scale-110 transition-transform" />
              <div className="space-y-6">
                <div className="h-12 w-12 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400 flex items-center justify-center">
                  <Search className="h-6 w-6" />
                </div>
                <h3 className="text-2xl font-bold">Career Explorer</h3>
                <p className="text-muted-foreground">
                  Explore AI, Cybersecurity, Cloud, Data Science, Web Development, and more.
                </p>
              </div>
              <div className="pt-6">
                <Button variant="link" className="p-0 text-blue-400 hover:text-blue-300 font-bold group-hover:translate-x-1 transition-transform" asChild>
                  <Link href="/login" className="flex items-center gap-1">
                    Try Explorer <ChevronRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </Card>

            {/* Feature 2 */}
            <Card id="roadmaps" className="glass-card p-8 group relative overflow-hidden flex flex-col justify-between">
              <div className="absolute top-0 right-0 w-24 h-24 bg-accent/10 rounded-bl-[100px] -z-10 group-hover:scale-110 transition-transform" />
              <div className="space-y-6">
                <div className="h-12 w-12 rounded-xl bg-accent/10 border border-accent/20 text-accent flex items-center justify-center">
                  <MessageSquare className="h-6 w-6" />
                </div>
                <h3 className="text-2xl font-bold">AI Career Advisor</h3>
                <p className="text-muted-foreground">
                  Get personalized career recommendations using our localized AI engines.
                </p>
              </div>
              <div className="pt-6">
                <Button variant="link" className="p-0 text-accent hover:text-accent/80 font-bold group-hover:translate-x-1 transition-transform" asChild>
                  <Link href="/login" className="flex items-center gap-1">
                    Ask AI Advisor <ChevronRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </Card>

            {/* Feature 3 */}
            <Card className="glass-card p-8 group relative overflow-hidden flex flex-col justify-between">
              <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/10 rounded-bl-[100px] -z-10 group-hover:scale-110 transition-transform" />
              <div className="space-y-6">
                <div className="h-12 w-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center">
                  <ArrowRightLeft className="h-6 w-6" />
                </div>
                <h3 className="text-2xl font-bold">Career Comparison Tool</h3>
                <p className="text-muted-foreground">
                  Compare salaries, coding difficulty, math requirements, and growth potential.
                </p>
              </div>
              <div className="pt-6">
                <Button variant="link" className="p-0 text-indigo-400 hover:text-indigo-300 font-bold group-hover:translate-x-1 transition-transform" asChild>
                  <Link href="/login" className="flex items-center gap-1">
                    Compare Paths <ChevronRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </Card>

            {/* Feature 4 */}
            <Card className="glass-card p-8 group relative overflow-hidden flex flex-col justify-between">
              <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/10 rounded-bl-[100px] -z-10 group-hover:scale-110 transition-transform" />
              <div className="space-y-6">
                <div className="h-12 w-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center">
                  <Map className="h-6 w-6" />
                </div>
                <h3 className="text-2xl font-bold">Learning Roadmaps</h3>
                <p className="text-muted-foreground">
                  Follow interactive, step-by-step paths from beginner to production-ready.
                </p>
              </div>
              <div className="pt-6">
                <Button variant="link" className="p-0 text-emerald-400 hover:text-emerald-300 font-bold group-hover:translate-x-1 transition-transform" asChild>
                  <Link href="/login" className="flex items-center gap-1">
                    Explore Roadmaps <ChevronRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </Card>

            {/* Feature 5 */}
            <Card id="community" className="glass-card p-8 group relative overflow-hidden flex flex-col justify-between">
              <div className="absolute top-0 right-0 w-24 h-24 bg-pink-500/10 rounded-bl-[100px] -z-10 group-hover:scale-110 transition-transform" />
              <div className="space-y-6">
                <div className="h-12 w-12 rounded-xl bg-pink-500/10 border border-pink-500/20 text-pink-400 flex items-center justify-center">
                  <Users className="h-6 w-6" />
                </div>
                <h3 className="text-2xl font-bold">Community Hub</h3>
                <p className="text-muted-foreground">
                  Connect with students, ask questions, upvote answers, and vote on tech polls.
                </p>
              </div>
              <div className="pt-6">
                <Button variant="link" className="p-0 text-pink-400 hover:text-pink-300 font-bold group-hover:translate-x-1 transition-transform" asChild>
                  <Link href="/login" className="flex items-center gap-1">
                    Join Community <ChevronRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </Card>

            {/* Feature 6 */}
            <Card className="glass-card p-8 group relative overflow-hidden flex flex-col justify-between">
              <div className="absolute top-0 right-0 w-24 h-24 bg-orange-500/10 rounded-bl-[100px] -z-10 group-hover:scale-110 transition-transform" />
              <div className="space-y-6">
                <div className="h-12 w-12 rounded-xl bg-orange-500/10 border border-orange-500/20 text-orange-400 flex items-center justify-center">
                  <Briefcase className="h-6 w-6" />
                </div>
                <h3 className="text-2xl font-bold">Tools Hub</h3>
                <p className="text-muted-foreground">
                  Access curated directory of industry tools, certifications, and learning platforms.
                </p>
              </div>
              <div className="pt-6">
                <Button variant="link" className="p-0 text-orange-400 hover:text-orange-300 font-bold group-hover:translate-x-1 transition-transform" asChild>
                  <Link href="/login" className="flex items-center gap-1">
                    Browse Tools <ChevronRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-28 px-6 bg-white/[0.01] border-y border-white/5 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-24 space-y-4">
            <Badge variant="outline" className="bg-accent/10 text-accent border-accent/20 py-1 px-4 rounded-full">
              User Guide
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold">How It Works</h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              Follow these simple steps to transform your career navigation.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8 relative">
            {/* Timeline Line */}
            <div className="hidden md:block absolute top-[28px] left-[10%] right-[10%] h-[2px] bg-gradient-to-r from-primary/30 via-accent/30 to-primary/30 -z-10" />

            {/* Step 1 */}
            <div className="flex flex-col items-center text-center space-y-4 group">
              <div className="h-14 w-14 rounded-full bg-primary/20 border border-primary text-primary flex items-center justify-center font-bold text-lg shadow-lg shadow-primary/10 group-hover:scale-105 transition-transform">
                1
              </div>
              <h3 className="text-xl font-bold text-white">Create Account</h3>
              <p className="text-sm text-muted-foreground max-w-[200px]">
                Sign up in seconds to secure your persistent dashboard.
              </p>
            </div>

            {/* Step 2 */}
            <div className="flex flex-col items-center text-center space-y-4 group">
              <div className="h-14 w-14 rounded-full bg-accent/20 border border-accent text-accent flex items-center justify-center font-bold text-lg shadow-lg shadow-accent/10 group-hover:scale-105 transition-transform">
                2
              </div>
              <h3 className="text-xl font-bold text-white">Take Discovery Quiz</h3>
              <p className="text-sm text-muted-foreground max-w-[200px]">
                Solve a 10-minute multidimensional career personality quiz.
              </p>
            </div>

            {/* Step 3 */}
            <div className="flex flex-col items-center text-center space-y-4 group">
              <div className="h-14 w-14 rounded-full bg-primary/20 border border-primary text-primary flex items-center justify-center font-bold text-lg shadow-lg shadow-primary/10 group-hover:scale-105 transition-transform">
                3
              </div>
              <h3 className="text-xl font-bold text-white">Receive AI Advice</h3>
              <p className="text-sm text-muted-foreground max-w-[200px]">
                Get matched with fields like AI, DevOps, or Cybersecurity.
              </p>
            </div>

            {/* Step 4 */}
            <div className="flex flex-col items-center text-center space-y-4 group">
              <div className="h-14 w-14 rounded-full bg-accent/20 border border-accent text-accent flex items-center justify-center font-bold text-lg shadow-lg shadow-accent/10 group-hover:scale-105 transition-transform">
                4
              </div>
              <h3 className="text-xl font-bold text-white">Follow Roadmaps</h3>
              <p className="text-sm text-muted-foreground max-w-[200px]">
                Follow structured learning milestones from novice to hireable.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Career Domains Section */}
      <section className="py-28 px-6 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20 space-y-4">
            <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20 py-1 px-4 rounded-full">
              Explore Paths
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold">Technology Domains</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Real-time insights and growth tracking for key developer disciplines.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {domains.map((dom) => {
              const IconComponent = dom.icon;
              return (
                <Card key={dom.title} className="glass-card p-8 flex flex-col justify-between min-h-[280px]">
                  <div className="space-y-6">
                    <div className="flex justify-between items-start">
                      <div className={`h-12 w-12 rounded-xl bg-gradient-to-br ${dom.color} border flex items-center justify-center`}>
                        <IconComponent className="h-6 w-6" />
                      </div>
                      <Badge className="bg-white/5 text-white/80 border-white/5">{dom.growth}</Badge>
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold mb-2">{dom.title}</h3>
                      <p className="text-muted-foreground text-sm">{dom.description}</p>
                    </div>
                  </div>
                  <div className="pt-6 flex justify-between items-center border-t border-white/5 mt-6">
                    <span className="text-xs font-semibold text-primary">{dom.salary}</span>
                    <Button variant="link" className="p-0 text-white hover:text-primary font-bold flex items-center gap-1 text-sm" asChild>
                      <Link href="/login">
                        Learn More <ChevronRight className="h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* AI Advisor Demo Section */}
      <section id="advisor" className="py-28 px-6 bg-white/[0.01] border-t border-white/5 relative">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-5 space-y-6 text-left">
            <Badge variant="outline" className="bg-accent/10 text-accent border-accent/20 py-1 px-4 rounded-full">
              Live Mock Demo
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold">Interactive AI Advisor</h2>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Curious about what fits you? Give our mock advisor a test drive. Type what interests you (e.g., coding, security, math, design) to see personalized advice.
            </p>

            <div className="space-y-3 pt-4">
              <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Or click a sample question:</span>
              <div className="flex flex-col gap-2">
                {samplePrompts.map((promptText) => (
                  <button
                    key={promptText}
                    className="text-left text-xs bg-white/5 border border-white/5 hover:border-primary/40 rounded-lg p-2.5 transition-all text-white/80 hover:text-white"
                    onClick={() => handleSamplePromptClick(promptText)}
                  >
                    "{promptText}"
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-6">
              <Button asChild className="rounded-full px-8 bg-primary hover:bg-primary/95 text-white shadow-lg shadow-primary/20">
                <Link href="/login">Try Real AI Advisor</Link>
              </Button>
            </div>
          </div>

          <div className="lg:col-span-7">
            {/* Interactive Chat Box Mock */}
            <div className="glass border-white/5 rounded-3xl overflow-hidden shadow-2xl flex flex-col h-[400px]">
              {/* Header */}
              <div className="p-4 bg-white/5 border-b border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-lg bg-accent flex items-center justify-center text-white">
                    <MessageSquare className="h-4 w-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">CareerCompass Advisor</h4>
                    <span className="text-[10px] text-emerald-400 font-semibold">Online & ready</span>
                  </div>
                </div>
                <div className="h-2 w-2 rounded-full bg-emerald-400" />
              </div>

              {/* Message List */}
              <div className="flex-1 p-4 overflow-y-auto space-y-4 scrollbar-thin">
                {chatMessages.map((msg, index) => (
                  <div key={index} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div
                      className={`max-w-[80%] rounded-2xl p-4.5 text-sm leading-relaxed ${
                        msg.sender === 'user'
                          ? 'bg-primary text-white rounded-br-none'
                          : 'bg-white/5 border border-white/5 text-white/90 rounded-bl-none'
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                ))}
                {isTyping && (
                  <div className="flex justify-start">
                    <div className="bg-white/5 border border-white/5 text-white/50 rounded-2xl rounded-bl-none p-3.5 flex items-center gap-1.5">
                      <div className="h-1.5 w-1.5 rounded-full bg-white/50 animate-bounce" style={{ animationDelay: '0ms' }} />
                      <div className="h-1.5 w-1.5 rounded-full bg-white/50 animate-bounce" style={{ animationDelay: '150ms' }} />
                      <div className="h-1.5 w-1.5 rounded-full bg-white/50 animate-bounce" style={{ animationDelay: '300ms' }} />
                    </div>
                  </div>
                )}
              </div>

              {/* Chat Input */}
              <form onSubmit={handleSendChat} className="p-4 border-t border-white/5 bg-white/[0.01] flex gap-2">
                <input
                  type="text"
                  placeholder="Ask advisor (e.g. 'I love backend code...')"
                  className="flex-1 bg-white/5 border border-white/5 rounded-xl px-4 py-2 text-sm text-white focus:outline-none focus:border-primary/50 transition-all placeholder:text-muted-foreground"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                />
                <Button type="submit" className="rounded-xl px-4 bg-accent hover:bg-accent/90 text-white">
                  Send
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-28 px-6 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20 space-y-4">
            <Badge variant="outline" className="bg-emerald-500/10 text-emerald-400 border-emerald-500/20 py-1 px-4 rounded-full">
              Success Stories
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold">Trusted by Thousands</h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              See how CareerCompass is launching tech careers.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((t, idx) => (
              <Card key={idx} className="glass-card p-8 flex flex-col justify-between group hover:-translate-y-1.5 transition-transform duration-300">
                <div className="space-y-6">
                  <p className="italic text-muted-foreground text-base leading-relaxed">
                    "{t.quote}"
                  </p>
                </div>
                <div className="pt-6 border-t border-white/5 mt-8 flex items-center gap-4">
                  <div className="h-10 w-10 rounded-full bg-primary/20 border border-primary/20 flex items-center justify-center font-bold text-primary text-sm">
                    {t.avatar}
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-sm">{t.name}</h4>
                    <p className="text-xs text-muted-foreground">{t.role}</p>
                    <span className="text-[10px] text-emerald-400 font-semibold block mt-0.5">{t.outcome}</span>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-28 px-6 bg-white/[0.01] border-y border-white/5">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl font-bold">Common Questions</h2>
            <p className="text-muted-foreground">Everything you need to know about CareerCompass.</p>
          </div>

          <div className="space-y-4">
            {[
              {
                q: "Is the AI career advice personalized?",
                a: "Absolutely. Our AI analyzes your Discovery Quiz responses, local software engineering trends, and industry statistics to produce highly specific recommendation metrics."
              },
              {
                q: "How often is domain market data updated?",
                a: "We refresh our domain salary baselines, growth figures, and roadmap milestones monthly, cross-referencing industry employment reports."
              },
              {
                q: "Is CareerCompass free for students?",
                a: "Yes! CareerCompass is completely free for students, including access to the Discovery Quiz, public roadmaps, and basic AI consultations."
              }
            ].map((faq, index) => (
              <div key={index} className="glass rounded-2xl overflow-hidden border-white/5 transition-all">
                <button
                  className="w-full text-left p-6 flex justify-between items-center font-semibold text-lg text-white hover:text-primary transition-colors focus:outline-none"
                  onClick={() => setActiveFaq(activeFaq === index ? null : index)}
                >
                  <span>{faq.q}</span>
                  <ChevronDown className={`h-5 w-5 transition-transform ${activeFaq === index ? 'rotate-180' : ''}`} />
                </button>
                {activeFaq === index && (
                  <div className="px-6 pb-6 text-sm text-muted-foreground leading-relaxed animate-fade-in-up">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-28 px-6 relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-full bg-primary/20 blur-[180px] rounded-full animate-pulse" />
        </div>
        <div className="max-w-4xl mx-auto text-center glass-card rounded-[50px] p-12 md:p-20 border-white/10 space-y-10">
          <h2 className="text-4xl md:text-6xl font-bold leading-tight">
            Ready to Find Your <br />Career Path?
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-xl mx-auto">
            Join thousands of future software engineers, security analysts, and cloud architects navigating their tech futures.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            {user ? (
              <Button size="lg" className="rounded-full px-10 h-16 text-lg font-bold shadow-2xl shadow-primary/30 bg-primary hover:bg-primary/95 text-white" asChild>
                <Link href="/dashboard">Go to Dashboard</Link>
              </Button>
            ) : (
              <>
                <Button size="lg" className="rounded-full px-10 h-16 text-lg font-bold shadow-2xl shadow-primary/30 bg-primary hover:bg-primary/95 text-white" asChild>
                  <Link href="/login">Get Started</Link>
                </Button>
                <Button size="lg" variant="outline" className="rounded-full px-10 h-16 text-lg font-bold glass border-white/10 text-white" asChild>
                  <Link href="/login">Take Discovery Quiz</Link>
                </Button>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="about" className="py-20 px-6 border-t border-white/5 bg-black/20">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12 text-left">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <Compass className="h-4 w-4" />
              </div>
              <span className="font-headline font-bold text-xl tracking-tight text-white">
                CareerCompass
              </span>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed max-w-[220px]">
              The intelligent career guidance OS matching aspiring developers to their ideal technology paths.
            </p>
          </div>
          <div>
            <h4 className="font-bold text-white mb-6 text-sm uppercase tracking-wider">Product</h4>
            <ul className="space-y-4 text-xs text-muted-foreground">
              <li><Link href="#explorer" className="hover:text-primary transition-colors">Explorer</Link></li>
              <li><Link href="/login" className="hover:text-primary transition-colors">Discovery Quiz</Link></li>
              <li><Link href="#advisor" className="hover:text-primary transition-colors">AI Advisor</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-white mb-6 text-sm uppercase tracking-wider">Resources</h4>
            <ul className="space-y-4 text-xs text-muted-foreground">
              <li><Link href="#roadmaps" className="hover:text-primary transition-colors">Roadmaps</Link></li>
              <li><Link href="/login" className="hover:text-primary transition-colors">Tools Hub</Link></li>
              <li><Link href="#community" className="hover:text-primary transition-colors">Community</Link></li>
            </ul>
          </div>
          <div id="contact">
            <h4 className="font-bold text-white mb-6 text-sm uppercase tracking-wider">Legal & Contact</h4>
            <ul className="space-y-4 text-xs text-muted-foreground">
              <li><span className="cursor-pointer hover:text-primary transition-colors">Privacy Policy</span></li>
              <li><span className="cursor-pointer hover:text-primary transition-colors">Terms of Service</span></li>
              <li><span className="hover:text-primary transition-colors">Contact: support@careercampus.com</span></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/5 flex justify-between items-center text-[10px] text-muted-foreground uppercase tracking-widest">
          <div>© 2026 CareerCompass Inc. All rights reserved.</div>
          <div className="flex gap-6">
            <span>Twitter</span>
            <span>GitHub</span>
            <span>LinkedIn</span>
          </div>
        </div>
      </footer>

      {/* Demo Modal Mock */}
      {showDemoModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
          <div className="relative w-full max-w-4xl aspect-[16/10] glass border-white/10 rounded-[32px] overflow-hidden shadow-2xl p-6 md:p-8 flex flex-col justify-between">
            <button
              className="absolute top-4 right-4 h-8 w-8 rounded-full bg-white/5 border border-white/5 hover:bg-white/10 flex items-center justify-center text-white focus:outline-none"
              onClick={() => setShowDemoModal(false)}
            >
              <X className="h-4 w-4" />
            </button>

            {/* Simulated Dashboard UI Mock */}
            <div className="flex-1 flex flex-col justify-between">
              <div className="flex justify-between items-center pb-4 border-b border-white/5">
                <div className="flex items-center gap-2">
                  <div className="h-6 w-6 rounded-lg bg-primary flex items-center justify-center text-white">
                    <Compass className="h-3 w-3" />
                  </div>
                  <span className="text-xs font-bold text-white">CareerCompass / Demo Dashboard</span>
                </div>
                <Badge className="bg-primary/20 text-primary hover:bg-primary/30">Active Candidate</Badge>
              </div>

              <div className="grid md:grid-cols-3 gap-4 py-6">
                <Card className="bg-white/5 border-white/5 p-4 rounded-2xl flex flex-col justify-between">
                  <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">Quiz Completed</span>
                  <h4 className="text-xl font-bold text-white mt-1">98% Match AI</h4>
                  <p className="text-[10px] text-emerald-400 mt-2 flex items-center"><TrendingUp className="h-3 w-3 mr-1" /> High growth rate</p>
                </Card>
                <Card className="bg-white/5 border-white/5 p-4 rounded-2xl flex flex-col justify-between">
                  <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">Milestone Progress</span>
                  <h4 className="text-xl font-bold text-white mt-1">Step 3 of 8</h4>
                  <div className="w-full bg-white/10 h-1.5 rounded-full mt-2 overflow-hidden">
                    <div className="bg-primary h-full w-[37.5%]" />
                  </div>
                </Card>
                <Card className="bg-white/5 border-white/5 p-4 rounded-2xl flex flex-col justify-between">
                  <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">Estimated Entry Salary</span>
                  <h4 className="text-xl font-bold text-white mt-1">$145,000/yr</h4>
                  <p className="text-[10px] text-muted-foreground mt-2">Global averages</p>
                </Card>
              </div>

              {/* Graphic Mock of Roadmap Progress */}
              <div className="flex-1 bg-white/5 border border-white/5 rounded-2xl p-4 flex flex-col justify-between min-h-[140px]">
                <div className="flex items-center gap-2">
                  <Terminal className="h-4 w-4 text-accent" />
                  <span className="text-xs font-bold text-white">Suggested Roadmap: AI Engineer</span>
                </div>

                <div className="flex items-center justify-between gap-2 py-4 relative">
                  <div className="absolute top-[37px] left-0 right-0 h-[2px] bg-white/15 -z-10" />

                  {/* Node 1 */}
                  <div className="flex flex-col items-center">
                    <div className="h-8 w-8 rounded-full bg-emerald-500 text-white flex items-center justify-center text-xs font-bold shadow-md shadow-emerald-500/20">
                      ✓
                    </div>
                    <span className="text-[9px] text-white font-medium mt-1">Python Basics</span>
                  </div>

                  {/* Node 2 */}
                  <div className="flex flex-col items-center">
                    <div className="h-8 w-8 rounded-full bg-emerald-500 text-white flex items-center justify-center text-xs font-bold shadow-md shadow-emerald-500/20">
                      ✓
                    </div>
                    <span className="text-[9px] text-white font-medium mt-1">Data Modeling</span>
                  </div>

                  {/* Node 3 */}
                  <div className="flex flex-col items-center animate-pulse">
                    <div className="h-8 w-8 rounded-full bg-primary text-white flex items-center justify-center text-xs font-bold shadow-md shadow-primary/20">
                      3
                    </div>
                    <span className="text-[9px] text-primary font-medium mt-1">TensorFlow</span>
                  </div>

                  {/* Node 4 */}
                  <div className="flex flex-col items-center opacity-40">
                    <div className="h-8 w-8 rounded-full bg-white/10 text-white/50 flex items-center justify-center text-xs font-bold">
                      4
                    </div>
                    <span className="text-[9px] text-muted-foreground mt-1">Transformers</span>
                  </div>

                  {/* Node 5 */}
                  <div className="flex flex-col items-center opacity-40">
                    <div className="h-8 w-8 rounded-full bg-white/10 text-white/50 flex items-center justify-center text-xs font-bold">
                      5
                    </div>
                    <span className="text-[9px] text-muted-foreground mt-1">LLM Fine-tuning</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4 flex justify-between items-center text-xs text-muted-foreground border-t border-white/5">
              <span>Press ESC or close button to exit</span>
              <Button size="sm" asChild>
                <Link href="/login">Explore All Features</Link>
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
