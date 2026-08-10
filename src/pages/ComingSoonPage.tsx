import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ThreeLogoCanvas } from '../components/ThreeLogoCanvas';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { DiscountModal } from '../components/DiscountModal';
import { BackgroundGrid } from '../components/BackgroundGrid';
import { PullToRefresh } from '../components/PullToRefresh';
import { ErrorBoundary } from '../components/ErrorBoundary';
import { sounds } from '../utils/audio';
import { ArrowLeft } from 'lucide-react';

export const ComingSoonPage: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isAudioEnabled, setIsAudioEnabled] = useState(true);
  const [refreshKey, setRefreshKey] = useState(0);

  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const toggleAudio = () => {
    const nextState = !isAudioEnabled;
    setIsAudioEnabled(nextState);
    sounds.enabled = nextState;
    if (nextState) {
      sounds.playClickSound();
    }
  };

  const handleRefresh = async () => {
    sounds.playReleaseSound();
    setRefreshKey((prev) => prev + 1);
    await new Promise((resolve) => setTimeout(resolve, 1000));
  };

  return (
    <main className="relative w-full h-dvh min-h-dvh overflow-hidden bg-white text-neutral-900 flex flex-col justify-between select-none font-sans antialiased">
      {/* Pull down to refresh gesture indicator */}
      <PullToRefresh onRefresh={handleRefresh} />

      {/* Return to Store Floating Link */}
      <div className="absolute top-6 left-6 z-40">
        <Link
          to="/"
          className="flex items-center gap-1.5 px-4 py-2 bg-neutral-950 text-white rounded-full font-mono text-xs font-bold tracking-wider uppercase shadow-lg hover:bg-neutral-800 transition-all cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>ENTER STORE</span>
        </Link>
      </div>

      {/* Technical Studio Background Lines & Reticle */}
      <BackgroundGrid />

      {/* Top Header with Centered Brand Title */}
      <Header />

      {/* Center Viewport: Interactive 3D Freely Rotating Logo */}
      <section className="relative z-10 w-full h-full flex items-center justify-center">
        <ErrorBoundary>
          <ThreeLogoCanvas key={`canvas-${refreshKey}`} onLogoClick={handleOpenModal} isModalOpen={isModalOpen} />
        </ErrorBoundary>
      </section>

      {/* Discount Signup Form Modal */}
      <DiscountModal key={`modal-${refreshKey}`} isOpen={isModalOpen} onClose={handleCloseModal} />

      {/* Bottom Footer with Sound Toggle Button at Bottom Right */}
      <Footer onOpenModal={handleOpenModal} isAudioEnabled={isAudioEnabled} onToggleAudio={toggleAudio} />
    </main>
  );
};
