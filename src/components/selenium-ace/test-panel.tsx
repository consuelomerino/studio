'use client';

import * as React from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Separator } from '@/components/ui/separator';
import type { Test } from '@/types';
import {
  Play,
  Sparkles,
  Trash2,
  Copy,
  LoaderCircle,
  FileCode,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

interface TestPanelProps {
  tests: Test[];
  activeTestId: string | null;
  onLoadTest: (test: Test) => void;
  onDeleteTest: (testId: string) => void;
  currentCode: string;
  onCodeChange: (code: string) => void;
  onRunTest: () => void;
  onSuggest: () => void;
  isExecuting: boolean;
  isSuggesting: boolean;
}

export function TestPanel({
  tests,
  activeTestId,
  onLoadTest,
  onDeleteTest,
  currentCode,
  onCodeChange,
  onRunTest,
  onSuggest,
  isExecuting,
  isSuggesting,
}: TestPanelProps) {
  const { toast } = useToast();
  
  const handleCopyCode = () => {
    navigator.clipboard.writeText(currentCode);
    toast({
      title: "Copied!",
      description: "Test code copied to clipboard.",
    });
  };

  return (
    <div className="grid grid-rows-2 gap-4 h-full overflow-hidden">
      <Card className="flex flex-col">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileCode className="h-5 w-5" /> Example Tests
          </CardTitle>
          <CardDescription>
            Select an example to load it into the editor.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex-1 overflow-hidden">
          <ScrollArea className="h-full">
            <div className="space-y-2 pr-4">
              {tests.map(test => (
                <div
                  key={test.id}
                  onClick={() => onLoadTest(test)}
                  className={cn(
                    'p-3 rounded-lg border cursor-pointer transition-all',
                    activeTestId === test.id
                      ? 'bg-primary/10 border-primary'
                      : 'hover:bg-muted/50'
                  )}
                >
                  <div className="flex justify-between items-center">
                    <h3 className="font-semibold text-sm">{test.name}</h3>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-7 w-7 text-muted-foreground hover:text-destructive"
                      onClick={(e) => {
                        e.stopPropagation();
                        onDeleteTest(test.id);
                      }}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {test.description}
                  </p>
                </div>
              ))}
            </div>
          </ScrollArea>
        </CardContent>
      </Card>
      <Card className="flex flex-col">
        <CardHeader>
          <CardTitle>Code Editor</CardTitle>
          <CardDescription>
            Write your Selenium code here.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex-1 flex flex-col gap-4 overflow-hidden">
          <div className="relative flex-1">
             <Textarea
              value={currentCode}
              onChange={e => onCodeChange(e.target.value)}
              placeholder="Write your Selenium test code here..."
              className="h-full w-full resize-none font-code text-sm"
              disabled={isExecuting}
            />
          </div>
          <div className="flex flex-wrap gap-2 justify-between items-center">
            <div className="flex gap-2">
              <Button onClick={onSuggest} disabled={isExecuting || isSuggesting} size="sm" variant="outline">
                {isSuggesting ? (
                  <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Sparkles className="mr-2 h-4 w-4" />
                )}
                Suggest
              </Button>
               <Button onClick={handleCopyCode} disabled={!currentCode} size="sm" variant="outline">
                  <Copy className="mr-2 h-4 w-4" />
                  Copy
                </Button>
            </div>
            <Button onClick={onRunTest} disabled={isExecuting || !currentCode}>
              {isExecuting ? (
                <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Play className="mr-2 h-4 w-4" />
              )}
              Execute Test
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
