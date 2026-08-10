import React from 'react';
import { AnnouncementBar } from './AnnouncementBar';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { CartDrawer } from '../cart/CartDrawer';
import { SearchOverlay } from '../search/SearchOverlay';

interface StoreLayoutProps {
  children: React.ReactNode;
}

export const StoreLayout: React.FC<StoreLayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen bg-white text-neutral-900 flex flex-col font-sans antialiased selection:bg-neutral-900 selection:text-white">
      {/* Top Announcement Bar */}
      <AnnouncementBar />

      {/* Sticky Navigation */}
      <Navbar />

      {/* Main Page Viewport */}
      <main className="flex-1 w-full">
        {children}
      </main>

      {/* Slide-out Cart Drawer */}
      <CartDrawer />

      {/* Fullscreen Search Modal Overlay */}
      <SearchOverlay />

      {/* Global Footer */}
      <Footer />
    </div>
  );
};
