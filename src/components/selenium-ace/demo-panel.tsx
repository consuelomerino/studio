'use client';

import * as React from 'react';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { Monitor } from 'lucide-react';

export const DemoPanel = React.forwardRef<HTMLIFrameElement, {}>((props, ref) => {
  return (
    <Card className="flex flex-col h-full overflow-hidden">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
            <Monitor className="h-5 w-5" /> Demo Website
        </CardTitle>
        <CardDescription>
          Run your tests against this sandboxed page.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-1 p-0 border-t">
        <iframe
          ref={ref}
          src="/demo"
          className="w-full h-full border-0"
          title="Demo Website"
        />
      </CardContent>
    </Card>
  );
});

DemoPanel.displayName = 'DemoPanel';
