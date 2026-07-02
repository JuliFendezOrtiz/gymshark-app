import i18n from 'i18next';
import {initReactI18next} from 'react-i18next';

import en from './locales/en.json';
import es from './locales/es.json';
import de from './locales/de.json';

export function initI18n(): void {
  if (i18n.isInitialized) {
    return;
  }
  void i18n.use(initReactI18next).init({
    resources: {
      en: {translation: en},
      es: {translation: es},
      de: {translation: de},
    },
    lng: 'en',
    fallbackLng: 'en',
    interpolation: {escapeValue: false},
    compatibilityJSON: 'v3',
  });
}

export default i18n;
