
'use client';

import { useUser, useDoc, useFirestore } from '@/firebase';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  LayoutDashboard, 
  BrainCircuit, 
  Target, 
  TrendingUp, 
  ArrowRight,
  Sparkles,
  Clock
} from 'lucide-react';
import Link from 'next/link';
import { doc } from 'firebase/firestore';
import { useMemo } from 'react';
import { Skeleton } from '@/components/ui/skeleton';

export default function DashboardPage() {
  const { user, loading: userLoading } = useUser();
  const firestore = useFirestore();

  const userRef = useMemo(() => {
    if (!firestore || !user) return null;
    return doc(firestore, 'users', user.uid);
  }, [firestore, user]);

  const { data: profile, loading: profileLoading } = useDoc(userRef);

  if (userLoading || profileLoading) {
    return (
      <div className="p-8 space-y-8 animate-fade-in">
        <div className="space-y-2">
          <Skeleton className="h-10 w-48" />
          <Skeleton className="h-4 w-64" />
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          <Skeleton className="h-32 rounded-2xl" />
          <Skeleton className="h-32 rounded-2xl" />
          <Skeleton className="h-32 rounded-2xl" />
        </div>
        <Skeleton className="h-64 w-full rounded-2xl" />
      </div>
    );
  }

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8 animate-fade-in">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-4xl font-bold font-headline">
            Welcome back, {user?.displayName || profile?.displayName || 'Explorer'}!
          </h1>
          <p className="text-muted-foreground">Here's a summary of your career navigation journey.</p>
        </div>
        <Button asChild>
          <Link href="/quiz">
            <Sparkles className="mr-2 h-4 w-4" /> 
            {profile?.onboardingCompleted ? 'Retake Discovery Quiz' : 'Complete Onboarding'}
          </Link>
        </Button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard 
          title="Quiz Status" 
          value={profile?.onboardingCompleted ? 'Completed' : 'Pending'} 
          icon={BrainCircuit}
          description="Your traits are being analyzed."
        />
        <StatCard 
          title="Top Match" 
          value="AI & ML" 
          icon={Target}
          description="Based on your interests."
        />
        <StatCard 
          title="Market Growth" 
          value="+35%" 
          icon={TrendingUp}
          description="High demand for AI roles."
        />
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <Card className="glass-card border-white/5 overflow-hidden">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-primary" /> Recent Activity
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <ActivityItem 
                title="Explored Cybersecurity" 
                time="2 hours ago" 
                status="Viewed Roadmap"
              />
              <ActivityItem 
                title="Career Comparison" 
                time="Yesterday" 
                status="Web Dev vs Cloud"
              />
              <ActivityItem 
                title="Account Created" 
                time="2 days ago" 
                status="Welcome!"
              />
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card border-white/5 bg-primary/5">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-primary" /> Recommended for You
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="p-4 rounded-xl bg-white/5 border border-white/10">
              <h4 className="font-bold mb-1">New AI Roadmap Available</h4>
              <p className="text-sm text-muted-foreground mb-4">A step-by-step guide to becoming a GenAI Engineer in 2024.</p>
              <Button size="sm" variant="secondary" className="w-full" asChild>
                <Link href="/roadmap">View Roadmap <ArrowRight className="ml-2 h-3 w-3" /></Link>
              </Button>
            </div>
            <div className="p-4 rounded-xl bg-white/5 border border-white/10">
              <h4 className="font-bold mb-1">Upcoming Webinar</h4>
              <p className="text-sm text-muted-foreground mb-4">"Navigating the first 90 days of your tech career."</p>
              <Button size="sm" variant="outline" className="w-full">Register Now</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function StatCard({ title, value, description, icon: Icon }: any) {
  return (
    <Card className="glass-card border-white/5 group">
      <CardContent className="pt-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-muted-foreground">{title}</span>
          <Icon className="h-5 w-5 text-primary group-hover:scale-110 transition-transform" />
        </div>
        <div className="text-2xl font-bold font-headline">{value}</div>
        <p className="text-xs text-muted-foreground mt-1">{description}</p>
      </CardContent>
    </Card>
  );
}

function ActivityItem({ title, time, status }: any) {
  return (
    <div className="flex justify-between items-center py-2 border-b border-white/5 last:border-0">
      <div>
        <div className="text-sm font-medium">{title}</div>
        <div className="text-xs text-muted-foreground">{status}</div>
      </div>
      <div className="text-xs text-muted-foreground">{time}</div>
    </div>
  );
}
