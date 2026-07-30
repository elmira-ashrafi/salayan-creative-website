import { useLanguage } from '~/components/language-provider';
import { Icon } from '~/components/icon';
import { Transition } from '~/components/transition';
import { useWindowSize } from '~/hooks';
import { media } from '~/utils/style';
import { useState } from 'react';
import styles from './language-switcher.module.css';

export const LanguageSwitcher = ({ isMobile = false, className, ...rest }) => {
  const { language, changeLanguage, languages } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const windowSize = useWindowSize();
  const isMobileView = windowSize.width <= media.mobile || windowSize.height <= 696;

  const handleLanguageChange = (langCode) => {
    changeLanguage(langCode);
    setIsOpen(false);
  };

  const currentLang = languages[language];

  if (isMobile && !isMobileView) return null;
  if (!isMobile && isMobileView) return null;

  return (
    <div className={`${styles.languageSwitcher} ${className || ''}`} {...rest}>
      <button
        className={styles.trigger}
        onClick={() => setIsOpen(!isOpen)}
        aria-label={`Current language: ${currentLang.name}. Click to change language.`}
        aria-expanded={isOpen}
      >
        <span className={styles.flag}>{currentLang.flag}</span>
        <span className={styles.code}>{currentLang.code.toUpperCase()}</span>
        <Icon className={styles.chevron} icon="chevron" />
      </button>

      <Transition unmount in={isOpen} timeout={200}>
        {({ visible, nodeRef }) => (
          <div
            className={styles.dropdown}
            data-visible={visible}
            ref={nodeRef}
            role="menu"
            aria-label="Language selection"
          >
            {Object.values(languages).map((lang) => (
              <button
                key={lang.code}
                className={`${styles.option} ${lang.code === language ? styles.active : ''}`}
                onClick={() => handleLanguageChange(lang.code)}
                role="menuitem"
                aria-label={`Switch to ${lang.name}`}
              >
                <span className={styles.flag}>{lang.flag}</span>
                <span className={styles.name}>{lang.name}</span>
                {lang.code === language && (
                  <Icon className={styles.check} icon="check" />
                )}
              </button>
            ))}
          </div>
        )}
      </Transition>
    </div>
  );
};
