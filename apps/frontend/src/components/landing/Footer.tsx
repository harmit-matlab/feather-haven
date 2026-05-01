import { Feather } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-border py-8 flex items-center justify-center bg-background">
      <div className="container flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <div className="h-6 w-6 rounded bg-primary flex items-center justify-center">
            <Feather className="size-3 text-white" />
          </div>
          <span className="text-sm font-semibold text-foreground">
            Bird Sanctuary
          </span>
        </div>
        <p className="text-xs text-muted-foreground">
          &copy; {new Date().getFullYear()} Bird Sanctuary. All rights reserved.
        </p>
      </div>
    </footer>
  );
}