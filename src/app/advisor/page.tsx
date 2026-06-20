
"use client"

import { useState, useRef, useEffect } from 'react';
import { aiChatAdvisorQuery } from '@/ai/flows/ai-chat-advisor-query';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Send, Bot, User, Sparkles, Loader2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

type Message = {
  role: 'user' | 'assistant';
  content: string;
};

export default function AdvisorPage() {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: "Hello! I'm your CareerCompass AI Advisor. Ask me anything about technology career paths, industry trends, or how to get started in a specific field!" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsLoading(true);

    try {
      const result = await aiChatAdvisorQuery({ query: userMessage });
      setMessages(prev => [...prev, { role: 'assistant', content: result.response }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'assistant', content: "I'm sorry, I encountered an error. Please try again later." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="h-screen flex flex-col p-6 max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold font-headline">AI Career Advisor</h1>
          <p className="text-muted-foreground">Expert guidance on your professional tech journey.</p>
        </div>
        <Badge variant="outline" className="glass py-1 px-3 flex gap-2">
          <Sparkles className="h-3 w-3 text-primary" /> Powered by Gemini
        </Badge>
      </div>

      <div className="flex-1 min-h-0 glass-card rounded-2xl overflow-hidden flex flex-col mb-4">
        <ScrollArea className="flex-1 p-6">
          <div className="space-y-6">
            {messages.map((m, i) => (
              <div key={i} className={`flex gap-4 ${m.role === 'user' ? 'justify-end' : ''}`}>
                {m.role === 'assistant' && (
                  <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                    <Bot className="h-4 w-4 text-primary" />
                  </div>
                )}
                <div 
                  className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                    m.role === 'user' 
                      ? 'bg-primary text-white rounded-tr-none' 
                      : 'bg-white/5 border border-white/5 rounded-tl-none'
                  }`}
                >
                  {m.content}
                </div>
                {m.role === 'user' && (
                  <div className="h-8 w-8 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0">
                    <User className="h-4 w-4" />
                  </div>
                )}
              </div>
            ))}
            {isLoading && (
              <div className="flex gap-4">
                <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                  <Bot className="h-4 w-4 text-primary" />
                </div>
                <div className="bg-white/5 border border-white/5 rounded-2xl rounded-tl-none px-4 py-3">
                  <Loader2 className="h-4 w-4 animate-spin text-primary" />
                </div>
              </div>
            )}
            <div ref={scrollRef} />
          </div>
        </ScrollArea>

        <div className="p-4 border-t border-white/5 bg-white/[0.02]">
          <form 
            onSubmit={(e) => { e.preventDefault(); handleSend(); }}
            className="flex gap-3"
          >
            <Input 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about roadmaps, salaries, or skills..."
              className="glass border-white/5 h-12"
              disabled={isLoading}
            />
            <Button 
              type="submit" 
              size="icon" 
              className="h-12 w-12 rounded-xl flex-shrink-0"
              disabled={isLoading || !input.trim()}
            >
              <Send className="h-5 w-5" />
            </Button>
          </form>
        </div>
      </div>
      
      <div className="flex flex-wrap gap-2 justify-center">
        <span className="text-xs text-muted-foreground mr-2 self-center">Try asking:</span>
        <button 
          onClick={() => setInput("What's the difference between UI and UX?")}
          className="text-xs px-3 py-1.5 rounded-full glass border-white/5 hover:border-primary/50 transition-colors"
        >
          UI vs UX differences?
        </button>
        <button 
          onClick={() => setInput("How much do Data Scientists earn in 2024?")}
          className="text-xs px-3 py-1.5 rounded-full glass border-white/5 hover:border-primary/50 transition-colors"
        >
          Data Science salaries
        </button>
        <button 
          onClick={() => setInput("Recommend a roadmap for DevOps")}
          className="text-xs px-3 py-1.5 rounded-full glass border-white/5 hover:border-primary/50 transition-colors"
        >
          DevOps roadmap
        </button>
      </div>
    </div>
  );
}
