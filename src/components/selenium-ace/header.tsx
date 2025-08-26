import { FlaskConical } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function AppHeader() {
  return (
    <header className="flex items-center justify-between p-3 border-b bg-card shadow-sm shrink-0">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-primary/10 rounded-lg">
          <FlaskConical className="h-6 w-6 text-primary" />
        </div>
        <h1 className="text-xl font-bold font-headline text-foreground">
          Selenium Ace
        </h1>
      </div>
      {/* Future global controls can be added here */}
    </header>
  );
}
