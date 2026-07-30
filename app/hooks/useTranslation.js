import { useLanguage } from '~/components/language-provider';
import { getTranslation } from '~/utils/i18n';

export function useTranslation() {
  const { language } = useLanguage();
  
  const t = (key) => getTranslation(key, language);
  
  return { t, language };
}
