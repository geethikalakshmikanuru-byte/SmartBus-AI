
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import ChatWindow from '../components/ChatWindow'
import { aiService } from '../services/aiService'
import type { Language } from '../types/language'

function AIAssistant() {
  const { t, i18n } = useTranslation()
  const [conversationId, setConversationId] = useState<string | undefined>()

  async function handleSendMessage(message: string): Promise<string> {
    const currentLanguage = i18n.language.split('-')[0] as Language

    try {
      const response = await aiService.sendMessage({
        message,
        language: currentLanguage,
        conversationId,
      })

      if (!response.success) {
        return t('ai.errorMessage')
      }

      if (response.conversationId) {
        setConversationId(response.conversationId)
      }

      return response.reply
    } catch (error) {
      console.error('AI assistant request failed:', error)
      return t('ai.errorMessage')
    }
  }

  return (
    <section className="mx-auto w-full max-w-5xl">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-blue-950 sm:text-3xl">
          {t('ai.title')}
        </h1>

        <p className="mt-2 text-sm text-gray-600">
          {t('ai.description')}
        </p>
      </div>

      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
        <ChatWindow onSendMessage={handleSendMessage} />
      </div>

      <p className="mt-4 text-center text-xs text-gray-500">
        {t('ai.demoNotice')}
      </p>
    </section>
  )
}

export default AIAssistant
