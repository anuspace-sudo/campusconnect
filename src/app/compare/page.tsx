
"use client"

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ArrowRightLeft, Check, X, Minus } from 'lucide-react';

const domainData = {
  "ai-ml": {
    name: "AI & Machine Learning",
    difficulty: 9,
    math: 10,
    salary: 95,
    growth: 100,
    remote: "High",
    coding: "Expert"
  },
  "cyber": {
    name: "Cybersecurity",
    difficulty: 7,
    math: 4,
    salary: 85,
    growth: 90,
    remote: "Medium",
    coding: "Advanced"
  },
  "web": {
    name: "Web Development",
    difficulty: 5,
    math: 3,
    salary: 75,
    growth: 80,
    remote: "Very High",
    coding: "Intermediate"
  },
  "cloud": {
    name: "Cloud Computing",
    difficulty: 6,
    math: 3,
    salary: 90,
    growth: 95,
    remote: "High",
    coding: "Intermediate"
  }
};

export default function ComparePage() {
  const [d1, setD1] = useState<string>("ai-ml");
  const [d2, setD2] = useState<string>("cyber");

  const data1 = domainData[d1 as keyof typeof domainData];
  const data2 = domainData[d2 as keyof typeof domainData];

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <div className="mb-12">
        <h1 className="text-4xl font-bold font-headline mb-4">Comparison Tool</h1>
        <p className="text-muted-foreground text-lg">Weigh the pros and cons of different tech domains side-by-side.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 mb-12">
        <div className="space-y-4">
          <label className="text-sm font-medium text-muted-foreground">Select Career Path A</label>
          <Select value={d1} onValueChange={setD1}>
            <SelectTrigger className="glass h-14 text-lg border-white/5">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {Object.entries(domainData).map(([key, val]) => (
                <SelectItem key={key} value={key}>{val.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-4">
          <label className="text-sm font-medium text-muted-foreground">Select Career Path B</label>
          <Select value={d2} onValueChange={setD2}>
            <SelectTrigger className="glass h-14 text-lg border-white/5">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {Object.entries(domainData).map(([key, val]) => (
                <SelectItem key={key} value={key}>{val.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="glass rounded-3xl overflow-hidden border border-white/5">
        <div className="grid grid-cols-3 bg-white/[0.02] border-b border-white/5">
          <div className="p-6 border-r border-white/5 text-sm font-bold uppercase tracking-widest text-muted-foreground">Metric</div>
          <div className="p-6 border-r border-white/5 text-xl font-bold text-primary font-headline text-center">{data1.name}</div>
          <div className="p-6 text-xl font-bold text-accent font-headline text-center">{data2.name}</div>
        </div>

        <CompareRow 
          label="Coding Complexity" 
          val1={data1.coding} 
          val2={data2.coding} 
          isBetter={true} 
        />
        <CompareRow 
          label="Math Intensity" 
          val1={data1.math} 
          val2={data2.math} 
          isProgress
        />
        <CompareRow 
          label="Salary Potential" 
          val1={data1.salary} 
          val2={data2.salary} 
          isProgress
          suffix="%"
        />
        <CompareRow 
          label="Job Growth" 
          val1={data1.growth} 
          val2={data2.growth} 
          isProgress
          suffix="%"
        />
        <CompareRow 
          label="Remote Friendly" 
          val1={data1.remote} 
          val2={data2.remote} 
        />
      </div>

      <div className="mt-12 text-center text-muted-foreground text-sm">
        <p>Data based on 2024 industry averages and standardized professional assessments.</p>
      </div>
    </div>
  );
}

function CompareRow({ label, val1, val2, isProgress, suffix = "", isBetter }: { 
  label: string; 
  val1: string | number; 
  val2: string | number;
  isProgress?: boolean;
  suffix?: string;
  isBetter?: boolean;
}) {
  return (
    <div className="grid grid-cols-3 border-b border-white/5 hover:bg-white/[0.01] transition-colors">
      <div className="p-6 border-r border-white/5 flex items-center font-medium text-muted-foreground">{label}</div>
      <div className="p-6 border-r border-white/5 flex flex-col justify-center items-center">
        {isProgress ? (
          <div className="w-full space-y-2">
            <div className="flex justify-between text-xs font-bold mb-1">
              <span>Score</span>
              <span>{val1}{suffix}</span>
            </div>
            <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
              <div className="h-full bg-primary" style={{ width: `${val1}%` }} />
            </div>
          </div>
        ) : (
          <span className="font-bold">{val1}</span>
        )}
      </div>
      <div className="p-6 flex flex-col justify-center items-center">
        {isProgress ? (
          <div className="w-full space-y-2">
            <div className="flex justify-between text-xs font-bold mb-1">
              <span>Score</span>
              <span>{val2}{suffix}</span>
            </div>
            <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
              <div className="h-full bg-accent" style={{ width: `${val2}%` }} />
            </div>
          </div>
        ) : (
          <span className="font-bold">{val2}</span>
        )}
      </div>
    </div>
  );
}
