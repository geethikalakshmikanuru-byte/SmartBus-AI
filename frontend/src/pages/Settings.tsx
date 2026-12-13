
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import {
  Globe,
  Settings as SettingsIcon,
  Info,
  ChevronDown,
  MapPin,
  Navigation,
  BusFront,
  Search,
  Bot,
  BookOpen,
} from 'lucide-react'

import LanguageSelector from '../components/LanguageSelector'

function Settings() {
  const { t, i18n } = useTranslation()

  const [preferencesOpen, setPreferencesOpen] = useState(false)
  const [aboutOpen, setAboutOpen] = useState(false)

  const language = i18n.language.split('-')[0]

  const content = {
    en: {
      city: 'Service Area',
      cityValue: 'Vijayawada, Andhra Pradesh',
      tracking: 'Tracking Mode',
      trackingValue: 'Simulated GPS',
      data: 'Data Information',
      dataValue: 'This application uses demonstration data. It does not provide live bus locations or official schedules.',
      howToUse: 'How to Use SmartBus AI',
      step1Title: 'Find Upcoming Buses',
      step1: 'Open Next Buses and search for a Vijayawada bus stop to view available demo arrivals.',
      step2Title: 'Track a Bus',
      step2: 'Choose a bus to view its route and simulated location.',
      step3Title: 'Ask the AI Assistant',
      step3: 'Ask questions about buses, stops and routes in English, Telugu or Hindi.',
      step4Title: 'Change Your Language',
      step4: 'Choose your preferred language using the language selector above.',
      note: 'Please remember: bus locations and arrival estimates are simulated for demonstration purposes.',
    },
    te: {
      city: 'సేవా ప్రాంతం',
      cityValue: 'విజయవాడ, ఆంధ్రప్రదేశ్',
      tracking: 'ట్రాకింగ్ విధానం',
      trackingValue: 'అనుకరణ GPS',
      data: 'డేటా సమాచారం',
      dataValue: 'ఈ అప్లికేషన్ ప్రదర్శన కోసం రూపొందించిన డేటాను ఉపయోగిస్తుంది. ప్రత్యక్ష బస్సు స్థానాలు లేదా అధికారిక సమయ పట్టికలను అందించదు.',
      howToUse: 'SmartBus AI ఎలా ఉపయోగించాలి',
      step1Title: 'రాబోయే బస్సులను కనుగొనండి',
      step1: 'తదుపరి బస్సులు విభాగాన్ని తెరిచి విజయవాడ బస్ స్టాప్ పేరును వెతకండి.',
      step2Title: 'బస్సును ట్రాక్ చేయండి',
      step2: 'బస్సును ఎంచుకుని దాని మార్గం మరియు అనుకరణ స్థానాన్ని చూడండి.',
      step3Title: 'AI సహాయకుడిని అడగండి',
      step3: 'బస్సులు, స్టాప్‌లు మరియు మార్గాల గురించి తెలుగు, ఇంగ్లీష్ లేదా హిందీలో అడగండి.',
      step4Title: 'భాషను మార్చండి',
      step4: 'పై భాష ఎంపిక ద్వారా మీకు ఇష్టమైన భాషను ఎంచుకోండి.',
      note: 'గమనిక: బస్సుల స్థానాలు మరియు రాక సమయాలు ప్రదర్శన కోసం మాత్రమే అనుకరించబడతాయి.',
    },
    hi: {
      city: 'सेवा क्षेत्र',
      cityValue: 'विजयवाड़ा, आंध्र प्रदेश',
      tracking: 'ट्रैकिंग मोड',
      trackingValue: 'सिम्युलेटेड GPS',
      data: 'डेटा की जानकारी',
      dataValue: 'यह ऐप प्रदर्शन के लिए सिम्युलेटेड डेटा का उपयोग करता है। यह लाइव बस स्थान या आधिकारिक समय-सारणी प्रदान नहीं करता है।',
      howToUse: 'SmartBus AI का उपयोग कैसे करें',
      step1Title: 'आने वाली बसें खोजें',
      step1: 'अगली बसें अनुभाग खोलें और विजयवाड़ा के बस स्टॉप का नाम खोजें।',
      step2Title: 'बस ट्रैक करें',
      step2: 'बस चुनकर उसका मार्ग और सिम्युलेटेड स्थान देखें।',
      step3Title: 'AI सहायक से पूछें',
      step3: 'बसों, स्टॉप और मार्गों के बारे में हिंदी, अंग्रेज़ी या तेलुगु में पूछें।',
      step4Title: 'भाषा बदलें',
      step4: 'ऊपर दिए गए भाषा विकल्प से अपनी पसंदीदा भाषा चुनें।',
      note: 'ध्यान दें: बसों की स्थिति और आगमन का अनुमान केवल प्रदर्शन के लिए सिम्युलेटेड है।',
    },
  }

  const text =
    content[language as keyof typeof content] || content.en

  return (
    <section className="mx-auto w-full max-w-4xl pb-8">
      <div className="mb-7">
        <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-blue-700">
          SmartBus AI
        </p>

        <h1 className="text-2xl font-bold text-blue-950 sm:text-3xl">
          {t('settings.title')}
        </h1>

        <p className="mt-2 text-sm text-gray-600">
          {t('settings.description')}
        </p>
      </div>

      <div className="space-y-5">
        {/* Language */}
        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="mb-5 flex items-center gap-3">
            <div className="rounded-xl bg-blue-50 p-3 text-blue-700">
              <Globe size={22} />
            </div>

            <div>
              <h2 className="font-semibold text-gray-900">
                {t('settings.language')}
              </h2>

              <p className="text-sm text-gray-500">
                {t('settings.languageDescription')}
              </p>
            </div>
          </div>

          <LanguageSelector />
        </div>

        {/* App Preferences */}
        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
          <button
            type="button"
            onClick={() => setPreferencesOpen(!preferencesOpen)}
            aria-expanded={preferencesOpen}
            className="flex w-full items-center justify-between gap-4 p-5 text-left transition hover:bg-gray-50 sm:p-6"
          >
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-indigo-50 p-3 text-indigo-700">
                <SettingsIcon size={22} />
              </div>

              <div>
                <h2 className="font-semibold text-gray-900">
                  {t('settings.preferences')}
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  {t('settings.preferencesDescription')}
                </p>
              </div>
            </div>

            <ChevronDown
              size={21}
              className={`shrink-0 text-gray-500 transition-transform ${
                preferencesOpen ? 'rotate-180' : ''
              }`}
            />
          </button>

          {preferencesOpen && (
            <div className="space-y-4 border-t border-gray-100 bg-gray-50 p-5 sm:p-6">
              <div className="flex items-center gap-3 rounded-xl bg-white p-4">
                <MapPin className="shrink-0 text-blue-700" size={21} />
                <div>
                  <p className="text-xs font-medium text-gray-500">
                    {text.city}
                  </p>
                  <p className="mt-1 font-semibold text-gray-900">
                    {text.cityValue}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-xl bg-white p-4">
                <Navigation className="shrink-0 text-blue-700" size={21} />
                <div>
                  <p className="text-xs font-medium text-gray-500">
                    {text.tracking}
                  </p>
                  <p className="mt-1 font-semibold text-gray-900">
                    {text.trackingValue}
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
                <p className="text-sm font-semibold text-amber-900">
                  {text.data}
                </p>
                <p className="mt-1 text-sm leading-6 text-amber-800">
                  {text.dataValue}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* About and How to Use */}
        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
          <button
            type="button"
            onClick={() => setAboutOpen(!aboutOpen)}
            aria-expanded={aboutOpen}
            className="flex w-full items-center justify-between gap-4 p-5 text-left transition hover:bg-gray-50 sm:p-6"
          >
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-purple-50 p-3 text-purple-700">
                <Info size={22} />
              </div>

              <div>
                <h2 className="font-semibold text-gray-900">
                  {t('settings.about', 'About SmartBus AI')}
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  {t('settings.aboutDescription')}
                </p>
              </div>
            </div>

            <ChevronDown
              size={21}
              className={`shrink-0 text-gray-500 transition-transform ${
                aboutOpen ? 'rotate-180' : ''
              }`}
            />
          </button>

          {aboutOpen && (
            <div className="space-y-5 border-t border-gray-100 p-5 sm:p-6">
              <div>
                <h3 className="text-lg font-bold text-blue-950">
                  SmartBus AI
                </h3>

                <p className="mt-2 text-sm leading-6 text-gray-600">
                  {t('settings.demoNotice')}
                </p>
              </div>

              <div className="border-t border-gray-100 pt-5">
                <div className="mb-4 flex items-center gap-2">
                  <BookOpen size={20} className="text-blue-700" />
                  <h3 className="font-semibold text-gray-900">
                    {text.howToUse}
                  </h3>
                </div>

                <div className="space-y-4">
                  {[
                    {
                      icon: Search,
                      title: text.step1Title,
                      description: text.step1,
                    },
                    {
                      icon: BusFront,
                      title: text.step2Title,
                      description: text.step2,
                    },
                    {
                      icon: Bot,
                      title: text.step3Title,
                      description: text.step3,
                    },
                    {
                      icon: Globe,
                      title: text.step4Title,
                      description: text.step4,
                    },
                  ].map((step, index) => {
                    const Icon = step.icon

                    return (
                      <div key={index} className="flex gap-3">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
                          <Icon size={18} />
                        </div>

                        <div>
                          <p className="text-sm font-semibold text-gray-900">
                            {step.title}
                          </p>

                          <p className="mt-1 text-sm leading-6 text-gray-600">
                            {step.description}
                          </p>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>

              <div className="rounded-xl bg-blue-50 p-4 text-sm leading-6 text-blue-900">
                {text.note}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default Settings
