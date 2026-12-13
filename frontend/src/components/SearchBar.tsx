
import { useEffect, useState, type FormEvent } from 'react'
import { Search, X, MapPin } from 'lucide-react'
import { useTranslation } from 'react-i18next'

interface SearchSuggestion {
  id: string
  label: string
  aliases?: string[]
}

interface SearchBarProps {
  onSearch: (query: string) => void
  placeholder?: string
  initialValue?: string
  className?: string
  suggestions?: SearchSuggestion[]
}

function SearchBar({
  onSearch,
  placeholder,
  initialValue = '',
  className = '',
  suggestions = [],
}: SearchBarProps) {
  const { t } = useTranslation()
  const [query, setQuery] = useState(initialValue)
  const [showSuggestions, setShowSuggestions] = useState(false)

  useEffect(() => {
    setQuery(initialValue)
  }, [initialValue])

  const normalizedQuery = query.trim().toLocaleLowerCase()

  const matchedSuggestions = normalizedQuery
    ? suggestions
        .filter((suggestion) => {
          const searchableNames = [
            suggestion.label,
            ...(suggestion.aliases || []),
          ]

          return searchableNames.some((name) =>
            name.toLocaleLowerCase().includes(normalizedQuery),
          )
        })
        .slice(0, 6)
    : []

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const trimmedQuery = query.trim()

    if (trimmedQuery) {
      setShowSuggestions(false)
      onSearch(trimmedQuery)
    }
  }

  const handleClear = () => {
    setQuery('')
    setShowSuggestions(false)
    onSearch('')
  }

  const handleSuggestionSelect = (suggestion: SearchSuggestion) => {
    setQuery(suggestion.label)
    setShowSuggestions(false)
    onSearch(suggestion.label)
  }

  return (
    <form
      onSubmit={handleSubmit}
      role="search"
      className={`relative flex w-full items-center gap-3 rounded-xl border border-gray-200 bg-white px-4 py-3 shadow-sm transition focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-100 ${className}`}
    >
      <Search size={21} className="shrink-0 text-gray-500" />

      <input
        type="text"
        value={query}
        onChange={(event) => {
          setQuery(event.target.value)
          setShowSuggestions(true)
        }}
        onFocus={() => setShowSuggestions(true)}
        placeholder={placeholder || t('home.searchPlaceholder')}
        aria-label={t('common.search')}
        aria-autocomplete="list"
        aria-expanded={showSuggestions && matchedSuggestions.length > 0}
        className="min-w-0 flex-1 bg-transparent text-sm text-gray-800 outline-none placeholder:text-gray-400"
      />

      {query && (
        <button
          type="button"
          onClick={handleClear}
          aria-label="Clear search"
          className="rounded-full p-1 text-gray-500 transition hover:bg-gray-100 hover:text-gray-800"
        >
          <X size={18} />
        </button>
      )}

      <button
        type="submit"
        className="rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-800"
      >
        {t('common.search')}
      </button>

      {showSuggestions && matchedSuggestions.length > 0 && (
        <div
          role="listbox"
          className="absolute left-0 top-full z-50 mt-2 max-h-64 w-full overflow-y-auto rounded-xl border border-gray-200 bg-white py-2 shadow-lg"
        >
          {matchedSuggestions.map((suggestion) => (
            <button
              key={suggestion.id}
              type="button"
              role="option"
              aria-selected="false"
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => handleSuggestionSelect(suggestion)}
              className="flex w-full items-center gap-3 px-4 py-3 text-left text-sm text-gray-700 transition hover:bg-blue-50 hover:text-blue-800"
            >
              <MapPin size={17} className="shrink-0 text-gray-400" />
              <span>{suggestion.label}</span>
            </button>
          ))}
        </div>
      )}
    </form>
  )
}

export default SearchBar
