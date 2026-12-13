
import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

import enTranslation from '../locales/en/translation.json'
import teTranslation from '../locales/te/translation.json'
import hiTranslation from '../locales/hi/translation.json'

import {
  DEFAULT_LANGUAGE,
  SUPPORTED_LANGUAGES,
} from '../types/language'

const savedLanguage = localStorage.getItem(
  'smartbus-preferred-language',
)

const initialLanguage =
  savedLanguage &&
  SUPPORTED_LANGUAGES.includes(
    savedLanguage as (typeof SUPPORTED_LANGUAGES)[number],
  )
    ? savedLanguage
    : DEFAULT_LANGUAGE

i18n
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: enTranslation },
      te: { translation: teTranslation },
      hi: { translation: hiTranslation },
    },
    lng: initialLanguage,
    fallbackLng: DEFAULT_LANGUAGE,
    supportedLngs: [...SUPPORTED_LANGUAGES],
    interpolation: {
      escapeValue: false,
    },
    react: {
      useSuspense: false,
    },
  })

export default i18n
