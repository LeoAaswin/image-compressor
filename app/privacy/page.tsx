import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy - OptiPix',
  description: 'How OptiPix handles your images and data. Every tool runs in your browser, so your images are never uploaded.',
  keywords: ['privacy policy', 'data protection', 'privacy', 'OptiPix', 'image processing privacy'],
  openGraph: {
    title: 'Privacy Policy - OptiPix',
    description: 'Privacy Policy for OptiPix image processing tools.',
    type: 'website',
    url: '/privacy',
  },
  alternates: {
    canonical: '/privacy',
  },
};

export default function PrivacyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
            <h1 className="text-3xl font-medium sm:text-4xl mb-10">Privacy Policy</h1>
            
            <div className="max-w-none space-y-10 leading-7">
              <section>
                <p className="text-sm text-muted-foreground">Last updated: 1 December 2026</p>
                <p className="mt-4 text-muted-foreground">
                  This policy explains what happens to your images and what data is collected when you use OptiPix.
                </p>
              </section>
              <section>
                <h2 className="text-lg font-medium mb-3">Your images</h2>
                <div className="space-y-2 text-muted-foreground">
                  <p>• <strong>Processed on your device:</strong> Every OptiPix tool, including the background remover, runs in your web browser. Your images are never uploaded to our servers or to anyone else.</p>
                  <p>• <strong>Kept in memory only:</strong> Images stay in your browser&apos;s memory while you work and are cleared when you close or reload the tab. We never see or store them.</p>
                  <p>• <strong>Background remover model:</strong> The first time you use the background remover, your browser downloads the cutout model (about 44 MB) from our file server at models.dhakalasmin.com.np. Only the model is downloaded. No image is sent.</p>
                </div>
              </section>
              <section>
                <h2 className="text-lg font-medium mb-3">What we collect</h2>
                <div className="space-y-2 text-muted-foreground">
                  <p>• <strong>Analytics:</strong> If you accept cookies, we use Google Analytics and Google Tag Manager to understand how the site is used. They collect things like the pages you visit, your browser and device type, your approximate location and how you arrived, and they use cookies to do this. Google processes this data under its own privacy policy. If you decline, these scripts never load, and you can change your choice any time with Cookie settings at the bottom of every page.</p>
                  <p>• <strong>Usage totals:</strong> When you add images to a tool, we record how many files were added and their combined size, so we can show the totals on the home page. We store only two running totals. File names, image contents and anything that identifies you are not recorded.</p>
                  <p>• <strong>Server logs:</strong> The site is hosted on Cloudflare, which processes standard request data such as your IP address to deliver the site and protect it from abuse.</p>
                  <p>• <strong>No accounts:</strong> You can use every tool without an account. We don&apos;t ask for your name, email or any other personal details.</p>
                </div>
              </section>
              <section>
                <h2 className="text-lg font-medium mb-3">Storage in your browser</h2>
                <div className="space-y-2 text-muted-foreground">
                  <p>• <strong>Preferences:</strong> We save small settings in your browser&apos;s local storage, such as your theme, your compression quality, your cookie choice and whether your device can run the background remover on its graphics card.</p>
                  <p>• <strong>Cached model:</strong> Your browser caches the background remover model so it doesn&apos;t download again. You can remove it by clearing this site&apos;s data in your browser settings.</p>
                </div>
              </section>
              <section>
                <h2 className="text-lg font-medium mb-3">Third parties</h2>
                <div className="space-y-2 text-muted-foreground">
                  <p>• <strong>Google:</strong> Analytics, only if you accept cookies.</p>
                  <p>• <strong>Cloudflare:</strong> Hosting, file delivery and security.</p>
                  <p>• <strong>Upstash:</strong> Stores the two usage totals.</p>
                  <p>• <strong>No selling:</strong> We don&apos;t sell or share your information for marketing.</p>
                </div>
              </section>
              <section>
                <h2 className="text-lg font-medium mb-3">Security</h2>
                <div className="space-y-2 text-muted-foreground">
                  <p>• All connections to OptiPix use HTTPS.</p>
                  <p>• Because your images are processed on your device, there is no copy of them on our side that could be exposed.</p>
                </div>
              </section>
              <section>
                <h2 className="text-lg font-medium mb-3">Children&apos;s privacy</h2>
                <p className="text-muted-foreground">
                  Our services are not directed to children under 13. We don&apos;t knowingly collect personal information from children under 13.
                </p>
              </section>
              <section>
                <h2 className="text-lg font-medium mb-3">Changes to this policy</h2>
                <p className="text-muted-foreground">
                  We may update this policy from time to time. Changes are posted on this page with a new date at the top.
                </p>
              </section>
              <section>
                <h2 className="text-lg font-medium mb-3">Contact</h2>
                <div className="space-y-2 text-muted-foreground">
                  <p>Questions about this policy? Email <a className="text-foreground underline underline-offset-4" href="mailto:info@dhakalasmin.com.np">info@dhakalasmin.com.np</a>. We reply to privacy requests within 30 days.</p>
                </div>
              </section>
            </div>
          </div>
  );
}
