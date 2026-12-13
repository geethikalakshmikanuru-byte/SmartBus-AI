
import { useTranslation } from 'react-i18next'
import { Globe } from 'lucide-react'

import { LANGUAGE_OPTIONS, type Language } from '../types/language'
import { languageService } from '../services/languageService'

interface LanguageSelectorProps {
  className?: string
}

function LanguageSelector({
  className = '',
}: LanguageSelectorProps) {
  const { i18n } = useTranslation()

  const handleLanguageChange = async (
    event: React.ChangeEvent<HTMLSelectElement>,
  ) => {
    const selectedLanguage = event.target.value as Language
    await languageService.changeLanguage(selectedLanguage)
  }

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <Globe size={18} className="text-blue-700" />

      <select
        aria-label="Select application language"
        value={i18n.language.split('-')[0]}
        onChange={handleLanguageChange}
        className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-gray-700 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
      >
        {LANGUAGE_OPTIONS.map((language) => (
          <option key={language.code} value={language.code}>
            {language.nativeName}
          </option>
        ))}
      </select>
    </div>
  )
}

export default LanguageSelector
