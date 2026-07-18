'use client';

import { useState, useCallback, createContext, useContext } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingButtons from '@/components/FloatingButtons';
import QuoteModal from '@/components/QuoteModal';

const QuoteContext = createContext<() => void>(() => {});
export const useQuote = () => useContext(QuoteContext);

export default function Shell({ children }: { children: React.ReactNode }) {
  const [quoteOpen, setQuoteOpen] = useState(false);
  const openQuote = useCallback(() => setQuoteOpen(true), []);
  const closeQuote = useCallback(() => setQuoteOpen(false), []);

  return (
    <QuoteContext.Provider value={openQuote}>
      <Navbar onQuoteClick={openQuote} />
      <main className="min-h-screen">{children}</main>
      <Footer />
      <FloatingButtons />
      <QuoteModal open={quoteOpen} onClose={closeQuote} />
    </QuoteContext.Provider>
  );
}
