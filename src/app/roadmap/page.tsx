'use client';

import { useState, useEffect, useMemo } from 'react';
import { useUser, useDoc, useFirestore } from '@/firebase';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Skeleton } from '@/components/ui/skeleton';
import { 
  Map, 
  CheckCircle2, 
  Circle, 
  Lock, 
  Unlock, 
  Loader2, 
  Sparkles, 
  RefreshCcw,
  BookOpen,
  ArrowRight
} from 'lucide-react';
import { doc, setDoc } from 'firebase/firestore';

interface RoadmapStep {
  id: string;
  title: string;
  duration: string;
  description: string;
  resources: string[];
}

interface RoadmapPath {
  title: string;
  badge: string;
  description: string;
  steps: RoadmapStep[];
}

const roadmapsData: Record<string, RoadmapPath> = {
  'web-dev': {
    title: 'Web Development',
    badge: 'Full-Stack Developer',
    description: 'Master frontend interfaces, backend APIs, database management, and deployment cycles.',
    steps: [
      { 
        id: 'wd1', 
        title: 'HTML, CSS & Git Basics', 
        duration: '2 weeks',
        description: 'Learn structural markup, responsive styling grids, flexbox, and version control using Git & GitHub.',
        resources: ['MDN Web Docs', 'Git Immersion', 'CSS Tricks Grid Guide']
      },
      { 
        id: 'wd2', 
        title: 'JavaScript Fundamentals', 
        duration: '3 weeks',
        description: 'Understand closures, promises, async/await, DOM manipulation, and ES6+ coding patterns.',
        resources: ['Eloquent JavaScript', 'JavaScript Info', 'FreeCodeCamp JS Algorithms']
      },
      { 
        id: 'wd3', 
        title: 'React & Frontend Frameworks', 
        duration: '4 weeks',
        description: 'Build component architectures, manage application states using hooks (useState, useEffect), and fetch APIs.',
        resources: ['Official React Docs', 'Scrimba React Course', 'Tailwind CSS Docs']
      },
      { 
        id: 'wd4', 
        title: 'Node.js, Express & REST APIs', 
        duration: '3 weeks',
        description: 'Design secure backend architectures, middleware controllers, user authentication flow, and endpoints.',
        resources: ['Node.js Docs', 'The Odin Project Node Path', 'Postman API Testing']
      },
      { 
        id: 'wd5', 
        title: 'Databases (SQL & NoSQL)', 
        duration: '2 weeks',
        description: 'Learn data relational schema modeling, SQL query joining, and transactional querying with MongoDB / PostgreSQL.',
        resources: ['SQLBolt interactive tutorial', 'MongoDB University', 'Prisma ORM Getting Started']
      },
      { 
        id: 'wd6', 
        title: 'Testing & Production Deployments', 
        duration: '2 weeks',
        description: 'Implement integration testing (Jest/Cypress) and launch production bundles on Firebase App Hosting / Vercel.',
        resources: ['Jest Docs', 'Firebase App Hosting documentation', 'Cypress Testing Guide']
      },
    ]
  },
  'ai-eng': {
    title: 'AI Engineering',
    badge: 'GenAI & ML Systems',
    description: 'Design predictive models, clean datasets, train neural structures, and deploy generative AI agents.',
    steps: [
      { 
        id: 'ai1', 
        title: 'Python & Data Structures', 
        duration: '3 weeks',
        description: 'Master advanced list comprehensions, object-oriented concepts, Numpy data arrays, and Pandas dataframe cleaning.',
        resources: ['Python.org Tutorial', 'Kaggle Python Course', 'Pandas Documentation']
      },
      { 
        id: 'ai2', 
        title: 'Mathematics & Stats for ML', 
        duration: '3 weeks',
        description: 'Build core logic in linear algebra vectors, calculus optimization, loss gradient descent, and probability distributions.',
        resources: ['3Blue1Brown Essence of Linear Algebra', 'Khan Academy Multivariable Calculus', 'StatQuest Machine Learning']
      },
      { 
        id: 'ai3', 
        title: 'Machine Learning Models', 
        duration: '4 weeks',
        description: 'Implement linear regression, classification trees, random forests, and SVM structures using Scikit-Learn.',
        resources: ['Hands-On Machine Learning (Géron)', 'Scikit-Learn documentation', 'Kaggle ML Basics']
      },
      { 
        id: 'ai4', 
        title: 'Deep Learning & PyTorch', 
        duration: '4 weeks',
        description: 'Construct multi-layer neural architectures, backpropagation algorithms, CNN images, and RNN sequential pipelines.',
        resources: ['PyTorch Beginners Guide', 'fast.ai Practical Deep Learning', 'DeepLearning.AI Neural Networks']
      },
      { 
        id: 'ai5', 
        title: 'NLP & Transformers', 
        duration: '3 weeks',
        description: 'Explore natural language processing tokenization, word vectors, attention mechanisms, and Hugging Face transformer models.',
        resources: ['Hugging Face NLP Course', 'Attention Is All You Need paper', 'Stanford CS224n']
      },
      { 
        id: 'ai6', 
        title: 'LLMs, Prompt Ops & Genkit', 
        duration: '3 weeks',
        description: 'Develop production GenAI workflows, prompt orchestration, retrieval augmented generation (RAG), and Genkit flows.',
        resources: ['Genkit Documentation', 'DeepLearning.AI Prompt Engineering', 'LangChain Basics']
      },
    ]
  },
  'cyber': {
    title: 'Cybersecurity',
    badge: 'Security Operations',
    description: 'Analyze system threats, prevent network intrusions, perform white-hat audits, and secure server nodes.',
    steps: [
      { 
        id: 'cy1', 
        title: 'Networking & Linux Admin', 
        duration: '3 weeks',
        description: 'Learn subnet configuration, TCP/IP stack routing, DNS structures, Linux permission systems, and bash commands.',
        resources: ['Linux Journey', 'Professor Messer Network+ Course', 'OverTheWire Wargames']
      },
      { 
        id: 'cy2', 
        title: 'Security Principles & Cryptography', 
        duration: '3 weeks',
        description: 'Understand symmetric/asymmetric encryptions, hashing algorithms, digital signatures, and OWASP Top 10 vulnerabilities.',
        resources: ['OWASP Top 10 Guide', 'CryptoHack interactive lessons', 'CompTIA Security+ Outline']
      },
      { 
        id: 'cy3', 
        title: 'Threat Modeling & Auditing', 
        duration: '4 weeks',
        description: 'Design risk matrices, run vulnerability scans (Nessus/Nmap), packet sniff with Wireshark, and log anomalies.',
        resources: ['Nmap Network Scanning Book', 'Wireshark User Guide', 'Threat Modeling (Shostack)']
      },
      { 
        id: 'cy4', 
        title: 'Penetration Testing & Red Teaming', 
        duration: '4 weeks',
        description: 'Practice legal system exploitation, privilege escalation, Metasploit payloads, and Active Directory audits.',
        resources: ['TryHackMe Paths', 'Hack The Box Labs', 'OSCP Syllabus']
      },
      { 
        id: 'cy5', 
        title: 'Identity & Access Management (IAM)', 
        duration: '2 weeks',
        description: 'Implement zero-trust schemas, SSO policies, OAuth protocols, and centralized Active Directory groups.',
        resources: ['Okta Developer Identity Guides', 'OAuth 2.0 Simplified', 'Microsoft Entra ID documentation']
      },
      { 
        id: 'cy6', 
        title: 'Incident Response & Forensics', 
        duration: '3 weeks',
        description: 'Practice log forensics analysis, memory dump inspections, malware isolation, and compile incident timelines.',
        resources: ['SANS DFIR resources', 'Autopsy Forensic Browser manual', 'Blue Team Labs Online']
      },
    ]
  },
  'cloud': {
    title: 'Cloud Systems',
    badge: 'DevOps & SRE',
    description: 'Scale cloud systems, orchestrate software container deployments, script pipelines, and automate clusters.',
    steps: [
      { 
        id: 'cl1', 
        title: 'Linux Admin & Git Pipelines', 
        duration: '2 weeks',
        description: 'Build solid understanding of standard terminal systems, cron jobs, file system mapping, and remote ssh configurations.',
        resources: ['Linux Command Line Book', 'Learn Git Branching', 'GitHub Actions Quickstart']
      },
      { 
        id: 'cl2', 
        title: 'Cloud Architecture (AWS/GCP)', 
        duration: '3 weeks',
        description: 'Configure virtualization nodes, serverless cloud functions, networking load balancers, and bucket permissions.',
        resources: ['AWS Cloud Practitioner Essentials', 'Google Cloud Skills Boost', 'AWS Solutions Architect Guide']
      },
      { 
        id: 'cl3', 
        title: 'Containers & Docker Packaging', 
        duration: '3 weeks',
        description: 'Write Dockerfiles, optimize image layers, map port controls, link volumes, and orchestrate with Docker Compose.',
        resources: ['Docker Curriculum', 'Play with Docker interactive labs', 'Docker Reference Docs']
      },
      { 
        id: 'cl4', 
        title: 'Kubernetes Orchestration', 
        duration: '4 weeks',
        description: 'Deploy auto-scaling pod systems, stateful sets, network ingress routes, volume claims, and Helm packages.',
        resources: ['Kubernetes Up & Running', 'KubeAcademy courses', 'TechWorld with Nana K8s Course']
      },
      { 
        id: 'cl5', 
        title: 'Infrastructure as Code (Terraform)', 
        duration: '3 weeks',
        description: 'Write declarative config layouts, modularize resources, manage state locks, and deploy infrastructure changes safely.',
        resources: ['Terraform Associate Prep', 'HashiCorp Learn portal', 'Terraform Best Practices']
      },
      { 
        id: 'cl6', 
        title: 'CI/CD & Monitoring Operations', 
        duration: '3 weeks',
        description: 'Automate build pipelines, configure Prometheus metrics, map Grafana dashboards, and track system latency alerts.',
        resources: ['Google SRE Book', 'Prometheus Getting Started', 'Grafana Lab Tutorials']
      },
    ]
  }
};

export default function RoadmapPage() {
  const { user, loading: userLoading } = useUser();
  const firestore = useFirestore();

  // Firestore Document Ref
  const userRef = useMemo(() => {
    if (!firestore || !user) return null;
    return doc(firestore, 'users', user.uid);
  }, [firestore, user]);

  // Load user profile
  const { data: profile, loading: profileLoading } = useDoc(userRef);

  // Local State representing the interactive selection
  const [activePath, setActivePath] = useState<string>('web-dev');
  const [completedSteps, setCompletedSteps] = useState<string[]>([]);
  const [saving, setSaving] = useState<boolean>(false);

  // Sync state with Firestore on load
  useEffect(() => {
    if (profile) {
      if (profile.selectedRoadmap && roadmapsData[profile.selectedRoadmap]) {
        setActivePath(profile.selectedRoadmap);
      }
      if (profile.completedRoadmapSteps) {
        setCompletedSteps(profile.completedRoadmapSteps);
      }
    }
  }, [profile]);

  const activeRoadmap = useMemo(() => roadmapsData[activePath], [activePath]);

  // Calculations for progress
  const activeRoadmapStepIds = useMemo(() => {
    return activeRoadmap.steps.map(s => s.id);
  }, [activeRoadmap]);

  const completedStepsInActiveRoadmap = useMemo(() => {
    return completedSteps.filter(id => activeRoadmapStepIds.includes(id));
  }, [completedSteps, activeRoadmapStepIds]);

  const progressPercentage = useMemo(() => {
    if (activeRoadmap.steps.length === 0) return 0;
    return Math.round((completedStepsInActiveRoadmap.length / activeRoadmap.steps.length) * 100);
  }, [completedStepsInActiveRoadmap, activeRoadmap]);

  // Handle switching paths
  const handlePathChange = async (path: string) => {
    setActivePath(path);
    if (!user || !userRef) return;

    setSaving(true);
    try {
      await setDoc(userRef, {
        selectedRoadmap: path
      }, { merge: true });
    } catch (e) {
      console.error('Error saving roadmap type:', e);
    } finally {
      setSaving(false);
    }
  };

  // Toggle milestone checkbox
  const handleToggleStep = async (stepId: string, isLocked: boolean) => {
    if (isLocked) return;
    if (!user || !userRef) return;

    const isCompleted = completedSteps.includes(stepId);
    const nextCompletedSteps = isCompleted
      ? completedSteps.filter(id => id !== stepId)
      : [...completedSteps, stepId];

    setCompletedSteps(nextCompletedSteps);
    setSaving(true);

    try {
      await setDoc(userRef, {
        completedRoadmapSteps: nextCompletedSteps
      }, { merge: true });
    } catch (e) {
      console.error('Error saving progress:', e);
    } finally {
      setSaving(false);
    }
  };

  // Clear all progress for active path
  const handleResetProgress = async () => {
    if (!user || !userRef) return;
    
    const nextCompletedSteps = completedSteps.filter(id => !activeRoadmapStepIds.includes(id));
    setCompletedSteps(nextCompletedSteps);
    setSaving(true);

    try {
      await setDoc(userRef, {
        completedRoadmapSteps: nextCompletedSteps
      }, { merge: true });
    } catch (e) {
      console.error('Error resetting progress:', e);
    } finally {
      setSaving(false);
    }
  };

  if (userLoading || profileLoading) {
    return (
      <div className="p-8 space-y-8 animate-fade-in max-w-4xl mx-auto">
        <div className="space-y-4">
          <Skeleton className="h-10 w-64 rounded-xl" />
          <Skeleton className="h-4 w-96 rounded-lg" />
        </div>
        <div className="flex gap-2">
          <Skeleton className="h-10 w-28 rounded-full" />
          <Skeleton className="h-10 w-28 rounded-full" />
          <Skeleton className="h-10 w-28 rounded-full" />
        </div>
        <Skeleton className="h-28 w-full rounded-2xl" />
        <div className="space-y-4 pt-4">
          <Skeleton className="h-24 w-full rounded-2xl" />
          <Skeleton className="h-24 w-full rounded-2xl" />
        </div>
      </div>
    );
  }

  return (
    <div className="p-8 max-w-4xl mx-auto space-y-8 animate-fade-in">
      {/* Header section */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-4xl font-bold font-headline flex items-center gap-2">
            <Map className="h-8 w-8 text-primary" /> Your Learning Roadmap
          </h1>
          <p className="text-muted-foreground mt-1">Select a career domain, complete stages in sequence, and log your technical growth.</p>
        </div>
        {completedStepsInActiveRoadmap.length > 0 && (
          <Button 
            variant="outline" 
            size="sm" 
            className="rounded-full text-xs glass border-red-500/20 text-red-400 hover:bg-red-500/10"
            onClick={handleResetProgress}
          >
            <RefreshCcw className="mr-1.5 h-3.5 w-3.5" /> Reset Path Progress
          </Button>
        )}
      </header>

      {/* Path Selector Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-white/5 pb-4">
        {Object.entries(roadmapsData).map(([key, value]) => (
          <button
            key={key}
            onClick={() => handlePathChange(key)}
            className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 border flex items-center gap-2 ${
              activePath === key
                ? 'bg-primary border-primary text-white shadow-lg shadow-primary/25 scale-[1.03]'
                : 'bg-white/5 border-white/5 text-muted-foreground hover:text-white hover:bg-white/10'
            }`}
          >
            <span>{value.title}</span>
            <Badge variant="outline" className={`py-0 px-2 text-[10px] uppercase font-bold rounded-full ${
              activePath === key ? 'border-white/30 text-white' : 'border-white/10 text-muted-foreground'
            }`}>
              {value.badge}
            </Badge>
          </button>
        ))}
      </div>

      {/* Overview Card */}
      <Card className="glass-card border-white/5 relative overflow-hidden bg-gradient-to-br from-primary/5 to-transparent">
        <div className="absolute top-[-40px] right-[-40px] w-48 h-48 bg-primary/10 blur-[60px] rounded-full" />
        <CardContent className="p-6 md:p-8 space-y-6">
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <span className="text-xs font-semibold text-primary uppercase tracking-wider">Active Domain Path</span>
              <h2 className="text-2xl font-bold font-headline text-white">{activeRoadmap.title}</h2>
            </div>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              {saving ? (
                <>
                  <Loader2 className="h-3.5 w-3.5 animate-spin text-primary" />
                  <span>Syncing...</span>
                </>
              ) : (
                <>
                  <div className="h-2 w-2 rounded-full bg-emerald-500" />
                  <span>Progress Persisted</span>
                </>
              )}
            </div>
          </div>
          <p className="text-sm text-muted-foreground max-w-2xl leading-relaxed">{activeRoadmap.description}</p>
          
          {/* Progress Section */}
          <div className="space-y-2 pt-2">
            <div className="flex justify-between text-xs font-semibold">
              <span className="text-muted-foreground">ROADMAP COMPLETION</span>
              <span className="text-primary">{progressPercentage}% ({completedStepsInActiveRoadmap.length} / {activeRoadmap.steps.length} steps)</span>
            </div>
            <Progress value={progressPercentage} className="h-2 bg-white/10" />
          </div>
        </CardContent>
      </Card>

      {/* Step Roadmap Layout */}
      <div className="space-y-6 relative pl-2">
        {activeRoadmap.steps.map((step, index) => {
          const isCompleted = completedSteps.includes(step.id);
          
          // Lock sequence check: step is unlocked if it's the first step OR the previous step is completed
          const isUnlocked = index === 0 || completedSteps.includes(activeRoadmap.steps[index - 1].id);
          const isLocked = !isUnlocked;

          return (
            <div key={step.id} className="relative flex gap-6 md:gap-8 group">
              {/* Connector Line */}
              {index !== activeRoadmap.steps.length - 1 && (
                <div className={`absolute left-6 top-12 bottom-0 w-[2px] transition-all duration-300 ${
                  isCompleted ? 'bg-primary/40' : 'bg-white/5'
                }`} />
              )}

              {/* Step indicator node */}
              <div 
                onClick={() => handleToggleStep(step.id, isLocked)}
                className={`h-12 w-12 rounded-full flex items-center justify-center flex-shrink-0 z-10 cursor-pointer transition-all duration-300 ${
                  isCompleted 
                    ? 'bg-primary text-white shadow-lg shadow-primary/20 scale-[1.05]' 
                    : isLocked 
                    ? 'bg-white/5 text-muted-foreground border border-white/5 cursor-not-allowed'
                    : 'bg-white/5 border border-white/10 text-primary hover:border-primary/50 hover:bg-primary/5'
                }`}
              >
                {isCompleted ? (
                  <CheckCircle2 className="h-6 w-6" />
                ) : isLocked ? (
                  <Lock className="h-5 w-5 opacity-40" />
                ) : (
                  <Circle className="h-5 w-5" />
                )}
              </div>

              {/* Step Content Card */}
              <Card 
                className={`flex-1 glass-card border-white/5 transition-all duration-300 ${
                  isCompleted ? 'border-primary/20 bg-primary/[0.02]' : ''
                } ${
                  isLocked ? 'opacity-50 select-none' : 'hover:border-white/10 hover:bg-white/[0.01]'
                }`}
              >
                <CardContent className="p-6 space-y-4">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                    <div className="flex items-center gap-2.5">
                      <span className="text-xs font-semibold text-muted-foreground tracking-wider uppercase">STAGE {index + 1}</span>
                      <Badge className="bg-white/5 text-white/80 border-white/10 text-[10px] py-0 px-2 font-medium">{step.duration}</Badge>
                      {isCompleted && (
                        <Badge className="bg-primary/20 text-primary border-primary/10 text-[10px] py-0 px-2 font-semibold">Completed</Badge>
                      )}
                      {!isCompleted && !isLocked && (
                        <Badge variant="outline" className="border-primary/30 text-primary text-[10px] py-0 px-2 font-medium">Ready</Badge>
                      )}
                    </div>
                    
                    <Button
                      size="sm"
                      variant={isCompleted ? "secondary" : "default"}
                      disabled={isLocked}
                      onClick={() => handleToggleStep(step.id, isLocked)}
                      className={`rounded-xl text-xs h-8 px-4 ${
                        isCompleted 
                          ? 'bg-white/5 border border-white/10 hover:bg-white/10 text-white' 
                          : 'bg-primary hover:bg-primary/90 text-white shadow-md shadow-primary/10'
                      }`}
                    >
                      {isCompleted ? 'Mark Active' : 'Complete Stage'}
                    </Button>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-xl font-bold font-headline text-white">{step.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
                  </div>

                  {/* Curated Resources */}
                  {!isLocked && (
                    <div className="pt-4 border-t border-white/5 space-y-2.5">
                      <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                        <BookOpen className="h-3.5 w-3.5 text-primary" /> Suggested Resources
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {step.resources.map((res) => (
                          <div 
                            key={res} 
                            className="text-xs bg-white/5 border border-white/5 rounded-lg py-1 px-3 text-white/80 flex items-center gap-1 hover:border-primary/30 cursor-pointer hover:bg-white/10 transition-colors"
                          >
                            <span>{res}</span>
                            <ArrowRight className="h-3 w-3 text-muted-foreground group-hover:text-primary" />
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          );
        })}
      </div>
    </div>
  );
}
