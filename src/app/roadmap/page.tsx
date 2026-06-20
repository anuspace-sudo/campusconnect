
'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Map, CheckCircle2, Circle, ArrowRight } from 'lucide-react';

const roadmapSteps = [
  { id: 1, title: 'CS Fundamentals', status: 'completed', duration: '2-3 months' },
  { id: 2, title: 'Web Development Basics', status: 'completed', duration: '1-2 months' },
  { id: 3, title: 'React & Modern Frameworks', status: 'current', duration: '3-4 months' },
  { id: 4, title: 'Backend Systems & APIs', status: 'locked', duration: '2 months' },
  { id: 5, title: 'Cloud Infrastructure', status: 'locked', duration: '2 months' },
];

export default function RoadmapPage() {
  return (
    <div className="p-8 max-w-4xl mx-auto space-y-8 animate-fade-in">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-4xl font-bold font-headline">Your Learning Roadmap</h1>
          <p className="text-muted-foreground italic">Customized for Full-Stack Development</p>
        </div>
        <Badge variant="outline" className="glass py-1 px-4">
          <Map className="mr-2 h-4 w-4" /> 5 Total Stages
        </Badge>
      </div>

      <div className="space-y-4">
        {roadmapSteps.map((step, index) => (
          <div key={step.id} className="relative flex gap-6">
            {index !== roadmapSteps.length - 1 && (
              <div className="absolute left-6 top-10 bottom-0 w-0.5 bg-white/5" />
            )}
            
            <div className={`h-12 w-12 rounded-full flex items-center justify-center flex-shrink-0 z-10 ${
              step.status === 'completed' ? 'bg-emerald-500/20 text-emerald-500' :
              step.status === 'current' ? 'bg-primary/20 text-primary border border-primary animate-pulse' :
              'bg-white/5 text-muted-foreground'
            }`}>
              {step.status === 'completed' ? <CheckCircle2 className="h-6 w-6" /> : 
               step.status === 'current' ? <Circle className="h-6 w-6 fill-current" /> :
               <Circle className="h-6 w-6" />}
            </div>

            <Card className={`flex-1 glass-card border-white/5 ${step.status === 'current' ? 'border-primary/50' : ''}`}>
              <CardContent className="p-6 flex justify-between items-center">
                <div>
                  <h3 className="text-lg font-bold font-headline">{step.title}</h3>
                  <p className="text-xs text-muted-foreground mt-1">Est. Duration: {step.duration}</p>
                </div>
                {step.status === 'current' && (
                  <Badge className="bg-primary hover:bg-primary">Continue Learning</Badge>
                )}
                {step.status === 'locked' && (
                  <Badge variant="outline" className="text-muted-foreground border-white/10">Locked</Badge>
                )}
              </CardContent>
            </Card>
          </div>
        ))}
      </div>
    </div>
  );
}
