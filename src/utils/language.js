// Language Manager for Climate Companion with AI-Powered Ugandan Translations
import { ugandanTranslations } from './ugandan-translations.js'

export class LanguageManager {
  constructor() {
    this.currentLanguage = 'en'
    this.translations = {}
    this.fallbackLanguage = 'en'
    this.ugandanEngine = ugandanTranslations
    this.aiTranslationEnabled = false
  }

  async init() {
    // Initialize Ugandan translations engine
    console.log('🌍 Initializing AI-powered Ugandan translations...')
    try {
      await this.ugandanEngine.initialize()
      this.aiTranslationEnabled = true
      console.log('✅ Ugandan translation engine ready')
    } catch (error) {
      console.warn('⚠️ Ugandan translations not available, using static translations only')
      this.aiTranslationEnabled = false
    }
    
    // Load default language
    await this.loadLanguage(this.fallbackLanguage)
    
    // Check for saved language preference
    const savedLanguage = localStorage.getItem('climate-companion-language')
    if (savedLanguage && savedLanguage !== this.fallbackLanguage) {
      await this.setLanguage(savedLanguage)
    }
  }

  async loadLanguage(langCode) {
    try {
      console.log(`🔄 Loading language: ${langCode}`)
      
      // First try AI-powered Ugandan translations
      if (this.aiTranslationEnabled && this.isUgandanLanguage(langCode)) {
        console.log(`🤖 Using AI-powered Ugandan translations for: ${langCode}`)
        await this.loadUgandanTranslations(langCode)
      }
      
      // Load static translations as fallback or primary
      const translations = await this.getStaticTranslations(langCode)
      
      // Merge with any existing translations (AI-powered ones take precedence)
      this.translations[langCode] = {
        ...translations,
        ...this.translations[langCode]
      }
      
      console.log(`✅ Language loaded: ${langCode} (${Object.keys(this.translations[langCode]).length} keys)`)
      
      return this.translations[langCode]
    } catch (error) {
      console.error(`Failed to load language ${langCode}:`, error)
      throw error
    }
  }

  async loadUgandanTranslations(langCode) {
    try {
      // Convert language codes (en -> eng, lg -> lug, etc.)
      const ugandanCode = this.convertToUgandanCode(langCode)
      
      // Get core translation keys that need AI translation
      const coreKeys = [
        'app.title', 'app.subtitle', 'nav.calculator', 'nav.dashboard', 'nav.community',
        'calculator.title', 'auth.signup.firstname', 'auth.signup.lastname',
        'calculate.button', 'loading', 'error.generic'
      ]
      
      const englishTranslations = await this.getStaticTranslations('en')
      const aiTranslations = {}
      
      // Translate each key using AI
      for (const key of coreKeys) {
        if (englishTranslations[key]) {
          const translated = await this.ugandanEngine.translateText(
            englishTranslations[key], 
            'eng', 
            ugandanCode
          )
          if (translated && translated !== englishTranslations[key]) {
            aiTranslations[key] = translated
            console.log(`🤖 AI translated: ${key} = "${translated}"`)
          }
        }
      }
      
      // Store AI translations
      if (!this.translations[langCode]) {
        this.translations[langCode] = {}
      }
      Object.assign(this.translations[langCode], aiTranslations)
      
      console.log(`✅ AI translations loaded for ${langCode}: ${Object.keys(aiTranslations).length} keys`)
      
    } catch (error) {
      console.warn(`⚠️ AI translation failed for ${langCode}:`, error)
    }
  }

  convertToUgandanCode(langCode) {
    const codeMap = {
      'en': 'eng',
      'lg': 'lug', 
      'sw': 'luo',  // Map Swahili to Luo for now
      'ach': 'ach',
      'luo': 'luo',
      'teo': 'teo'
    }
    return codeMap[langCode] || 'eng'
  }

  isUgandanLanguage(langCode) {
    const ugandanLanguages = ['lg', 'ach', 'luo', 'teo', 'sw']
    return ugandanLanguages.includes(langCode)
  }

  async getStaticTranslations(langCode) {
    // Basic translations for each supported language
    const translations = {
      en: {
        'app.title': 'Climate Companion',
        'app.subtitle': 'Calculate your carbon footprint and get personalized sustainability recommendations',
        'nav.calculator': 'Calculator',
        'nav.dashboard': 'Dashboard',
        'nav.community': 'Community',
        'footer.open_source': 'Open source project for climate action',
        'footer.free_tool': 'Free tool for communities',
        'calculator.title': 'Carbon Footprint Calculator',
        'calculator.energy.title': 'Energy Use',
        'calculator.transport.title': 'Transportation',
        'calculator.agriculture.title': 'Agriculture',
        'calculator.waste.title': 'Waste Management',
        'calculator.calculate': 'Calculate My Footprint',
        'calculator.result.title': 'Your Carbon Footprint',
        'calculator.result.score': 'Carbon Score',
        'calculator.result.tons_per_year': 'tons CO₂ per year',
        'dashboard.title': 'Your Dashboard',
        'dashboard.progress': 'Progress',
        'dashboard.recommendations': 'Recommendations',
        'community.title': 'Community Impact',
        'community.total_users': 'Total Users',
        'community.carbon_saved': 'Carbon Saved',
        'auth.title': 'Welcome to Climate Companion',
        'auth.subtitle': 'Track your carbon footprint and join the climate action community',
        'auth.login.tab': 'Login',
        'auth.signup.tab': 'Sign Up',
        'auth.login.username': 'Username or Email',
        'auth.login.password': 'Password',
        'auth.login.submit': 'Login',
        'auth.login.no_account': 'Don\'t have an account?',
        'auth.login.link': 'Login here',
        'auth.signup.link': 'Sign up here',
        'auth.signup.username': 'Username',
        'auth.signup.email': 'Email or Phone',
        'auth.signup.firstname': 'First Name',
        'auth.signup.lastname': 'Last Name',
        'auth.signup.country': 'Country',
        'auth.signup.district': 'District/Region',
        'auth.signup.password': 'Password',
        'auth.signup.confirm_password': 'Confirm Password',
        'auth.signup.password_help': 'Minimum 6 characters',
        'auth.signup.agree_terms': 'I agree to the Terms of Service and Privacy Policy',
        'auth.signup.submit': 'Create Account',
        'auth.signup.have_account': 'Already have an account?',
        'auth.note': '🌱 Your data is stored locally and securely on your device',
        'calculator.dashboard_prompt.title': 'Track Your Progress',
        'calculator.dashboard_prompt.description': 'View your carbon footprint history, set goals, and get personalized recommendations in your dashboard.',
        'calculator.dashboard_prompt.button': 'View My Dashboard',
        'loading': 'Loading...',
        'error.generic': 'An error occurred. Please try again.',
        'success.data_saved': 'Your data has been saved successfully.'
      },
      lg: {
        // Luganda translations
        'app.title': 'Climate Companion',
        'app.subtitle': 'Bala carbon footprint yo ofune amagezi ag\'okutangirwa',
        'nav.calculator': 'Okubala',
        'nav.dashboard': 'Dashboard',
        'nav.community': 'Abantu',
        'footer.open_source': 'Pulogulaamu ya bwereere ey\'okutaasa embeera y\'obudde',
        'footer.free_tool': 'Ekintu kya bwereere eri abantu',
        'calculator.title': 'Okubala Carbon Footprint',
        'calculator.energy.title': 'Okukozesa Amasannyalaze',
        'calculator.transport.title': 'Entambuza',
        'calculator.agriculture.title': 'Ebyobulimi',
        'calculator.waste.title': 'Okukwata Kasasiro',
        'calculator.calculate': 'Bala Carbon Footprint Yange',
        'calculator.result.title': 'Carbon Footprint Yo',
        'calculator.result.score': 'Obubonero bwa Carbon',
        'calculator.result.tons_per_year': 'tani za CO₂ buli mwaka',
        'dashboard.title': 'Dashboard Yo',
        'dashboard.progress': 'Enkulaakulana',
        'dashboard.recommendations': 'Amagezi',
        'community.title': 'Enkola y\'Abantu',
        'community.total_users': 'Abakozesa Bonna',
        'community.carbon_saved': 'Carbon Ezaataasiddwa',
        'auth.title': 'Tusanyuse Climate Companion',
        'auth.subtitle': 'Bala carbon footprint yo era weekobaanye n\'abantu abafaayo ku mbeera y\'obudde',
        'auth.login.tab': 'Yingira',
        'auth.signup.tab': 'Weewandiise',
        'auth.login.username': 'Erinnya ly\'omukozesa oba email',
        'auth.login.password': 'Ekigambo eky\'ekyama',
        'auth.login.submit': 'Yingira',
        'auth.login.no_account': 'Tolina akawunti?',
        'auth.login.link': 'Yingira wano',
        'auth.signup.link': 'Weewandiise wano',
        'auth.signup.username': 'Erinnya ly\'omukozesa',
        'auth.signup.email': 'Email oba simu',
        'auth.signup.firstname': 'Erinnya ly\'omu maaso',
        'auth.signup.lastname': 'Erinnya ly\'oluvanyuma',
        'auth.signup.country': 'Ensi',
        'auth.signup.district': 'Disitulikiti',
        'auth.signup.password': 'Ekigambo eky\'ekyama',
        'auth.signup.confirm_password': 'Kakasa ekigambo eky\'ekyama',
        'auth.signup.password_help': 'Enkukku 6 ez\'okuva wansi',
        'auth.signup.agree_terms': 'Nkkiriza amateeka n\'enkola ya byama',
        'auth.signup.submit': 'Kola Akawunti',
        'auth.signup.have_account': 'Olina akawunti?',
        'auth.note': '🌱 Ebikukwatako bitereddwa ku ssimu yo mu ngeri ey\'obukuumi',
        'calculator.dashboard_prompt.title': 'Kuuma Enkola Yo',
        'calculator.dashboard_prompt.description': 'Laba byafaayo ku carbon footprint yo, teeka ebiruubirirwa, era ofune amagezi agakukwata.',
        'calculator.dashboard_prompt.button': 'Laba Dashboard Yange',
        'loading': 'Tekateeka...',
        'error.generic': 'Wabaawo kizibu. Ddamu okugezaako.',
        'success.data_saved': 'Ebikukwatako bitereddwa bulungi.'
      },
      sw: {
        // Swahili translations
        'app.title': 'Climate Companion',
        'app.subtitle': 'Hesabu carbon footprint yako na upate mapendekezo ya mazingira',
        'nav.calculator': 'Kikokotoo',
        'nav.dashboard': 'Dashibodi',
        'nav.community': 'Jamii',
        'footer.open_source': 'Mradi wa bure wa vitendo vya mazingira',
        'footer.free_tool': 'Zana ya bure kwa jamii',
        'calculator.title': 'Kikokotoo cha Carbon Footprint',
        'calculator.energy.title': 'Matumizi ya Nishati',
        'calculator.transport.title': 'Usafiri',
        'calculator.agriculture.title': 'Kilimo',
        'calculator.waste.title': 'Usimamizi wa Taka',
        'calculator.calculate': 'Hesabu Carbon Footprint Yangu',
        'calculator.result.title': 'Carbon Footprint Yako',
        'calculator.result.score': 'Alama ya Carbon',
        'calculator.result.tons_per_year': 'tani za CO₂ kwa mwaka',
        'dashboard.title': 'Dashibodi Yako',
        'dashboard.progress': 'Maendeleo',
        'dashboard.recommendations': 'Mapendekezo',
        'community.title': 'Athari za Jamii',
        'community.total_users': 'Watumiaji Wote',
        'community.carbon_saved': 'Carbon Iliyokolewa',
        'loading': 'Inapakia...',
        'error.generic': 'Hitilafu imetokea. Tafadhali jaribu tena.',
        'success.data_saved': 'Data yako imehifadhiwa kwa ufanisi.'
      },
      luo: {
        // Luo translations
        'app.title': 'Climate Companion',
        'app.subtitle': 'Kwan carbon footprint mari kendo iyud puonjruok mag mazingira',
        'nav.calculator': 'Jokwan',
        'nav.dashboard': 'Dashboard',
        'nav.community': 'Oganda',
        'footer.open_source': 'Tij ma nyal tii ne tij mazingira',
        'footer.free_tool': 'Gir ma ok chul ne ogendini',
        'calculator.title': 'Jokwan Carbon Footprint',
        'calculator.energy.title': 'Tic gi Teko',
        'calculator.transport.title': 'Wuoth',
        'calculator.agriculture.title': 'Pur',
        'calculator.waste.title': 'Rito Yugi',
        'calculator.calculate': 'Kwan Carbon Footprint Mara',
        'calculator.result.title': 'Carbon Footprint Mari',
        'calculator.result.score': 'Namba mar Carbon',
        'calculator.result.tons_per_year': 'tani mag CO₂ ka higa',
        'dashboard.title': 'Dashboard Mari',
        'dashboard.progress': 'Dongruok',
        'dashboard.recommendations': 'Puonjruok',
        'community.title': 'Tich mar Oganda',
        'community.total_users': 'Jotiyo Duto',
        'community.carbon_saved': 'Carbon Mane Ores',
        'loading': 'Keto...',
        'error.generic': 'Rach nobetie. Kaw tem kendo.',
        'success.data_saved': 'Chwechni osekani maber.'
      },
      sab: {
        // Sabiny translations  
        'app.title': 'Climate Companion',
        'app.subtitle': 'Korwet carbon footprint ak wo keny chito kou makitab mazingira',
        'nav.calculator': 'Korwet',
        'nav.dashboard': 'Dashboard',
        'nav.community': 'Pokot',
        'footer.open_source': 'Tukul ak koikei tukul ak mazingira',
        'footer.free_tool': 'Tukul ak koikei pokotogh',
        'calculator.title': 'Korwet Carbon Footprint',
        'calculator.energy.title': 'Nyoroto Choywet',
        'calculator.transport.title': 'Chonet',
        'calculator.agriculture.title': 'Buret',
        'calculator.waste.title': 'Chitei Kasit',
        'calculator.calculate': 'Korwet Carbon Footprint Inyon',
        'calculator.result.title': 'Carbon Footprint Ak Wo',
        'calculator.result.score': 'Mutet Carbon',
        'calculator.result.tons_per_year': 'tani ak CO₂ ka arotyoset',
        'dashboard.title': 'Dashboard Ak Wo',
        'dashboard.progress': 'Kurwet',
        'dashboard.recommendations': 'Chito',
        'community.title': 'Tukul Pokot',
        'community.total_users': 'Chii Konyi Kumut',
        'community.carbon_saved': 'Carbon Ane Koyae',
        'loading': 'Koyaei...',
        'error.generic': 'Kirum kobunei. Muchei em.',
        'success.data_saved': 'Kitabunyi ak wo koyaeta maber.'
      }
    }

    return translations[langCode] || translations[this.fallbackLanguage]
  }

  async setLanguage(langCode) {
    if (!this.translations[langCode]) {
      await this.loadLanguage(langCode)
    }
    this.currentLanguage = langCode
  }

  t(key, params = {}) {
    const translation = this.translations[this.currentLanguage]?.[key] || 
                       this.translations[this.fallbackLanguage]?.[key] || 
                       key

    // Simple parameter substitution
    return Object.keys(params).reduce((str, param) => {
      return str.replace(`{{${param}}}`, params[param])
    }, translation)
  }

  getCurrentLanguage() {
    return this.currentLanguage
  }

  getSupportedLanguages() {
    return [
      { code: 'en', name: 'English', nativeName: 'English', flag: '🇺🇸' },
      { code: 'lg', name: 'Luganda', nativeName: 'Luganda', flag: '🇺🇬' },
      { code: 'ach', name: 'Acholi', nativeName: 'Acholi', flag: '🇺🇬' },
      { code: 'luo', name: 'Luo', nativeName: 'Dholuo', flag: '🇺🇬' },
      { code: 'teo', name: 'Ateso', nativeName: 'Ateso', flag: '🇺🇬' },
      { code: 'sw', name: 'Swahili', nativeName: 'Kiswahili', flag: '🇹🇿' },
      { code: 'fr', name: 'French', nativeName: 'Français', flag: '🇫🇷' },
      { code: 'ar', name: 'Arabic', nativeName: 'العربية', flag: '🇸🇦' }
    ]
  }

  // AI-powered real-time translation
  async translateText(text, fromLang = null, toLang = null) {
    const sourceLang = fromLang || this.fallbackLanguage
    const targetLang = toLang || this.currentLanguage
    
    if (sourceLang === targetLang) return text
    
    console.log(`🔄 Translating: "${text}" (${sourceLang} → ${targetLang})`)
    
    if (this.aiTranslationEnabled && 
        (this.isUgandanLanguage(sourceLang) || this.isUgandanLanguage(targetLang))) {
      
      const ugandanSource = this.convertToUgandanCode(sourceLang)
      const ugandanTarget = this.convertToUgandanCode(targetLang)
      
      const translation = await this.ugandanEngine.translateText(text, ugandanSource, ugandanTarget)
      if (translation && translation !== text) {
        console.log(`🤖 AI translation: "${text}" → "${translation}"`)
        return translation
      }
    }
    
    // Fallback to static translations
    return this.getStaticTranslation(text, sourceLang, targetLang)
  }

  getStaticTranslation(text, fromLang, toLang) {
    const fromTranslations = this.translations[fromLang] || {}
    const toTranslations = this.translations[toLang] || {}
    
    // Find key by value in source language
    const key = Object.keys(fromTranslations).find(k => 
      fromTranslations[k] === text
    )
    
    if (key && toTranslations[key]) {
      return toTranslations[key]
    }
    
    return text
  }

  // Enhanced translation with context
  async translateWithContext(text, context = {}, toLang = null) {
    const targetLang = toLang || this.currentLanguage
    
    if (this.aiTranslationEnabled) {
      console.log(`🧠 Translating with context: "${text}"`)
      
      // Use AI to translate with climate/environmental context
      const ugandanTarget = this.convertToUgandanCode(targetLang)
      const translation = await this.ugandanEngine.translateText(
        text, 
        'eng', 
        ugandanTarget
      )
      
      if (translation && translation !== text) {
        return translation
      }
    }
    
    // Fallback to regular translation
    return this.translateText(text, 'en', targetLang)
  }

  // Get translation statistics
  getTranslationStats() {
    return {
      currentLanguage: this.currentLanguage,
      loadedLanguages: Object.keys(this.translations),
      aiEnabled: this.aiTranslationEnabled,
      ugandanEngine: this.aiTranslationEnabled ? this.ugandanEngine.getTranslationStats() : null
    }
  }

  isRTL(langCode = null) {
    const lang = langCode || this.currentLanguage
    // None of the supported languages are RTL, but this is here for future expansion
    const rtlLanguages = []
    return rtlLanguages.includes(lang)
  }
}
