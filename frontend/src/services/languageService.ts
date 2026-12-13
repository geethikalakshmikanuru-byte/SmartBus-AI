
import i18n from '../i18n/config'
import {
  DEFAULT_LANGUAGE,
  isSupportedLanguage,
  type Language,
} from '../types/language'

const LANGUAGE_STORAGE_KEY = 'smartbus-preferred-language'

export const languageService = {
  getLanguage(): Language {
    const savedLanguage = localStorage.getItem(LANGUAGE_STORAGE_KEY)

    if (savedLanguage && isSupportedLanguage(savedLanguage)) {
      return savedLanguage
    }

    return DEFAULT_LANGUAGE
  },

  async changeLanguage(language: Language): Promise<void> {
    await i18n.changeLanguage(language)
    localStorage.setItem(LANGUAGE_STORAGE_KEY, language)
  },

  saveLanguage(language: Language): void {
    localStorage.setItem(LANGUAGE_STORAGE_KEY, language)
  },
}
