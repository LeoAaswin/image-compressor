import Link from "next/link";
import { Button } from "@/components/ui/button";
import { CropMarks } from "@/components/crop-marks";
import { CompareSlider } from "@/components/compare-slider";
import { SimpleCounterDisplay } from "@/components/simple-counter-display";
import {
  ArrowRight, ArrowLeftRight, Eraser, Expand, EyeOff, FileText, Film, Grid2x2,
  LayoutGrid, Palette, PenLine, PenTool, QrCode, Scaling, ShieldOff, Shrink, Stamp,
  type LucideIcon,
} from "lucide-react";
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Free Image Tools — Compress, Convert, Edit & More',
  description: 'OptiPix offers free browser-based image tools: compress, convert, resize, edit, remove background, add watermarks, and more. No uploads, 100% private.',
  keywords: ['image tools', 'free image editor', 'image compressor', 'image converter', 'remove background', 'resize image', 'online image tool', 'privacy first'],
  alternates: { canonical: '/' },
  openGraph: {
    title: 'OptiPix — Free Image Tools Suite',
    description: 'Compress, convert, resize, edit, and more — all free, all in your browser. No uploads, no sign-up.',
    url: '/',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'OptiPix — Free Image Tools Suite',
    description: 'Compress, convert, resize, edit images — all in your browser, 100% private.',
  },
};

type Tool = { name: string; href: string; description: string; features: string[]; icon: LucideIcon };

const featuredTools: Tool[] = [
  { name: 'Image Compressor', href: '/compress', description: 'Reduce file size while keeping the image sharp', features: ['Batch processing', 'JPEG, PNG, WebP'], icon: Shrink },
  { name: 'Format Converter', href: '/convert', description: 'Convert between image formats', features: ['JPEG, PNG, WebP, GIF, BMP', 'Batch conversion'], icon: ArrowLeftRight },
  { name: 'Image Resizer', href: '/resize', description: 'Resize to an exact size or a percentage', features: ['Exact size', 'Percentage', 'Max dimension'], icon: Scaling },
  { name: 'Background Remover', href: '/remove-background', description: 'Cut the subject out of its background', features: ['Transparent PNG', 'Runs on your device'], icon: Eraser },
];

const otherTools: Tool[] = [
  { name: 'Image Editor', href: '/edit', description: 'Crop, rotate, filter and adjust', features: ['Crop & rotate', 'Filters', 'Adjustments'], icon: PenLine },
  { name: 'Favicon Generator', href: '/favicon-generator', description: 'Favicons for every platform', features: ['All sizes', 'HTML code', 'ZIP download'], icon: Grid2x2 },
  { name: 'Color Palette', href: '/color-palette', description: 'Extract the colors of an image', features: ['Hex & RGB', 'CSS variables', 'JSON export'], icon: Palette },
  { name: 'Metadata Stripper', href: '/metadata', description: 'Remove EXIF and GPS data', features: ['View metadata', 'Strip EXIF'], icon: ShieldOff },
  { name: 'Watermark', href: '/watermark', description: 'Add a text or image watermark', features: ['9-point positioning', 'Opacity control'], icon: Stamp },
  { name: 'PDF ↔ Image', href: '/pdf', description: 'PDF pages to images and back', features: ['PDF → PNG/JPG', 'Images → PDF'], icon: FileText },
  { name: 'GIF Maker', href: '/gif', description: 'Animate a set of images', features: ['Extract frames', 'Speed & loop'], icon: Film },
  { name: 'Collage Maker', href: '/collage', description: 'Combine images into a grid', features: ['8 layouts', 'Custom gap & size'], icon: LayoutGrid },
  { name: 'Image Upscaler', href: '/upscale', description: 'Enlarge images 2× to 4×', features: ['Optional sharpening', 'Batch + ZIP'], icon: Expand },
  { name: 'Image Annotator', href: '/annotate', description: 'Draw arrows, text and shapes', features: ['Pen, arrow, shapes', 'Undo'], icon: PenTool },
  { name: 'Blur & Redact', href: '/redact', description: 'Hide sensitive regions', features: ['Blur, pixelate, black'], icon: EyeOff },
  { name: 'QR Code Reader', href: '/qr-reader', description: 'Decode a QR code from an image', features: ['Copy text', 'Open URLs'], icon: QrCode },
];

const toolCount = featuredTools.length + otherTools.length;

function CompressionPreview() {
  return (
    <figure>
      <div className="relative">
        <CropMarks />
        <CompareSlider
          before={<img src="/hero/fjord-original.webp" alt="Original photo of a fjord, 4000 × 2667 JPEG" className="h-full w-full object-cover" fetchPriority="high" />}
          after={<img src="/hero/fjord-compressed.webp" alt="The same photo after compression, 1920 × 1280 JPEG" className="h-full w-full object-cover" />}
          beforeLabel="Original · 1.51 MB"
          afterLabel="Compressed · 456 KB"
        />
      </div>
      <figcaption className="mt-4 flex flex-wrap items-baseline gap-x-6 gap-y-2 font-mono text-sm tabular-nums">
        <span className="text-muted-foreground">fjord.jpg · 4000 × 2667 → 1920 × 1280</span>
        <span>1.51 MB → 456 KB</span>
        <span className="text-primary">−70%</span>
        <span className="w-full font-sans text-xs text-muted-foreground">
          Compressed with OptiPix at default settings. Photo by Alexey Topolyanskiy on Unsplash
        </span>
      </figcaption>
    </figure>
  );
}

function ToolCard({ tool, featured = false }: { tool: Tool; featured?: boolean }) {
  const Icon = tool.icon;
  return (
    <Link
      href={tool.href}
      className="group relative rounded-xl border bg-card p-5 transition-colors duration-150 hover:border-foreground/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
    >
      <CropMarks className="opacity-0 transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100" />
      <div className="flex items-start gap-3">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-secondary text-muted-foreground transition-colors duration-150 group-hover:text-foreground">
          <Icon size={18} strokeWidth={1.5} />
        </span>
        <div className="min-w-0">
          <h3 className={featured ? 'text-base font-medium' : 'text-sm font-medium'}>{tool.name}</h3>
          <p className="mt-1 text-sm leading-5 text-muted-foreground">{tool.description}</p>
          <p className="mt-3 font-mono text-xs leading-4 text-muted-foreground">{tool.features.join(' · ')}</p>
        </div>
      </div>
    </Link>
  );
}

function SectionHeading({ title, sub }: { title: string; sub: string }) {
  return (
    <div className="mb-6">
      <h2 className="text-2xl font-medium">{title}</h2>
      <p className="mt-1 text-sm text-muted-foreground">{sub}</p>
    </div>
  );
}

export default function Home() {
  const facts = [
    { value: `All ${toolCount}`, label: 'Tools that process files on your device' },
    { value: '5', label: 'Converter formats: JPEG, PNG, WebP, GIF, BMP' },
    { value: '$0', label: 'Every tool is free' },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      {/* Hero */}
      <section className="grid items-center gap-12 py-12 sm:py-16 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:py-24">
        <div>
          <h1 className="text-4xl font-medium leading-[1.06] tracking-[-0.02em] sm:text-5xl lg:text-[56px] lg:tracking-[-0.03em]">
            Compress, convert and clean up images in your browser
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-7 text-muted-foreground">
            {toolCount} free tools for preparing images for the web. Your files stay on your device.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button size="lg" asChild>
              <Link href="/compress">
                Compress an image
                <ArrowRight className="ml-2" size={16} strokeWidth={1.5} />
              </Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link href="#tools">See all {toolCount} tools</Link>
            </Button>
          </div>
        </div>
        <CompressionPreview />
      </section>

      {/* Most used */}
      <section className="py-12">
        <SectionHeading title="Most used" sub="Where most people start" />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {featuredTools.map((tool) => <ToolCard key={tool.href} tool={tool} featured />)}
        </div>
      </section>

      {/* All tools */}
      <section id="tools" className="scroll-mt-20 py-12">
        <SectionHeading title="All tools" sub="Resize, edit, annotate, redact and more" />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {otherTools.map((tool) => <ToolCard key={tool.href} tool={tool} />)}
        </div>
      </section>

      {/* Where files go */}
      <section className="py-12">
        <SectionHeading title="Where your files go" sub="Processing happens in your browser tab" />
        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {facts.map((fact) => (
            <div key={fact.label} className="bg-card p-6">
              <div className="text-3xl font-medium tabular-nums">{fact.value}</div>
              <div className="mt-2 text-sm text-muted-foreground">{fact.label}</div>
            </div>
          ))}
          <div className="bg-card">
            <SimpleCounterDisplay />
          </div>
        </div>
        <p className="mt-4 text-sm text-muted-foreground">
          The background remover downloads a 44 MB model from Hugging Face the first time you use it. Your images still never leave your browser.
        </p>
      </section>
    </div>
  );
}
