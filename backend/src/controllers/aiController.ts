
import type { Request, Response } from 'express'

const AI_SERVICE_URL =
  process.env.AI_SERVICE_URL ||
  'http://127.0.0.1:8000/chat/query'

export const aiController = {
  async processQuery(req: Request, res: Response): Promise<void> {
    try {
      const { message, language } = req.body

      if (
        typeof message !== 'string' ||
        !message.trim() ||
        message.trim().length > 1000
      ) {
        res.status(400).json({
          success: false,
          message: 'Please enter a question between 1 and 1000 characters.',
        })
        return
      }

      const supportedLanguages = ['en', 'te', 'hi']

      const selectedLanguage =
        typeof language === 'string' &&
        supportedLanguages.includes(language)
          ? language
          : 'en'

      const aiResponse = await fetch(AI_SERVICE_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          message: message.trim(),
          language: selectedLanguage,
        }),
        signal: AbortSignal.timeout(300000),
      })

      const responseData = await aiResponse.json().catch(() => null)

      if (!aiResponse.ok || !responseData) {
        console.error(
          'Python AI service returned an error:',
          aiResponse.status,
        )

        res.status(503).json({
          success: false,
          message: 'The AI assistant is temporarily unavailable. Please try again.',
        })
        return
      }

      res.status(200).json(responseData)
    } catch (error) {
      console.error('AI assistant connection error:', error)

      res.status(503).json({
        success: false,
        message:
          'Unable to connect to the AI assistant. Please check whether the Python AI service is running.',
      })
    }
  },
}
