
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Search, Filter, TrendingUp, DollarSign, Clock } from 'lucide-react';
import Image from 'next/image';

const domains = [
  {
    id: 'ai-ml',
    title: 'AI & Machine Learning',
    description: 'Developing algorithms that allow computers to learn and make decisions.',
    salary: '$120k - $180k',
    difficulty: 'Hard',
    growth: '+35%',
    tags: ['Python', 'Math', 'Data'],
    image: 'https://picsum.photos/seed/ai-123/600/400'
  },
  {
    id: 'cyber',
    title: 'Cybersecurity',
    description: 'Protecting systems, networks, and programs from digital attacks.',
    salary: '$100k - $160k',
    difficulty: 'Medium',
    growth: '+28%',
    tags: ['Networking', 'Security', 'Linux'],
    image: 'https://picsum.photos/seed/sec-456/600/400'
  },
  {
    id: 'cloud',
    title: 'Cloud Computing',
    description: 'Delivering computing services over the internet to offer faster innovation.',
    salary: '$110k - $170k',
    difficulty: 'Medium',
    growth: '+22%',
    tags: ['AWS', 'Azure', 'DevOps'],
    image: 'https://picsum.photos/seed/cloud-789/600/400'
  },
  {
    id: 'web',
    title: 'Web Development',
    description: 'Creating websites and web applications for browsers.',
    salary: '$80k - $150k',
    difficulty: 'Easy',
    growth: '+18%',
    tags: ['JS', 'React', 'HTML/CSS'],
    image: 'https://picsum.photos/seed/web-101/600/400'
  },
  {
    id: 'data',
    title: 'Data Science',
    description: 'Extracting knowledge and insights from structured and unstructured data.',
    salary: '$115k - $175k',
    difficulty: 'Medium',
    growth: '+25%',
    tags: ['Statistics', 'Python', 'SQL'],
    image: 'https://picsum.photos/seed/data-202/600/400'
  },
  {
    id: 'mobile',
    title: 'Mobile Development',
    description: 'Developing software specifically for mobile devices.',
    salary: '$90k - $160k',
    difficulty: 'Medium',
    growth: '+20%',
    tags: ['Swift', 'Kotlin', 'UI'],
    image: 'https://picsum.photos/seed/mob-303/600/400'
  }
];

export default function ExplorerPage() {
  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="mb-12">
        <h1 className="text-4xl font-bold font-headline mb-4">Tech Domain Explorer</h1>
        <p className="text-muted-foreground text-lg">Browse through high-demand technology fields and find your niche.</p>
      </div>

      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search domains, skills, or tools..." className="pl-10 glass" />
        </div>
        <Badge variant="outline" className="h-10 px-4 glass cursor-pointer flex gap-2">
          <Filter className="h-4 w-4" /> Filters
        </Badge>
      </div>

      <div className="bento-grid">
        {domains.map((domain) => (
          <Card key={domain.id} className="glass-card group overflow-hidden border-white/5 flex flex-col h-full">
            <div className="relative h-48 w-full overflow-hidden">
              <Image 
                src={domain.image} 
                alt={domain.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
                data-ai-hint="tech domain"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center">
                <Badge className="bg-primary/80 backdrop-blur-md border-none">{domain.difficulty}</Badge>
                <div className="flex gap-2">
                   {domain.tags.slice(0, 2).map(tag => (
                     <Badge key={tag} variant="secondary" className="bg-white/10 backdrop-blur-md text-[10px] uppercase">{tag}</Badge>
                   ))}
                </div>
              </div>
            </div>
            <CardHeader>
              <CardTitle className="font-headline text-2xl">{domain.title}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6 flex-1 flex flex-col justify-between">
              <p className="text-muted-foreground text-sm line-clamp-2">
                {domain.description}
              </p>
              
              <div className="grid grid-cols-3 gap-4 py-4 border-y border-white/5">
                <div className="space-y-1">
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <DollarSign className="h-3 w-3" /> Salary
                  </div>
                  <div className="text-xs font-bold text-foreground truncate">{domain.salary}</div>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <TrendingUp className="h-3 w-3" /> Growth
                  </div>
                  <div className="text-xs font-bold text-primary">{domain.growth}</div>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Clock className="h-3 w-3" /> Entry
                  </div>
                  <div className="text-xs font-bold text-foreground">6-12 mo</div>
                </div>
              </div>

              <Badge variant="outline" className="w-full justify-center py-2 glass hover:bg-primary hover:text-white transition-colors cursor-pointer mt-4">
                View Roadmap
              </Badge>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
