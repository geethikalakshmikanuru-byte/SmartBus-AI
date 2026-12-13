
import { useState, type FormEvent } from 'react'
import { Bot, Send, User, LoaderCircle } from 'lucide-react'
import { useTranslation } from 'react-i18next'

interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
}

interface ChatWindowProps {
  onSendMessage: (message: string) => Promise<string>
}

function ChatWindow({ onSendMessage }: ChatWindowProps) {
  const { t } = useTranslation()

  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const message = input.trim()

    if (!message || isLoading) return

    const userMessage: ChatMessage = {
      id: `${Date.now()}-user`,
      role: 'user',
      content: message,
    }

    setMessages((previous) => [...previous, userMessage])
    setInput('')
    setError('')
    setIsLoading(true)

    try {
      const response = await onSendMessage(message)

      setMessages((previous) => [
        ...previous,
        {
          id: `${Date.now()}-assistant`,
          role: 'assistant',
          content: response,
        },
      ])
    } catch {
      setError(t('ai.error'))
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <section className="flex h-[600px] w-full flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
      <header className="flex items-center gap-3 bg-blue-700 p-4 text-white">
        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white/15">
          <Bot size={25} />
        </div>

        <div>
          <h2 className="font-bold">{t('ai.title')}</h2>
          <p className="text-xs text-blue-100">
            {t('ai.subtitle')}
          </p>
        </div>
      </header>

      <div
        className="flex-1 space-y-4 overflow-y-auto bg-gray-50 p-4"
        aria-live="polite"
      >
        {messages.length === 0 && (
          <div className="mx-auto mt-12 max-w-sm text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 text-blue-700">
              <Bot size={34} />
            </div>

            <h3 className="mt-4 font-bold text-gray-800">
              {t('ai.welcome')}
            </h3>

            <p className="mt-2 text-sm text-gray-500">
              {t('ai.helpText')}
            </p>
          </div>
        )}

        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex items-start gap-2 ${
              message.role === 'user'
                ? 'flex-row-reverse'
                : 'flex-row'
            }`}
          >
            <div
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                message.role === 'user'
                  ? 'bg-blue-700 text-white'
                  : 'bg-blue-100 text-blue-700'
              }`}
            >
              {message.role === 'user' ? (
                <User size={17} />
              ) : (
                <Bot size={18} />
              )}
            </div>

            <div
              className={`max-w-[80%] whitespace-pre-wrap break-words rounded-2xl px-4 py-3 text-sm ${
                message.role === 'user'
                  ? 'rounded-tr-sm bg-blue-700 text-white'
                  : 'rounded-tl-sm border border-gray-200 bg-white text-gray-800'
              }`}
            >
              {message.content}
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <LoaderCircle size={18} className="animate-spin" />
            {t('ai.thinking')}
          </div>
        )}

        {error && (
          <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
            {error}
          </p>
        )}
      </div>

      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-2 border-t border-gray-200 bg-white p-3"
      >
        <input
          type="text"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder={t('ai.placeholder')}
          aria-label={t('ai.placeholder')}
          className="min-w-0 flex-1 rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />

        <button
          type="submit"
          disabled={!input.trim() || isLoading}
          aria-label={t('ai.send')}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-700 text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Send size={19} />
        </button>
      </form>
    </section>
  )
}

export default ChatWindow
