import styles from "./LandingPage.module.css";
import HeroSection from "@/components/HeroSection/HeroSection";
import SolutionExplorer from "@/components/SolutionExplorer/SolutionExplorer";
import FirstCTA from "@/components/FirstCTA/FirstCTA";
import SocialProof from "@/components/SocialProof/SocialProof";
import WhyChooseUs from "@/components/WhyChooseUs/WhyChooseUs";
import AIContentStudio from "@/components/AIContentStudio/AIContentStudio";
import RevealSection from "@/components/RevealSection/RevealSection";
import Footer from "@/components/Footer/Footer";
import { requestDemoWhatsAppHref, whatsappContactHref } from "@/lib/whatsapp";

const previewLogos = [
  { name: "شعار توضيحي ١", src: "/clients/preview-1.svg" },
  { name: "شعار توضيحي ٢", src: "/clients/preview-2.svg" },
  { name: "شعار توضيحي ٣", src: "/clients/preview-3.svg" },
  { name: "شعار توضيحي ٤", src: "/clients/preview-4.svg" },
  { name: "شعار توضيحي ٥", src: "/clients/preview-5.svg" },
  { name: "شعار توضيحي ٦", src: "/clients/preview-6.svg" },
] as const;

const footerLinks = [
  { label: "الحلول الرقمية", href: "#solutions" },
  { label: "لماذا تختار حوكمة", href: "#why-choose-us" },
  { label: "محرّر المحتوى", href: "#ai-content-studio" },
] as const;

const footerContacts = [
  { label: "اتصل بنا" },
  { label: "البريد الإلكتروني" },
  { label: "واتساب", href: whatsappContactHref },
] as const;

export default function LandingPage() {
  return (
    <>
      <main className={styles.page} id="top">
        <HeroSection />
        <RevealSection><SolutionExplorer showCta={false} /></RevealSection>
        <RevealSection><FirstCTA demoHref={requestDemoWhatsAppHref} /></RevealSection>
        <RevealSection><SocialProof logos={previewLogos} illustrative /></RevealSection>
        <RevealSection><WhyChooseUs /></RevealSection>
        <RevealSection><FirstCTA demoHref={requestDemoWhatsAppHref} /></RevealSection>
        <RevealSection><AIContentStudio /></RevealSection>
      </main>
      <RevealSection><Footer links={footerLinks} contacts={footerContacts}/></RevealSection>
    </>
  );
}
