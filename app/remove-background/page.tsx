import { ToolPage } from "@/components/tool-page";
import { BackgroundRemovalProcessor } from "@/components/background-removal-processor";
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Background Remover — Remove Image Background Free',
  description: 'Remove image backgrounds automatically and download a transparent PNG. Runs in your browser, so your images are never uploaded.',
  keywords: ['remove background', 'background remover', 'transparent background', 'remove image background', 'ai background removal', 'png transparent', 'free background remover'],
  alternates: { canonical: '/remove-background' },
  openGraph: {
    title: 'AI Background Remover — OptiPix',
    description: 'Remove image backgrounds automatically. Transparent PNG output, processed in your browser.',
    url: '/remove-background',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI Background Remover — OptiPix',
    description: 'Remove image backgrounds in your browser. Free, transparent PNG output.',
  },
};

export default function RemoveBackgroundPage() {
  return (
    <ToolPage
      title="Background remover"
      description="Cut the subject out of a photo for product shots, portraits and graphics, and download a transparent PNG. Runs in your browser, so your images are never uploaded."
    >
      <BackgroundRemovalProcessor />
    </ToolPage>
  );
}
