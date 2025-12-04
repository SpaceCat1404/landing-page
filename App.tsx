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
import { ThemeToggle } from './src/components/ThemeToggle';

function App() {
  const [isDiscoveryOpen, setDiscoveryOpen] = useState(false);
  const [isPilotOpen, setPilotOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 font-sans text-slate-900 dark:text-white selection:bg-blue-100 dark:selection:bg-blue-900">
      
      {/* Header */}
      <header className="sticky top-0 z-40 w-full bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-slate-100 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-32 flex items-center justify-between">
          <div className="flex items-center">
            <img src="/logo-square.png" alt="ArmAGI" className="h-24 w-24 mr-3" />
            <span className="font-bold text-lg tracking-tight text-slate-900 dark:text-white">ArmAGI</span>
          </div>
          <nav className="hidden md:flex space-x-8 items-center">
            <a href="#features" className="text-sm font-medium text-slate-600 dark:text-gray-300 hover:text-primary">Features</a>
            <a href="#pilot" className="text-sm font-medium text-slate-600 dark:text-gray-300 hover:text-primary">Pricing</a>
            <ThemeToggle />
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