import { createContext, useContext, useState, useEffect } from 'react';
import { getCurrentLanguage, setCurrentLanguage, isRTL, languages } from '~/utils/i18n';

export const LanguageContext = createContext({});

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState('en');
  const [isRTLMode, setIsRTLMode] = useState(false);

  useEffect(() => {
    const currentLang = getCurrentLanguage();
    setLanguage(currentLang);
    setIsRTLMode(isRTL(currentLang));
    
    // Update document attributes
    document.documentElement.lang = currentLang;
    document.documentElement.dir = isRTL(currentLang) ? 'rtl' : 'ltr';
    
    // Update font family based on language
    const root = document.documentElement;
    if (currentLang === 'ar') {
      root.style.setProperty('--fontStack', 'var(--arabicFontStack)');
    } else if (currentLang === 'fa') {
      root.style.setProperty('--fontStack', 'var(--persianFontStack)');
    } else {
      root.style.setProperty('--fontStack', 'Gotham, var(--systemFontStack)');
    }
  }, []);

  const changeLanguage = (newLanguage) => {
    setLanguage(newLanguage);
    setCurrentLanguage(newLanguage);
    setIsRTLMode(isRTL(newLanguage));
    
    // Update document attributes
    document.documentElement.lang = newLanguage;
    document.documentElement.dir = isRTL(newLanguage) ? 'rtl' : 'ltr';
    
    // Update font family based on language
    const root = document.documentElement;
    if (newLanguage === 'ar') {
      root.style.setProperty('--fontStack', 'var(--arabicFontStack)');
    } else if (newLanguage === 'fa') {
      root.style.setProperty('--fontStack', 'var(--persianFontStack)');
    } else {
      root.style.setProperty('--fontStack', 'Gotham, var(--systemFontStack)');
    }
  };

  return (
    <LanguageContext.Provider
      value={{
        language,
        changeLanguage,
        isRTL: isRTLMode,
        languages
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
