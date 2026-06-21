'use client';

import { useState, useEffect, useMemo } from 'react';
import { useUser, useDoc, useFirestore } from '@/firebase';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { 
  Briefcase, 
  Search, 
  ExternalLink, 
  Check, 
  Star, 
  Bookmark, 
  Layers, 
  Cpu, 
  ShieldCheck, 
  Globe, 
  Award, 
  Loader2,
  RefreshCcw,
  Sparkles
} from 'lucide-react';
import { doc, setDoc } from 'firebase/firestore';

interface ToolItem {
  id: string;
  title: string;
  category: 'web' | 'ai' | 'cyber' | 'cloud' | 'cert';
  type: 'Tool' | 'Certification';
  desc: string;
  link: string;
}

const resourcesData: ToolItem[] = [
  // Web Dev
  { id: 't1', title: 'React', category: 'web', type: 'Tool', desc: 'Component-based frontend UI development library developed by Meta.', link: 'https://react.dev' },
  { id: 't2', title: 'Next.js', category: 'web', type: 'Tool', desc: 'React framework providing SSR, static site generation, and optimized pipelines.', link: 'https://nextjs.org' },
  { id: 't3', title: 'Git & GitHub', category: 'web', type: 'Tool', desc: 'Distributed version control system to track changes and collaborate.', link: 'https://github.com' },
  { id: 't4', title: 'VS Code', category: 'web', type: 'Tool', desc: 'Highly customizable developer text editor with rich extensions.', link: 'https://code.visualstudio.com' },
  { id: 't5', title: 'Tailwind CSS', category: 'web', type: 'Tool', desc: 'Utility-first CSS framework for writing custom stylesheets rapidly.', link: 'https://tailwindcss.com' },

  // AI / ML
  { id: 't6', title: 'Python', category: 'ai', type: 'Tool', desc: 'High-level programming language optimized for stats, data science, and neural models.', link: 'https://python.org' },
  { id: 't7', title: 'PyTorch', category: 'ai', type: 'Tool', desc: 'Flexible, open-source deep learning framework created by Meta AI Research.', link: 'https://pytorch.org' },
  { id: 't8', title: 'TensorFlow', category: 'ai', type: 'Tool', desc: 'End-to-end open-source machine learning framework created by Google.', link: 'https://tensorflow.org' },
  { id: 't9', title: 'Hugging Face', category: 'ai', type: 'Tool', desc: 'Platform and community for pre-trained transformer model hubs and datasets.', link: 'https://huggingface.co' },
  { id: 't10', title: 'Jupyter Notebooks', category: 'ai', type: 'Tool', desc: 'Web application that allows creating and sharing live equations, models, and charts.', link: 'https://jupyter.org' },

  // Cybersecurity
  { id: 't11', title: 'Kali Linux', category: 'cyber', type: 'Tool', desc: 'Debian-derived Linux distribution designed for digital forensics and penetration testing.', link: 'https://kali.org' },
  { id: 't12', title: 'Wireshark', category: 'cyber', type: 'Tool', desc: 'The world\'s foremost packet sniffing utility to analyze network queries.', link: 'https://wireshark.org' },
  { id: 't13', title: 'Metasploit', category: 'cyber', type: 'Tool', desc: 'Penetration testing platform that helps discover security vulnerabilities.', link: 'https://metasploit.com' },
  { id: 't14', title: 'Nmap', category: 'cyber', type: 'Tool', desc: 'Free utility for network discovery, port scanning, and security auditing.', link: 'https://nmap.org' },
  { id: 't15', title: 'Burp Suite', category: 'cyber', type: 'Tool', desc: 'Comprehensive graphical tool set for testing web application security.', link: 'https://portswigger.net/burp' },

  // Cloud & DevOps
  { id: 't16', title: 'AWS Cloud Console', category: 'cloud', type: 'Tool', desc: 'Amazon Web Services global secure cloud server hosting ecosystem.', link: 'https://aws.amazon.com' },
  { id: 't17', title: 'Docker', category: 'cloud', type: 'Tool', desc: 'Containerization tool to build, ship, package, and deploy light OS bundles.', link: 'https://docker.com' },
  { id: 't18', title: 'Kubernetes', category: 'cloud', type: 'Tool', desc: 'Production-grade orchestration system to scale and manage docker packages.', link: 'https://kubernetes.io' },
  { id: 't19', title: 'Terraform', category: 'cloud', type: 'Tool', desc: 'Infrastructure as Code (IaC) tool to declare and provision multi-cloud nodes.', link: 'https://terraform.io' },
  { id: 't20', title: 'GitHub Actions', category: 'cloud', type: 'Tool', desc: 'CI/CD automation service to compile, test, test pipelines, and host builds.', link: 'https://github.com/features/actions' },

  // Certifications
  { id: 't21', title: 'AWS Solutions Architect', category: 'cert', type: 'Certification', desc: 'Industry benchmark certification validating cloud architecture design competencies.', link: 'https://aws.amazon.com/certification/certified-solutions-architect-associate/' },
  { id: 't22', title: 'CompTIA Security+', category: 'cert', type: 'Certification', desc: 'Baseline international cybersecurity credential validating core threat analysis skills.', link: 'https://www.comptia.org/certifications/security' },
  { id: 't23', title: 'Certified Ethical Hacker (CEH)', category: 'cert', type: 'Certification', desc: 'Validates knowledge in auditing network infrastructures using hacking tools.', link: 'https://www.eccouncil.org/programs/certified-ethical-hacker-ceh/' },
  { id: 't24', title: 'Google Professional Cloud Architect', category: 'cert', type: 'Certification', desc: 'Validates core competencies to design, develop, and manage robust GCP deployments.', link: 'https://cloud.google.com/learn/certification/cloud-architect' }
];

export default function ToolsHubPage() {
  const { user, loading: userLoading } = useUser();
  const firestore = useFirestore();

  // Firestore Document Ref
  const userRef = useMemo(() => {
    if (!firestore || !user) return null;
    return doc(firestore, 'users', user.uid);
  }, [firestore, user]);

  // Load user profile
  const { data: profile, loading: profileLoading } = useDoc(userRef);

  // States
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [savedTools, setSavedTools] = useState<string[]>([]);
  const [syncing, setSyncing] = useState<boolean>(false);

  // Sync saved tools state on profile load
  useEffect(() => {
    if (profile && profile.savedTools) {
      setSavedTools(profile.savedTools);
    }
  }, [profile]);

  // Handle toggle save/learned
  const handleToggleSaved = async (toolId: string) => {
    if (!user || !userRef) return;

    const isSaved = savedTools.includes(toolId);
    const nextSavedTools = isSaved
      ? savedTools.filter(id => id !== toolId)
      : [...savedTools, toolId];

    setSavedTools(nextSavedTools);
    setSyncing(true);

    try {
      await setDoc(userRef, {
        savedTools: nextSavedTools
      }, { merge: true });
    } catch (e) {
      console.error('Error saving tools data:', e);
    } finally {
      setSyncing(false);
    }
  };

  // Clear all saved tools
  const handleResetSaved = async () => {
    if (!user || !userRef) return;

    setSavedTools([]);
    setSyncing(true);

    try {
      await setDoc(userRef, {
        savedTools: []
      }, { merge: true });
    } catch (e) {
      console.error('Error resetting tools:', e);
    } finally {
      setSyncing(false);
    }
  };

  // Filter & Search Logic
  const filteredTools = useMemo(() => {
    return resourcesData.filter(item => {
      const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
      const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            item.desc.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, activeCategory]);

  const categories = [
    { key: 'all', title: 'All Resources', icon: Layers },
    { key: 'web', title: 'Web Dev', icon: Globe },
    { key: 'ai', title: 'AI & Data', icon: Cpu },
    { key: 'cyber', title: 'Cybersecurity', icon: ShieldCheck },
    { key: 'cloud', title: 'Cloud & DevOps', icon: Briefcase },
    { key: 'cert', title: 'Certifications', icon: Award }
  ];

  if (userLoading || profileLoading) {
    return (
      <div className="p-8 space-y-8 animate-fade-in max-w-6xl mx-auto">
        <div className="space-y-4">
          <Skeleton className="h-10 w-64 rounded-xl" />
          <Skeleton className="h-4 w-96 rounded-lg" />
        </div>
        <div className="flex gap-2">
          <Skeleton className="h-10 w-28 rounded-full" />
          <Skeleton className="h-10 w-28 rounded-full" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Skeleton className="h-44 rounded-2xl" />
          <Skeleton className="h-44 rounded-2xl" />
          <Skeleton className="h-44 rounded-2xl" />
        </div>
      </div>
    );
  }

  return (
    <div className="p-8 max-w-6xl mx-auto space-y-8 animate-fade-in">
      {/* Header section */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-4xl font-bold font-headline flex items-center gap-2">
            <Award className="h-8 w-8 text-primary" /> Tools & Resources Hub
          </h1>
          <p className="text-muted-foreground mt-1">Explore, search, and track core developer tools and cybersecurity credentials.</p>
        </div>
        
        {savedTools.length > 0 && (
          <Button 
            variant="outline" 
            size="sm" 
            className="rounded-full text-xs glass border-red-500/20 text-red-400 hover:bg-red-500/10"
            onClick={handleResetSaved}
          >
            <RefreshCcw className="mr-1.5 h-3.5 w-3.5" /> Clear Stack Checkmarks
          </Button>
        )}
      </header>

      {/* Stats Summary Panel */}
      <Card className="glass-card border-white/5 relative overflow-hidden bg-gradient-to-br from-primary/5 to-transparent">
        <div className="absolute top-[-30px] right-[-30px] w-48 h-48 bg-primary/10 blur-[50px] rounded-full" />
        <CardContent className="p-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-accent" />
              <h2 className="text-lg font-bold text-white">Your Professional Tech Stack</h2>
            </div>
            <p className="text-sm text-muted-foreground">Toggle learned tools and earned certifications below to catalog your engineering skills.</p>
          </div>
          <div className="flex items-center gap-6">
            <div className="text-center bg-white/5 border border-white/5 rounded-2xl px-6 py-3 min-w-[120px]">
              <div className="text-3xl font-extrabold text-primary font-headline">{savedTools.length}</div>
              <span className="text-[10px] uppercase font-bold text-muted-foreground">Items Acquired</span>
            </div>
            <div className="text-xs text-muted-foreground">
              {syncing ? (
                <span className="flex items-center gap-1"><Loader2 className="h-3 w-3 animate-spin text-primary" /> Syncing Stack...</span>
              ) : (
                <span className="flex items-center gap-1"><Check className="h-3 w-3 text-emerald-400" /> Synced to Profile</span>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Search and Category Control */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2 w-full md:w-auto">
          {categories.map((cat) => {
            const IconComponent = cat.icon;
            return (
              <button
                key={cat.key}
                onClick={() => setActiveCategory(cat.key)}
                className={`px-4 py-2 rounded-full text-xs font-semibold border transition-all flex items-center gap-1.5 ${
                  activeCategory === cat.key
                    ? 'bg-primary border-primary text-white shadow-lg shadow-primary/20 scale-[1.02]'
                    : 'bg-white/5 border-white/5 text-muted-foreground hover:text-white hover:bg-white/10'
                }`}
              >
                <IconComponent className="h-3.5 w-3.5" />
                <span>{cat.title}</span>
              </button>
            );
          })}
        </div>

        {/* Search Input */}
        <div className="relative w-full md:max-w-xs">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search tools & certs..."
            className="w-full bg-white/5 border border-white/5 focus:border-primary/50 focus:outline-none rounded-full pl-10 pr-4 py-2 text-xs text-white transition-all placeholder:text-muted-foreground"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Grid List */}
      {filteredTools.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTools.map((tool) => {
            const isSaved = savedTools.includes(tool.id);
            return (
              <Card 
                key={tool.id} 
                className={`glass-card border-white/5 flex flex-col justify-between transition-all duration-300 relative ${
                  isSaved ? 'border-primary/20 bg-primary/[0.01]' : 'hover:border-white/10 hover:bg-white/[0.01]'
                }`}
              >
                <CardHeader className="p-6 pb-2 flex flex-row items-start justify-between gap-4">
                  <div className="space-y-1.5 min-w-0">
                    <div className="flex items-center gap-2">
                      <Badge className="bg-white/5 text-white/70 border-white/5 text-[9px] font-bold uppercase tracking-wider py-0 px-2">
                        {tool.category === 'web' ? 'Web Dev' : 
                         tool.category === 'ai' ? 'AI/ML' : 
                         tool.category === 'cyber' ? 'Security' : 
                         tool.category === 'cloud' ? 'DevOps' : 'Cert'}
                      </Badge>
                      <Badge className="bg-primary/10 text-primary border-primary/10 text-[9px] font-semibold py-0 px-2">
                        {tool.type}
                      </Badge>
                    </div>
                    <CardTitle className="text-xl font-bold font-headline text-white truncate pr-6">{tool.title}</CardTitle>
                  </div>
                  
                  {/* Bookmark Star Toggle */}
                  <button 
                    onClick={() => handleToggleSaved(tool.id)}
                    className={`h-8 w-8 rounded-full flex items-center justify-center border transition-all flex-shrink-0 ${
                      isSaved 
                        ? 'bg-primary border-primary text-white scale-[1.05]' 
                        : 'bg-white/5 border-white/5 text-muted-foreground hover:text-white hover:bg-white/10'
                    }`}
                  >
                    {isSaved ? <Check className="h-4 w-4" /> : <Bookmark className="h-4 w-4" />}
                  </button>
                </CardHeader>
                
                <CardContent className="p-6 pt-2 pb-4 flex-1">
                  <p className="text-xs text-muted-foreground leading-relaxed">{tool.desc}</p>
                </CardContent>
                
                <CardFooter className="p-6 pt-0 flex gap-2 border-t border-white/5 mt-4">
                  <Button 
                    size="sm" 
                    variant="link" 
                    className="flex-1 text-[11px] text-muted-foreground hover:text-white font-bold p-0 justify-start"
                    asChild
                  >
                    <a href={tool.link} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1">
                      <ExternalLink className="h-3 w-3" /> Official Site
                    </a>
                  </Button>

                  <Button
                    size="sm"
                    variant={isSaved ? "secondary" : "default"}
                    onClick={() => handleToggleSaved(tool.id)}
                    className={`rounded-xl text-[10px] h-7 px-3.5 ${
                      isSaved 
                        ? 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 hover:bg-emerald-500/20' 
                        : 'bg-primary hover:bg-primary/95 text-white'
                    }`}
                  >
                    {isSaved ? 'In Stack' : 'Mark Learned'}
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center p-12 text-center border border-white/5 rounded-2xl glass-card">
          <Briefcase className="h-10 w-10 text-muted-foreground mb-4 opacity-40 animate-pulse" />
          <h3 className="font-bold text-white text-lg mb-1">No Matching Resources</h3>
          <p className="text-xs text-muted-foreground max-w-sm">We couldn't find any tools or credentials matching your search terms or filters.</p>
        </div>
      )}
    </div>
  );
}
