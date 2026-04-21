import { Navbar } from "@/components/Navbar";
import { ScrollCanvas } from "@/components/ScrollCanvas";
import { ScrollytellingOverlays } from "@/components/ScrollytellingOverlays";

export default function Home() {
  return (
    <main className="relative bg-[#050505]">
      <Navbar />
      
      {/* The main experience container */}
      <div className="relative">
        <ScrollCanvas 
          frameCount={145} 
          path="/assets/sequence/view" 
        />
        <ScrollytellingOverlays />
      </div>

      {/* Footer / Specs Section */}
      <footer className="py-20 bg-[#0A0A0C] border-t border-white/5 relative z-20">
        <div className="container mx-auto px-6 text-center">
          <p className="text-white/20 text-xs tracking-widest uppercase mb-4">
            Sony Electronics Inc.
          </p>
          <div className="flex justify-center space-x-6 text-[10px] text-white/40 uppercase tracking-widest">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Accessibility</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
