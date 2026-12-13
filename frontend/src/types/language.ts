
/**
 * SmartBus AI
 * Supported application languages.
 * Project coverage: Vijayawada city.
 */

export const SUPPORTED_LANGUAGES = ['en', 'te', 'hi'] as const

export type Language = (typeof SUPPORTED_LANGUAGES)[number]

export interface LanguageOption {
  code: Language
  name: string
  nativeName: string
}

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  {
    code: 'en',
    name: 'English',
    nativeName: 'English',
  },
  {
    code: 'te',
    name: 'Telugu',
    nativeName: 'తెలుగు',
  },
  {
    code: 'hi',
    name: 'Hindi',
    nativeName: 'हिन्दी',
  },
]

export const DEFAULT_LANGUAGE: Language = 'en'

export function isSupportedLanguage(
  value: string,
): value is Language {
  return SUPPORTED_LANGUAGES.includes(value as Language)
}
