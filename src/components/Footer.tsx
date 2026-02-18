import { BookOpen } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t bg-card">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col items-center gap-4 md:flex-row md:justify-between">
          <div className="flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-primary" />
            <span className="font-display text-lg font-bold text-foreground">BookNest</span>
          </div>
          <p className="text-sm text-muted-foreground">
            © 2026 BookNest. Where Stories Nestle.
          </p>
        </div>
      </div>
    </footer>
  );
}
