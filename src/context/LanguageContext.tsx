import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Language } from '../types/clinic';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (svText: string, enText: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('sv');

  const t = (svText: string, enText: string): string => {
    return language === 'sv' ? svText : enText;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
