import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import fr from './locales/fr.json';
import moore from './locales/moore.json';
import dioula from './locales/dioula.json';

const resources = {
  fr: { translation: fr },
  mo: { translation: moore },
  di: { translation: dioula },
};

i18n.use(initReactI18next).init({
  resources,
  lng: 'fr',
  fallbackLng: 'fr',
  compatibilityJSON: 'v3',
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
