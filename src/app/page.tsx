
'use client';

import * as React from 'react';
import { AppHeader } from '@/components/selenium-ace/header';
import { TestPanel } from '@/components/selenium-ace/test-panel';
import { DemoPanel } from '@/components/selenium-ace/demo-panel';
import { ResultsPanel } from '@/components/selenium-ace/results-panel';
import { DEFAULT_TESTS } from '@/lib/example-tests';
import { DEFAULT_CHALLENGES } from '@/lib/challenges';
import type { Test, TestResult } from '@/types';
import { runTest } from '@/lib/test-runner';
import { suggestNextLine } from '@/ai/flows/suggest-next-line';
import { useToast } from "@/hooks/use-toast";

export default function Home() {
  const [tests, setTests] = React.useState<Test[]>(DEFAULT_TESTS);
  const [challenges, setChallenges] = React.useState<Test[]>(DEFAULT_CHALLENGES);
  const [activeTestId, setActiveTestId] = React.useState<string | null>(DEFAULT_TESTS[0].id);
  const [currentCode, setCurrentCode] = React.useState<string>(DEFAULT_TESTS[0].code);
  const [results, setResults] = React.useState<TestResult[]>([]);
  const [isExecuting, setIsExecuting] = React.useState(false);
  const [isSuggesting, setIsSuggesting] = React.useState(false);
  const iframeRef = React.useRef<HTMLIFrameElement>(null);
  const { toast } = useToast();

  const handleLoadTest = (test: Test) => {
    setActiveTestId(test.id);
    setCurrentCode(test.code);
    setResults([]);
  };

  const handleDeleteTest = (testId: string) => {
    setTests(prev => prev.filter(t => t.id !== testId));
    if (activeTestId === testId) {
      setActiveTestId(null);
      setCurrentCode('');
    }
  };
  
  const handleRunTest = async () => {
    if (!iframeRef.current?.contentDocument) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Demo website is not loaded yet.",
      });
      return;
    }

    setIsExecuting(true);
    setResults([]);

    await runTest(currentCode, iframeRef.current.contentDocument, (newResult) => {
       setResults(prev => [...prev, newResult]);
    });
    
    setIsExecuting(false);
  };

  const handleSuggest = async () => {
    setIsSuggesting(true);
    try {
      const { suggestedCode } = await suggestNextLine({ currentCode });
      if (suggestedCode) {
        setCurrentCode(prev => prev.trim() + '\n' + suggestedCode);
      }
    } catch (error) {
      console.error("AI suggestion failed:", error);
      toast({
        variant: "destructive",
        title: "AI Suggestion Error",
        description: "Could not get a suggestion at this time.",
      });
    } finally {
      setIsSuggesting(false);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-background text-foreground font-body">
      <AppHeader />
      <main className="flex-1 grid grid-cols-1 lg:grid-cols-10 gap-4 p-4 overflow-hidden">
        <div className="lg:col-span-3 flex flex-col gap-4 overflow-hidden">
          <TestPanel
            tests={tests}
            challenges={challenges}
            activeTestId={activeTestId}
            onLoadTest={handleLoadTest}
            onDeleteTest={handleDeleteTest}
            currentCode={currentCode}
            onCodeChange={setCurrentCode}
            onRunTest={handleRunTest}
            onSuggest={handleSuggest}
            isExecuting={isExecuting}
            isSuggesting={isSuggesting}
          />
        </div>
        <div className="lg:col-span-4 flex flex-col gap-4 overflow-hidden">
          <DemoPanel ref={iframeRef} />
        </div>
        <div className="lg:col-span-3 flex flex-col gap-4 overflow-hidden">
          <ResultsPanel results={results} isExecuting={isExecuting} />
        </div>
      </main>
    </div>
  );
}
