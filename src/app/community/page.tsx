
'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Users, MessageSquare, Heart, Share2 } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';

export default function CommunityPage() {
  return (
    <div className="p-8 max-w-4xl mx-auto space-y-8 animate-fade-in">
      <div>
        <h1 className="text-4xl font-bold font-headline">Community Hub</h1>
        <p className="text-muted-foreground">Connect with other students navigating their tech futures.</p>
      </div>

      <div className="space-y-6">
        {[1, 2, 3].map((post) => (
          <Card key={post} className="glass-card border-white/5">
            <CardContent className="p-6 space-y-4">
              <div className="flex items-center gap-3">
                <Avatar className="h-10 w-10">
                  <AvatarFallback className="bg-primary/10 text-primary">U{post}</AvatarFallback>
                </Avatar>
                <div>
                  <div className="font-bold text-sm">TechExplorer_{post}</div>
                  <div className="text-xs text-muted-foreground">Posted 3 hours ago in #Cybersecurity</div>
                </div>
              </div>
              
              <p className="text-sm leading-relaxed text-muted-foreground">
                Just completed my first module in the Cybersecurity roadmap! The networking section was intense but super interesting. Does anyone have tips for practicing SQL injection labs safely?
              </p>

              <div className="flex items-center gap-6 pt-4 border-t border-white/5 text-muted-foreground">
                <button className="flex items-center gap-2 hover:text-primary transition-colors text-xs">
                  <Heart className="h-4 w-4" /> 12 Likes
                </button>
                <button className="flex items-center gap-2 hover:text-primary transition-colors text-xs">
                  <MessageSquare className="h-4 w-4" /> 4 Comments
                </button>
                <button className="flex items-center gap-2 hover:text-primary transition-colors text-xs">
                  <Share2 className="h-4 w-4" /> Share
                </button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="text-center py-12">
        <Button variant="outline" className="glass">Load More Posts</Button>
      </div>
    </div>
  );
}
