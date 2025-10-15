import { ReactNode } from "react";

interface SectionProps {
  children: ReactNode;
  className?: string;
  id?: string;
}

export function SectionLight({ children, className = "", id }: SectionProps) {
  return (
    <section 
      id={id}
      className={`py-32 bg-background ${className}`}
    >
      <div className="max-w-7xl mx-auto px-8">
        {children}
      </div>
    </section>
  );
}

export function SectionDark({ children, className = "", id }: SectionProps) {
  return (
    <section 
      id={id}
      className={`py-32 bg-foreground text-background ${className}`}
    >
      <div className="max-w-7xl mx-auto px-8">
        {children}
      </div>
    </section>
  );
}

export function SectionMuted({ children, className = "", id }: SectionProps) {
  return (
    <section 
      id={id}
      className={`py-32 bg-muted/30 ${className}`}
    >
      <div className="max-w-7xl mx-auto px-8">
        {children}
      </div>
    </section>
  );
}