
import { apiRequest } from './api'
import type { Language } from '../types/language'

export interface AIChatRequest {
  message: string
  language: Language
  conversationId?: string
}

export interface AIChatResponse {
  success: boolean
  reply: string
  language: Language
  city?: string
  mode?: string
  conversationId?: string
  intent?: string
  relatedBusIds?: string[]
  relatedStopIds?: string[]
}

export interface NLPRequest {
  query: string
  language: Language
}

export interface NLPResponse {
  success: boolean
  originalQuery: string
  detectedLanguage: Language
  intent: string
  entities: {
    busNumber?: string
    stopName?: string
    routeName?: string
  }
  normalizedQuery: string
}

export const aiService = {
  async sendMessage(
    request: AIChatRequest,
  ): Promise<AIChatResponse> {
    return apiRequest<AIChatResponse>('/ai/query', {
      method: 'POST',
      body: {
        message: request.message,
        language: request.language,
      },
    })
  },

  async processQuery(request: NLPRequest): Promise<NLPResponse> {
    return apiRequest<NLPResponse>('/ai/nlp', {
      method: 'POST',
      body: request,
    })
  },
}
