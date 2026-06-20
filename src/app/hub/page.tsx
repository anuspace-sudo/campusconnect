
'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Briefcase, Video, BookOpen, ExternalLink, Library } from 'lucide-react';

const tools = [
  { title: 'Resume Builder', type: 'Tool', icon: Briefcase, color: 'text-blue-500' },
  { title: 'Interview Prep', type: 'Video', icon: Video, color: 'text-purple-500' },
  { title: 'Tech Glossaries', type: 'Docs', icon: Library, color: 'text-emerald-500' },
  { title: 'Case Studies', type: 'Book', icon: BookOpen, color: 'text-orange-500' },
];

export default function ToolsHubPage() {
  return (
    <div className="p-8 max-w-6xl mx-auto space-y-8 animate-fade-in">
      <div>
        <h1 className="text-4xl font-bold font-headline">Tools & Resources Hub</h1>
        <p className="text-muted-foreground">Everything you need to boost your technical career search.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {tools.map((tool) => (
          <Card key={tool.title} className="glass-card border-white/5 group cursor-pointer">
            <CardContent className="p-6 flex flex-col items-center text-center">
              <div className={`h-16 w-16 rounded-2xl bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform ${tool.color}`}>
                <tool.icon className="h-8 w-8" />
              </div>
              <h3 className="text-lg font-bold font-headline mb-2">{tool.title}</h3>
              <Badge variant="secondary" className="glass">{tool.type}</Badge>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="glass-card border-white/5 bg-gradient-to-br from-primary/10 to-transparent">
        <CardContent className="p-8 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="max-w-xl">
            <h2 className="text-2xl font-bold mb-4">Job Board Integration Coming Soon!</h2>
            <p className="text-muted-foreground">We're working on connecting CareerCompass directly with top tech job boards to show you real-time openings matched to your roadmap.</p>
          </div>
          <div className="flex gap-4">
            <Badge className="bg-primary/20 text-primary border-primary/20 py-2 px-6">Q3 2024</Badge>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
