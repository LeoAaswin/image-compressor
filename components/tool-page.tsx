import Link from 'next/link';
import { ChevronLeft } from 'lucide-react';

export function ToolPage({
  title,
  description,
  bareOnMobile = false,
  children,
}: {
  title: string;
  description: string;
  bareOnMobile?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <header className="mb-8">
        <Link
          href="/#tools"
          className="inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ChevronLeft size={16} strokeWidth={1.5} />
          All tools
        </Link>
        <h1 className="mt-4 text-3xl font-medium sm:text-4xl">{title}</h1>
        <p className="mt-2 max-w-2xl text-base leading-7 text-muted-foreground">{description}</p>
      </header>
      <div className={bareOnMobile ? 'sm:rounded-xl sm:border sm:bg-card sm:p-6' : 'rounded-xl border bg-card p-4 sm:p-6'}>
        {children}
      </div>
    </div>
  );
}
