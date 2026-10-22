import { Faq } from "@/components/site/Faq";
import { ForClients } from "@/components/site/ForClients";
import { Hero } from "@/components/site/Hero";
import { HowItWorks } from "@/components/site/HowItWorks";
import { PilotSection } from "@/components/site/PilotSection";
import { Problem } from "@/components/site/Problem";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { Tools } from "@/components/site/Tools";
import { Trust } from "@/components/site/Trust";
import { siteConfig } from "@/lib/site-config";

export default function Home() {
  const { ctaLabel } = siteConfig;
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "var(--surface-page)",
        color: "var(--text-primary)",
        transition: "background-color 160ms cubic-bezier(.2,0,0,1),color 160ms cubic-bezier(.2,0,0,1)",
      }}
    >
      <a href="#main" className="h-visually-hidden">
        Skip to content
      </a>
      <SiteHeader ctaLabel={ctaLabel} />
      <main id="main">
        <Hero ctaLabel={ctaLabel} />
        <Problem />
        <HowItWorks />
        <ForClients />
        <Trust />
        <Tools />
        <Faq />
        <PilotSection ctaLabel={ctaLabel} />
      </main>
      <SiteFooter />
    </div>
  );
}
