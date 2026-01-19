import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

import en from '../locales/en/translation.json'
import zh from '../locales/zh/translation.json'

export const defaultNS = 'translation' as const
export const resources = {
  en: { translation: en },
  zh: { translation: zh },
} as const

i18n.use(initReactI18next).init({
  resources,
  lng: 'en',
  fallbackLng: 'en',
  defaultNS,
  interpolation: {
    escapeValue: false,
  },
})

export default i18n
