import React, { createContext, useCallback, useContext, useState, ReactNode } from 'react';
import { Game } from '../types/game';
import { EnquiryModal } from '../components/enquiry/EnquiryModal';

interface EnquiryContextType {
  openEnquiry: (game: Game, platform?: string) => void;
}

const EnquiryContext = createContext<EnquiryContextType | undefined>(undefined);

export const EnquiryProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [enquiry, setEnquiry] = useState<{ game: Game; platform: string } | null>(null);

  const openEnquiry = useCallback((game: Game, platform?: string) => {
    setEnquiry({ game, platform: platform || game.platform || game.platforms[0] });
  }, []);

  const closeEnquiry = useCallback(() => setEnquiry(null), []);

  return (
    <EnquiryContext.Provider value={{ openEnquiry }}>
      {children}
      {/* Mounted only while open, so each enquiry starts with a fresh form for the right game */}
      {enquiry && (
        <EnquiryModal game={enquiry.game} defaultPlatform={enquiry.platform} onClose={closeEnquiry} />
      )}
    </EnquiryContext.Provider>
  );
};

export const useEnquiry = (): EnquiryContextType => {
  const context = useContext(EnquiryContext);
  if (!context) {
    throw new Error('useEnquiry must be used within an EnquiryProvider');
  }
  return context;
};
