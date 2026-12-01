import Image from "next/image";
import Link from "next/link";
import { CookieSettingsButton } from "@/components/analytics-consent";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const essentialTools = [
    { name: "Image Compressor", href: "/compress" },
    { name: "Format Converter", href: "/convert" },
    { name: "Image Resizer", href: "/resize" },
    { name: "Background Remover", href: "/remove-background" },
  ];

  const advancedTools = [
    { name: "Color Palette", href: "/color-palette" },
    { name: "Metadata Stripper", href: "/metadata" },
    { name: "Image Editor", href: "/edit" },
    { name: "Favicon Generator", href: "/favicon-generator" },
    { name: "Watermark", href: "/watermark" },
  ];

  const resources = [
    { name: "Privacy Policy", href: "/privacy" },
    { name: "Terms of Service", href: "/terms" },
    { name: "Sitemap", href: "/sitemap.xml" },
  ];

  return (
    <footer className="border-t mt-16 pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-8 mb-12">
          {/* Brand Section  (Spans 4 cols on large) */}
          <div className="md:col-span-12 lg:col-span-3 space-y-6">
            <Link href="/" className="flex items-center space-x-2 group">
              <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center p-1.5 border">
                <Image
                  src="/camera.png"
                  alt="OptiPix"
                  width={32}
                  height={32}
                  className="object-contain h-full w-full"
                />
              </div>
              <span className="text-lg font-medium">
                Opti<span className="text-primary">Pix</span>
              </span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Free image tools for the web. Compression, conversion, editing and more, processed in your browser.
            </p>
          </div>

          {/* Tools Section 1 (Spans 3 cols) */}
          <div className="md:col-span-4 lg:col-span-3 lg:ml-8 space-y-4">
            <h3 className="text-sm font-medium text-foreground">Essential</h3>
            <ul className="space-y-3">
              {essentialTools.map((tool) => (
                <li key={tool.href}>
                  <Link 
                    href={tool.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {tool.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Tools Section 2 (Spans 3 cols) */}
          <div className="md:col-span-4 lg:col-span-3 space-y-4">
            <h3 className="text-sm font-medium text-foreground">Advanced</h3>
            <ul className="space-y-3">
              {advancedTools.map((tool) => (
                <li key={tool.href}>
                  <Link 
                    href={tool.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {tool.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources Section (Spans 3 cols) */}
          <div className="md:col-span-4 lg:col-span-3 space-y-4">
            <h3 className="text-sm font-medium text-foreground">Legal & Links</h3>
            <ul className="space-y-3">
              {resources.map((item) => (
                <li key={item.href}>
                  <Link 
                    href={item.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t py-6 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <p>© {currentYear} OptiPix</p>
            <CookieSettingsButton className="transition-colors hover:text-foreground" />
          </div>
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <p>Made for space and privacy</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
