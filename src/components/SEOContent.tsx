import type { JSX } from "react/jsx-runtime";

interface SEOContentProps {
  as?: 'main' | 'section' | 'article' | 'nav' | 'aside';
  className?: string;
  children: React.ReactNode;
}

export function SEOContent({ as: Tag = 'section', className = '', children }: SEOContentProps) {
  return (
    <Tag className={`sr-only ${className}`} aria-hidden="false">
      {children}
    </Tag>
  );
}

export function SEOHeading({ level = 2, children }: { level?: 1 | 2 | 3 | 4; children: React.ReactNode }) {
  const Tag = (`h${level}` as unknown) as keyof JSX.IntrinsicElements;
  return <Tag className="sr-only">{children}</Tag>;
}
