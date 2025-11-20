import React, { useState } from 'react';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { HowItWorks } from './components/HowItWorks';
import { PilotOffer } from './components/PilotOffer';
import { TrustSection } from './components/TrustSection';
import { Footer } from './components/Footer';
import { DiscoveryFlow } from './components/DiscoveryFlow';
import { BookPilotModal } from './components/BookPilotModal';
import { DepthProof } from './components/DepthProof';
import { AsymmetricAdvantage } from './components/AsymmetricAdvantage';

function App() {
  const [isDiscoveryOpen, setDiscoveryOpen] = useState(false);
  const [isPilotOpen, setPilotOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 selection:bg-blue-100">
      
      {/* Header */}
      <header className="sticky top-0 z-40 w-full bg-white/80 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center">
            <div className="h-8 w-8 bg-primary rounded-lg mr-3"></div>
            <span className="font-bold text-lg tracking-tight">GenExec</span>
          </div>
          <nav className="hidden md:flex space-x-8">
            <a href="#features" className="text-sm font-medium text-slate-600 hover:text-primary">Features</a>
            <a href="#pilot" className="text-sm font-medium text-slate-600 hover:text-primary">Pricing</a>
            <button 
              onClick={() => setPilotOpen(true)}
              className="text-sm font-medium text-primary hover:text-blue-700"
            >
              Book Pilot
            </button>
          </nav>
        </div>
      </header>

      <main>
        <Hero 
          onDiscover={() => setDiscoveryOpen(true)} 
          onBookPilot={() => setPilotOpen(true)} 
        />
        
        <DepthProof />
        
        <Features />

        <AsymmetricAdvantage />

        <HowItWorks />
        
        <div id="pilot">
          <PilotOffer onBookPilot={() => setPilotOpen(true)} />
        </div>

        {/* Customer Proof / Pilot Info Block */}
        <section className="py-16 bg-slate-50 border-t border-slate-100">
          <div className="max-w-4xl mx-auto px-4 text-center">
             <h2 className="text-2xl font-bold text-slate-900 mb-8">Trusted by product teams and early pilots</h2>
             <blockquote className="text-xl italic text-slate-600 mb-6">
               "Working with GenExec turned a fuzzy idea into a testable demo in under a week. We validated the business case quickly and knew exactly what to build next."
             </blockquote>
             <div className="font-medium text-slate-900">— Product Lead, Marketplace Pilot</div>
          </div>
        </section>

        <TrustSection />
      </main>

      <Footer />

      {/* Interactive Modals */}
      <DiscoveryFlow 
        isOpen={isDiscoveryOpen} 
        onClose={() => setDiscoveryOpen(false)}
        onBookPilot={() => {
            setDiscoveryOpen(false);
            setTimeout(() => setPilotOpen(true), 300); // Small delay for smoother transition
        }}
      />

      <BookPilotModal 
        isOpen={isPilotOpen} 
        onClose={() => setPilotOpen(false)} 
      />
    </div>
  );
}

export default App;