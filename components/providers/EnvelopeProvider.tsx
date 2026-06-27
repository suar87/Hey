"use client";

import { createContext, useContext, useState, ReactNode } from "react";

interface EnvelopeContextType {
  isEnvelopeOpen: boolean;
  openEnvelope: () => void;
  closeEnvelope: () => void;
  toggleEnvelope: () => void;
}

const EnvelopeContext = createContext<EnvelopeContextType | undefined>(undefined);

export function EnvelopeProvider({ children }: { children: ReactNode }) {
  const [isEnvelopeOpen, setIsEnvelopeOpen] = useState(false);

  const openEnvelope = () => setIsEnvelopeOpen(true);
  const closeEnvelope = () => setIsEnvelopeOpen(false);
  const toggleEnvelope = () => setIsEnvelopeOpen(prev => !prev);

  return (
    <EnvelopeContext.Provider 
      value={{ 
        isEnvelopeOpen, 
        openEnvelope, 
        closeEnvelope, 
        toggleEnvelope 
      }}
    >
      {children}
    </EnvelopeContext.Provider>
  );
}

export function useEnvelope() {
  const context = useContext(EnvelopeContext);
  if (context === undefined) {
    throw new Error("useEnvelope must be used within an EnvelopeProvider");
  }
  return context;
}
