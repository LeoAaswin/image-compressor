import Link from "next/link";
import { ArrowLeftRight, Eraser, PenLine, Scaling, Shrink, Grid2x2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CropMarks } from "@/components/crop-marks";

const tools = [
  { name: "Compress", href: "/compress", icon: Shrink },
  { name: "Convert", href: "/convert", icon: ArrowLeftRight },
  { name: "Resize", href: "/resize", icon: Scaling },
  { name: "Edit", href: "/edit", icon: PenLine },
  { name: "Remove background", href: "/remove-background", icon: Eraser },
  { name: "Favicon", href: "/favicon-generator", icon: Grid2x2 },
];

export default function NotFound() {
  return (
    <main className="mx-auto flex max-w-2xl flex-col items-center px-4 py-24 text-center">
      <div className="relative w-full max-w-sm">
        <CropMarks />
        <div className="flex aspect-[4/3] items-center justify-center rounded-lg border border-dashed border-foreground/20 bg-card">
          <span className="font-mono text-6xl tabular-nums text-muted-foreground">404</span>
        </div>
      </div>

      <h1 className="mt-10 text-3xl font-medium">Nothing in this frame</h1>
      <p className="mt-2 text-muted-foreground">The page you’re looking for doesn’t exist or has moved</p>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Button asChild size="lg">
          <Link href="/">Go to home</Link>
        </Button>
        <Button asChild size="lg" variant="outline">
          <Link href="/#tools">See all tools</Link>
        </Button>
      </div>

      <div className="mt-12 grid w-full grid-cols-2 gap-2 sm:grid-cols-3">
        {tools.map(({ name, href, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className="flex items-center gap-2 rounded-lg border bg-card px-3 py-2 text-left text-sm text-muted-foreground transition-colors hover:border-foreground/20 hover:text-foreground"
          >
            <Icon size={16} strokeWidth={1.5} />
            {name}
          </Link>
        ))}
      </div>
    </main>
  );
}
