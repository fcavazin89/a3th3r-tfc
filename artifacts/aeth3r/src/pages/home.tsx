import { motion } from "framer-motion";
import { Hero } from "@/components/sections/Hero";
import { Manifesto } from "@/components/sections/Manifesto";
import { Capabilities } from "@/components/sections/Capabilities";
import { Architecture } from "@/components/sections/Architecture";
import { Intelligence } from "@/components/sections/Intelligence";
import { OutputGallery } from "@/components/sections/OutputGallery";
import { Ecosystem } from "@/components/sections/Ecosystem";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden font-sans selection:bg-primary/30">
      <div className="fixed inset-0 z-[-1] pointer-events-none opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary/20 via-background to-background" />
      
      <Hero />
      <Manifesto />
      <Capabilities />
      <Architecture />
      <Intelligence />
      <OutputGallery />
      <Ecosystem />
      <Footer />
    </div>
  );
}
