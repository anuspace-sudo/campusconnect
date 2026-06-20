
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { 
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
  BarChart3
} from 'lucide-react';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardContent } from '@/components/ui/card';

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative pt-32 pb-24 px-6 lg:px-12 overflow-hidden border-b border-white/5">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full -z-10 opacity-30">
          <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-primary/30 blur-[150px] rounded-full" />
          <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-accent/30 blur-[150px] rounded-full" />
        </div>

        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col items-center text-center space-y-8">
            <Badge variant="outline" className="px-4 py-1.5 rounded-full glass border-white/10 text-primary animate-fade-in-up">
              <Sparkles className="mr-2 h-3.5 w-3.5" />
              Now powered by Gemini 1.5 Flash
            </Badge>
            
            <h1 className="text-6xl md:text-8xl font-bold tracking-tight leading-[0.9] premium-gradient-text animate-fade-in-up delay-100">
              Navigate your tech <br />
              career with <span className="text-primary italic">precision.</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl leading-relaxed animate-fade-in-up delay-200">
              CareerCompass is the intelligent OS for students exploring the technology landscape. Match your personality to high-growth domains using AI.
            </p>

            <div className="flex flex-col sm:flex-row gap-5 animate-fade-in-up delay-300 pt-4">
              <Button size="lg" className="rounded-full px-10 h-14 text-lg font-semibold shadow-2xl shadow-primary/20" asChild>
                <Link href="/quiz">
                  Take the Quiz <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" className="rounded-full px-10 h-14 text-lg font-semibold glass" asChild>
                <Link href="/explorer">Browse Domains</Link>
              </Button>
            </div>

            <div className="pt-20 grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-16 opacity-50 filter grayscale contrast-125">
              {['Microsoft', 'Google', 'Amazon', 'Meta'].map(brand => (
                <div key={brand} className="text-2xl font-bold font-headline tracking-tighter">{brand}</div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Domain Explorer Bento Section */}
      <section className="py-32 px-6 lg:px-12 bg-white/[0.01]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="max-w-2xl space-y-4">
              <h2 className="text-4xl md:text-5xl font-bold">Explore the tech frontier.</h2>
              <p className="text-xl text-muted-foreground">Detailed roadmaps and insights for 50+ high-demand technology fields.</p>
            </div>
            <Button variant="link" className="text-primary text-lg p-0 h-auto font-bold group" asChild>
              <Link href="/explorer" className="flex items-center">
                Explore all domains <ChevronRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2 relative h-[450px] rounded-3xl overflow-hidden glass-card group">
               <Image 
                src="https://picsum.photos/seed/ai-hub/1200/800" 
                alt="AI Domain" 
                fill 
                className="object-cover opacity-40 group-hover:scale-105 transition-transform duration-700"
                data-ai-hint="artificial intelligence"
               />
               <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent p-10 flex flex-col justify-end">
                  <Badge className="w-fit mb-4 bg-primary/20 text-primary border-primary/20 backdrop-blur-md">Hot Demand</Badge>
                  <h3 className="text-4xl font-bold mb-4">AI & Machine Learning</h3>
                  <p className="text-muted-foreground text-lg max-w-md">Design the future of human-computer interaction and generative models.</p>
               </div>
            </div>
            <div className="h-[450px] rounded-3xl overflow-hidden glass-card p-10 flex flex-col justify-between border-white/10">
              <div className="space-y-6">
                <div className="h-14 w-14 rounded-2xl bg-accent/20 flex items-center justify-center text-accent">
                  <ShieldCheck className="h-8 w-8" />
                </div>
                <h3 className="text-3xl font-bold">Cybersecurity</h3>
                <p className="text-muted-foreground">Defend digital fortresses against complex global threats.</p>
              </div>
              <Button variant="outline" className="w-full glass rounded-xl py-6" asChild>
                <Link href="/explorer">Learn More</Link>
              </Button>
            </div>
            <div className="h-[450px] rounded-3xl overflow-hidden glass-card p-10 flex flex-col justify-between border-white/10">
              <div className="space-y-6">
                <div className="h-14 w-14 rounded-2xl bg-emerald-500/20 flex items-center justify-center text-emerald-500">
                  <Code className="h-8 w-8" />
                </div>
                <h3 className="text-3xl font-bold">Full-Stack</h3>
                <p className="text-muted-foreground">Architect seamless experiences from browser to database.</p>
              </div>
              <Button variant="outline" className="w-full glass rounded-xl py-6" asChild>
                <Link href="/explorer">Learn More</Link>
              </Button>
            </div>
            <div className="md:col-span-2 relative h-[450px] rounded-3xl overflow-hidden glass-card group">
              <Image 
                src="https://picsum.photos/seed/cloud-hub/1200/800" 
                alt="Cloud Computing" 
                fill 
                className="object-cover opacity-40 group-hover:scale-105 transition-transform duration-700"
                data-ai-hint="cloud computing"
               />
               <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent p-10 flex flex-col justify-end">
                  <Badge className="w-fit mb-4 bg-orange-500/20 text-orange-500 border-orange-500/20 backdrop-blur-md">Infrastructure</Badge>
                  <h3 className="text-4xl font-bold mb-4">Cloud & DevOps</h3>
                  <p className="text-muted-foreground text-lg max-w-md">Scale systems that power the world's most critical digital applications.</p>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison / Why Us Section */}
      <section className="py-32 px-6 lg:px-12 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-24 space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold">Better decisions, faster.</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">Standard career advice is generic. We provide a personalized roadmap built on your unique profile.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div className="glass-card rounded-[40px] p-12 border-primary/20 relative overflow-hidden">
               <div className="absolute top-0 right-0 p-6">
                 <Badge className="bg-primary/20 text-primary">With CareerCompass</Badge>
               </div>
               <div className="space-y-8">
                 <div className="h-16 w-16 rounded-2xl bg-primary flex items-center justify-center text-white">
                    <Target className="h-8 w-8" />
                 </div>
                 <h3 className="text-3xl font-bold">Scientific Matching</h3>
                 <ul className="space-y-4">
                    {[
                      'AI-powered personality-domain alignment',
                      'Real-time market demand tracking',
                      'Personalized learning roadmaps',
                      '24/7 AI career advisor access'
                    ].map(item => (
                      <li key={item} className="flex items-center gap-3 text-lg">
                        <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                 </ul>
               </div>
            </div>
            <div className="glass-card rounded-[40px] p-12 opacity-60">
               <div className="absolute top-0 right-0 p-6">
                 <Badge variant="outline">Traditional Search</Badge>
               </div>
               <div className="space-y-8">
                 <div className="h-16 w-16 rounded-2xl bg-white/5 flex items-center justify-center text-muted-foreground">
                    <Search className="h-8 w-8" />
                 </div>
                 <h3 className="text-3xl font-bold">Generic Discovery</h3>
                 <ul className="space-y-4">
                    {[
                      'Hours of fragmented Google searches',
                      'Outdated salary information',
                      'Generic "Top 10" lists',
                      'Overwhelming roadmap options'
                    ].map(item => (
                      <li key={item} className="flex items-center gap-3 text-lg text-muted-foreground">
                        <div className="h-6 w-6 rounded-full border border-white/10 flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                 </ul>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-24 px-6 lg:px-12 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
          <Stat value="120K+" label="Students Guided" icon={Users} />
          <Stat value="50+" label="Tech Domains" icon={BarChart3} />
          <Stat value="24/7" label="AI Support" icon={Sparkles} />
          <Stat value="35%" label="Career Growth" icon={TrendingUp} />
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-32 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-20">Student Success Stories</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <TestimonialCard 
              name="Sarah Chen" 
              role="AI Engineer at TechSoft" 
              quote="The discovery quiz matched me to AI/ML when I was lost in web dev. The roadmap was my bible for 6 months."
            />
            <TestimonialCard 
              name="Marcus Johnson" 
              role="CS Student" 
              quote="I finally understand the difference between Cloud Engineering and DevOps. The comparison tool is a game changer."
            />
            <TestimonialCard 
              name="Elena Rodriguez" 
              role="Security Analyst" 
              quote="CareerCompass cut through the noise. It's like having a senior industry mentor available 24/7."
            />
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-32 px-6 lg:px-12 bg-white/[0.01]">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl font-bold">Common Questions</h2>
            <p className="text-muted-foreground">Everything you need to know about CareerCompass.</p>
          </div>
          <Accordion type="single" collapsible className="w-full space-y-4">
            <AccordionItem value="item-1" className="glass px-6 rounded-2xl border-white/5">
              <AccordionTrigger className="text-lg font-bold hover:no-underline py-6">Is the AI career advice personalized?</AccordionTrigger>
              <AccordionContent className="text-muted-foreground pb-6">
                Absolutely. Our AI analyzes your quiz results, interests, and background to provide advice that is specifically tailored to your unique profile.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2" className="glass px-6 rounded-2xl border-white/5">
              <AccordionTrigger className="text-lg font-bold hover:no-underline py-6">How often is market data updated?</AccordionTrigger>
              <AccordionContent className="text-muted-foreground pb-6">
                We refresh our industry data, salary ranges, and growth statistics monthly based on global employment reports and technical hiring trends.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3" className="glass px-6 rounded-2xl border-white/5">
              <AccordionTrigger className="text-lg font-bold hover:no-underline py-6">Is CareerCompass free for students?</AccordionTrigger>
              <AccordionContent className="text-muted-foreground pb-6">
                The core Discovery Quiz and Explorer are free for students. We offer premium roadmap tracking and advanced AI features for a small subscription.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-32 px-6 lg:px-12 relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-full bg-primary/20 blur-[180px] rounded-full" />
        </div>
        <div className="max-w-4xl mx-auto text-center glass-card rounded-[50px] p-16 md:p-24 border-white/10 space-y-10">
          <h2 className="text-5xl md:text-6xl font-bold leading-tight">Ready to master your future?</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">Join 120,000+ students already building their professional tech careers with CareerCompass.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Button size="lg" className="rounded-full px-12 h-16 text-xl font-bold shadow-2xl shadow-primary/30" asChild>
              <Link href="/quiz">Get Started Free</Link>
            </Button>
            <Button variant="outline" size="lg" className="rounded-full px-12 h-16 text-xl font-bold glass" asChild>
              <Link href="/login">Sign In</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 px-6 lg:px-12 border-t border-white/5">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12">
          <div className="space-y-4">
            <div className="text-2xl font-bold tracking-tighter">CareerCompass</div>
            <p className="text-sm text-muted-foreground">The ultimate career navigation OS for the next generation of technical leaders.</p>
          </div>
          <div>
            <h4 className="font-bold mb-6">Product</h4>
            <ul className="space-y-4 text-sm text-muted-foreground">
              <li><Link href="/explorer" className="hover:text-primary transition-colors">Explorer</Link></li>
              <li><Link href="/quiz" className="hover:text-primary transition-colors">Discovery Quiz</Link></li>
              <li><Link href="/advisor" className="hover:text-primary transition-colors">AI Advisor</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6">Resources</h4>
            <ul className="space-y-4 text-sm text-muted-foreground">
              <li><Link href="/roadmap" className="hover:text-primary transition-colors">Roadmaps</Link></li>
              <li><Link href="/hub" className="hover:text-primary transition-colors">Tools Hub</Link></li>
              <li><Link href="/community" className="hover:text-primary transition-colors">Community</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6">Legal</h4>
            <ul className="space-y-4 text-sm text-muted-foreground">
              <li><span className="cursor-pointer hover:text-primary transition-colors">Privacy</span></li>
              <li><span className="cursor-pointer hover:text-primary transition-colors">Terms</span></li>
              <li><span className="cursor-pointer hover:text-primary transition-colors">Security</span></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/5 flex justify-between items-center text-xs text-muted-foreground uppercase tracking-widest">
           <div>© 2024 CareerCompass Inc.</div>
           <div className="flex gap-8">
             <span>Twitter</span>
             <span>GitHub</span>
             <span>LinkedIn</span>
           </div>
        </div>
      </footer>
    </div>
  );
}

function Stat({ value, label, icon: Icon }: any) {
  return (
    <div className="space-y-2">
      <div className="flex justify-center mb-4">
        <div className="h-10 w-10 rounded-xl bg-white/5 flex items-center justify-center text-primary">
          <Icon className="h-5 w-5" />
        </div>
      </div>
      <div className="text-4xl font-bold font-headline">{value}</div>
      <div className="text-sm text-muted-foreground uppercase tracking-wider">{label}</div>
    </div>
  );
}

function TestimonialCard({ name, role, quote }: any) {
  return (
    <Card className="glass-card border-white/5 rounded-3xl p-8 hover:-translate-y-2 transition-transform">
      <CardContent className="p-0 space-y-6">
        <p className="text-lg italic leading-relaxed text-muted-foreground">"{quote}"</p>
        <div className="flex items-center gap-4">
          <div className="h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">
            {name[0]}
          </div>
          <div>
            <div className="font-bold">{name}</div>
            <div className="text-xs text-muted-foreground">{role}</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function DomainCardPlaceholder({ title, description, icon: Icon, color }: any) {
  return (
    <div className="glass-card rounded-3xl p-10 flex flex-col justify-between border-white/10 min-h-[400px]">
      <div className="space-y-6">
        <div className={`h-14 w-14 rounded-2xl bg-${color}/20 flex items-center justify-center text-${color}`}>
          <Icon className="h-8 w-8" />
        </div>
        <h3 className="text-3xl font-bold">{title}</h3>
        <p className="text-muted-foreground">{description}</p>
      </div>
      <Button variant="outline" className="w-full glass rounded-xl py-6" asChild>
        <Link href="/explorer">Learn More</Link>
      </Button>
    </div>
  );
}
