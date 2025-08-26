'use client';

import * as React from 'react';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import type { TestResult } from '@/types';
import {
  CheckCircle2,
  XCircle,
  Info,
  ListChecks,
  LoaderCircle,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';

interface ResultsPanelProps {
  results: TestResult[];
  isExecuting: boolean;
}

const statusIcons: Record<TestResult['status'], React.ReactNode> = {
  pass: <CheckCircle2 className="h-5 w-5 text-green-500" />,
  fail: <XCircle className="h-5 w-5 text-red-500" />,
  info: <Info className="h-5 w-5 text-blue-500" />,
};

const statusColors: Record<TestResult['status'], string> = {
  pass: 'text-green-700 dark:text-green-400',
  fail: 'text-red-700 dark:text-red-400',
  info: 'text-blue-700 dark:text-blue-400',
};


export function ResultsPanel({ results, isExecuting }: ResultsPanelProps) {
  const scrollAreaRef = React.useRef<HTMLDivElement>(null);
  
  React.useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTo({ top: scrollAreaRef.current.scrollHeight, behavior: 'smooth' });
    }
  }, [results]);

  const summary = React.useMemo(() => {
    if (results.length === 0) return { pass: 0, fail: 0, total: 0 };
    const passCount = results.filter(r => r.status === 'pass').length;
    const failCount = results.filter(r => r.status === 'fail').length;
    return { pass: passCount, fail: failCount, total: passCount + failCount };
  }, [results]);

  const finalStatus = !isExecuting && results.length > 0 ? (summary.fail > 0 ? 'fail' : 'pass') : 'running';

  return (
    <Card className="flex flex-col h-full overflow-hidden">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
            <ListChecks className="h-5 w-5" /> Test Results
        </CardTitle>
        <div className="flex justify-between items-center">
        <CardDescription>
          View the outcome of your test execution in real-time.
        </CardDescription>
         {results.length > 0 && !isExecuting && (
            <Badge variant={finalStatus === 'pass' ? 'default' : 'destructive'} className={cn(finalStatus === 'pass' && "bg-green-600")}>
              {finalStatus === 'pass' ? 'Test Passed' : 'Test Failed'}
            </Badge>
          )}
          {isExecuting && (
             <Badge variant="outline">
               <LoaderCircle className="mr-2 h-4 w-4 animate-spin"/>
               Running...
             </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent className="flex-1 overflow-hidden border-t">
        <ScrollArea className="h-full" ref={scrollAreaRef}>
          <div className="p-4 space-y-3">
            {results.length === 0 && !isExecuting && (
              <div className="text-center text-muted-foreground py-10">
                <p>No results yet.</p>
                <p className="text-sm">Run a test to see the results here.</p>
              </div>
            )}
            
            {results.map(result => (
              <div
                key={result.id}
                className="flex items-start gap-3 p-2 rounded-md bg-muted/50"
              >
                <div className="shrink-0 pt-0.5">{statusIcons[result.status]}</div>
                <div className="flex-1">
                  <p className={cn("font-medium text-sm", statusColors[result.status])}>
                    {result.action}
                  </p>
                  {result.details && (
                    <p className="text-xs text-muted-foreground">
                      {result.details}
                    </p>
                  )}
                </div>
              </div>
            ))}

            {isExecuting && results.length === 0 && (
                 <div className="text-center text-muted-foreground py-10 flex items-center justify-center gap-2">
                    <LoaderCircle className="h-4 w-4 animate-spin" />
                    <p>Test execution started...</p>
                 </div>
            )}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
