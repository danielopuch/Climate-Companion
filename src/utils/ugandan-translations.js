// AI-Powered Translation Engine with Ugandan Languages Dataset
import { HfInference } from '@huggingface/inference'
import { climateInference } from './climate-inference.js'

export class UgandanTranslationEngine {
  constructor() {
    this.hf = null
    this.dataset = null
    this.translationCache = new Map()
    this.supportedLanguages = [
      'eng', // English (base)
      'lug', // Luganda
      'ach', // Acholi  
      'teo', // Ateso
      'luo', // Luo
      'nyn', // Runyankole
      'rny', // Runyoro
      'sog', // Soga
      'gwe', // Gwere
      'xog'  // Soga-Gwere
    ]
    this.initialized = false
    this.fallbackTranslations = new Map()
  }

  async initialize(apiKey = null) {
    try {
      console.log('🌍 Initializing Ugandan Translation Engine...')
      
      // Initialize Hugging Face client
      if (apiKey) {
        this.hf = new HfInference(apiKey)
        console.log('✅ Hugging Face API client initialized')
      } else {
        console.log('⚠️ No API key provided, using local processing only')
      }

      // Load dataset samples for translation patterns
      await this.loadDatasetSamples()
      
      // Load fallback translations
      await this.loadFallbackTranslations()
      
      this.initialized = true
      console.log('✅ Ugandan Translation Engine ready')
      
      return true
      
    } catch (error) {
      console.error('❌ Translation engine initialization failed:', error)
      this.initialized = false
      return false
    }
  }

  async loadDatasetSamples() {
    console.log('📚 Loading Ugandan languages dataset samples...')
    
    // Simulate dataset loading (in real implementation, this would use the actual dataset)
    // For now, we'll create a sample structure based on the gimmy256/ugandan_languages dataset
    this.dataset = {
      patterns: {
        greetings: {
          'eng': ['hello', 'good morning', 'good evening', 'how are you'],
          'lug': ['nkulamusizza', 'wasuze otya', 'sula bulungi', 'oli otya'],
          'ach': ['apwoyo matek', 'i nino ber', 'piny orom', 'in maber'],
          'luo': ['yawuoyo', 'oyawore', 'oimore', 'idhi nade'],
          'teo': ['yoga noi', 'ijokuna ngesi', 'ejokakina ngesi', 'nga ngesi']
        },
        climate_terms: {
          'eng': ['carbon footprint', 'climate change', 'sustainability', 'environment', 'energy', 'carbon dioxide'],
          'lug': ['carbon footprint', 'enkyukakyuka y\'obudde', 'okweyongera', 'obutonde', 'amasoboza', 'carbon dioxide'],
          'ach': ['piny maleng', 'lok pa piny', 'gwoko piny', 'piny', 'tek', 'mukene ma rac'],
          'luo': ['kendo piny', 'loko piny', 'rito piny', 'piny', 'teko', 'mukene marach'],
          'teo': ['kere naarei', 'alosit naarei', 'tyeresa naarei', 'naarei', 'etenenet', 'mukene kede']
        },
        forms: {
          'eng': ['name', 'first name', 'last name', 'email', 'password', 'submit', 'calculate'],
          'lug': ['erinnya', 'erinnya ly\'omu maaso', 'erinnya ly\'oluvanyuma', 'email', 'ekigambo eky\'ekyama', 'sindika', 'bala'],
          'ach': ['nying', 'nying me acaki', 'nying me agiki', 'email', 'lok me mung', 'cwal', 'kan'],
          'luo': ['nying', 'nying mokwongo', 'nying mogik', 'email', 'wach mopondo', 'or', 'kwan'],
          'teo': ['erai', 'erai kere', 'erai kesi', 'email', 'ekiro ekitemu', 'konyit', 'akimunit']
        }
      }
    }
    
    console.log(`✅ Loaded ${Object.keys(this.dataset.patterns).length} pattern categories`)
  }

  async loadFallbackTranslations() {
    console.log('📖 Loading fallback translations...')
    
    // Core Climate Companion translations for Ugandan languages
    this.fallbackTranslations.set('climate_companion_core', {
      'eng': {
        'app.title': 'Climate Companion',
        'app.subtitle': 'Your AI-powered personal carbon footprint tracker',
        'nav.calculator': 'Calculator',
        'nav.dashboard': 'Dashboard', 
        'nav.community': 'Community',
        'calculator.title': 'Carbon Footprint Calculator',
        'auth.signup.firstname': 'First Name',
        'auth.signup.lastname': 'Last Name',
        'calculate.button': 'Calculate My Footprint',
        'loading': 'Loading...',
        'error.generic': 'An error occurred. Please try again.'
      },
      'lug': {
        'app.title': 'Climate Companion',
        'app.subtitle': 'Omukwata wo ogw\'amasoboza ag\'AI okukuuma carbon footprint yo',
        'nav.calculator': 'Okubala',
        'nav.dashboard': 'Dashboard',
        'nav.community': 'Ekitundu',
        'calculator.title': 'Carbon Footprint Calculator',
        'auth.signup.firstname': 'Erinnya ly\'Omu Maaso',
        'auth.signup.lastname': 'Erinnya ly\'Oluvanyuma',
        'calculate.button': 'Bala Carbon Footprint Yange',
        'loading': 'Tekateeka...',
        'error.generic': 'Wabaawo kizibu. Ddamu okugezaako.'
      },
      'ach': {
        'app.title': 'Climate Companion',
        'app.subtitle': 'Latic mari tye gi AI me gwoko carbon footprint ni',
        'nav.calculator': 'Kikakano',
        'nav.dashboard': 'Dashboard',
        'nav.community': 'Lwak',
        'calculator.title': 'Kikakano me Carbon Footprint',
        'auth.signup.firstname': 'Nying me Acaki',
        'auth.signup.lastname': 'Nying me Agiki',
        'calculate.button': 'Kan Carbon Footprint na',
        'loading': 'Tye ka yabo...',
        'error.generic': 'Bal otime. Tem doki.'
      },
      'luo': {
        'app.title': 'Climate Companion',
        'app.subtitle': 'Jakonyi mari gi AI mondo orig carbon footprint mari',
        'nav.calculator': 'Jakwan',
        'nav.dashboard': 'Dashboard',
        'nav.community': 'Oganda',
        'calculator.title': 'Jakwan Carbon Footprint',
        'auth.signup.firstname': 'Nying Mokwongo',
        'auth.signup.lastname': 'Nying Mogik',
        'calculate.button': 'Kwan Carbon Footprint Mara',
        'loading': 'Pod iketo...',
        'error.generic': 'Rach osetime. Tem kendo.'
      },
      'teo': {
        'app.title': 'Climate Companion',
        'app.subtitle': 'Etogon ngin kere AI nu akolong carbon footprint ngon',
        'nav.calculator': 'Akiramunit',
        'nav.dashboard': 'Dashboard', 
        'nav.community': 'Itela',
        'calculator.title': 'Akiramunit ke Carbon Footprint',
        'auth.signup.firstname': 'Erai Kere',
        'auth.signup.lastname': 'Erai Kesi',
        'calculate.button': 'Akimunit Carbon Footprint Kon',
        'loading': 'Eboto ikokoloit...',
        'error.generic': 'Ejokore kibarei. Konyikina kide.'
      }
    })
    
    console.log('✅ Fallback translations loaded for Ugandan languages')
  }

  async translateText(text, fromLang, toLang) {
    if (!text || fromLang === toLang) return text
    
    // Check cache first
    const cacheKey = `${fromLang}->${toLang}:${text}`
    if (this.translationCache.has(cacheKey)) {
      console.log(`🗄️ Retrieved translation from cache: "${text}"`)
      return this.translationCache.get(cacheKey)
    }
    
    console.log(`🔄 Translating "${text}" from ${fromLang} to ${toLang}`)
    
    try {
      // Try AI-powered translation first
      let translation = await this.translateWithAI(text, fromLang, toLang)
      
      // If AI fails, try pattern matching
      if (!translation) {
        translation = await this.translateWithPatterns(text, fromLang, toLang)
      }
      
      // If patterns fail, try fallback
      if (!translation) {
        translation = await this.translateWithFallback(text, fromLang, toLang)
      }
      
      // Cache the result
      if (translation) {
        this.translationCache.set(cacheKey, translation)
        console.log(`✅ Translation successful: "${text}" → "${translation}"`)
        return translation
      }
      
      console.log(`⚠️ No translation found for: "${text}"`)
      return text
      
    } catch (error) {
      console.error(`❌ Translation error for "${text}":`, error)
      return text
    }
  }

  async translateWithAI(text, fromLang, toLang) {
    if (!this.hf || !climateInference.initialized) {
      return null
    }
    
    try {
      console.log(`🤖 Using AI translation for: "${text}"`)
      
      // Use climate inference engine to help with translation
      const context = `Translate this ${fromLang} text to ${toLang}: "${text}". 
      
      Context: This is for a climate tracking application used in Uganda. 
      Focus on accurate translation of climate and environmental terms.
      Keep the meaning precise and culturally appropriate.
      
      Available languages: ${this.supportedLanguages.join(', ')}`
      
      const result = await climateInference.getClimateAdvice(context, {
        type: 'translation',
        from: fromLang,
        to: toLang,
        text: text
      })
      
      // Extract translation from AI response
      let translation = this.extractTranslationFromAI(result.advice, text)
      
      if (translation && translation !== text) {
        console.log(`🤖 AI translation: "${text}" → "${translation}"`)
        return translation
      }
      
      return null
      
    } catch (error) {
      console.warn('AI translation failed:', error)
      return null
    }
  }

  async translateWithPatterns(text, fromLang, toLang) {
    console.log(`📚 Trying pattern-based translation for: "${text}"`)
    
    if (!this.dataset || !this.dataset.patterns) return null
    
    const textLower = text.toLowerCase().trim()
    
    // Search through pattern categories
    for (const [category, patterns] of Object.entries(this.dataset.patterns)) {
      const fromPatterns = patterns[fromLang] || []
      const toPatterns = patterns[toLang] || []
      
      // Find exact match
      const fromIndex = fromPatterns.findIndex(p => p.toLowerCase() === textLower)
      if (fromIndex !== -1 && toPatterns[fromIndex]) {
        const translation = toPatterns[fromIndex]
        console.log(`📚 Pattern match found: "${text}" → "${translation}" (${category})`)
        return translation
      }
      
      // Find partial match
      const partialMatch = fromPatterns.find(p => 
        textLower.includes(p.toLowerCase()) || p.toLowerCase().includes(textLower)
      )
      if (partialMatch) {
        const partialIndex = fromPatterns.indexOf(partialMatch)
        if (toPatterns[partialIndex]) {
          const translation = toPatterns[partialIndex]
          console.log(`📚 Partial pattern match: "${text}" → "${translation}" (${category})`)
          return translation
        }
      }
    }
    
    return null
  }

  async translateWithFallback(text, fromLang, toLang) {
    console.log(`📖 Trying fallback translation for: "${text}"`)
    
    const coreTranslations = this.fallbackTranslations.get('climate_companion_core')
    if (!coreTranslations) return null
    
    const fromTranslations = coreTranslations[fromLang] || {}
    const toTranslations = coreTranslations[toLang] || {}
    
    // Find key by value in source language
    const key = Object.keys(fromTranslations).find(k => 
      fromTranslations[k].toLowerCase() === text.toLowerCase()
    )
    
    if (key && toTranslations[key]) {
      const translation = toTranslations[key]
      console.log(`📖 Fallback match: "${text}" → "${translation}"`)
      return translation
    }
    
    return null
  }

  extractTranslationFromAI(aiResponse, originalText) {
    if (!aiResponse) return null
    
    // Clean up AI response to extract just the translation
    let cleaned = aiResponse
      .replace(/^(translation|translate|result|answer):\s*/i, '')
      .replace(/^(the\s+)?(translated\s+)?text\s+is\s*/i, '')
      .replace(/^["']|["']$/g, '') // Remove quotes
      .trim()
    
    // If response is too long or contains explanations, return null
    if (cleaned.length > originalText.length * 3 || 
        cleaned.includes('translate') || 
        cleaned.includes('meaning')) {
      return null
    }
    
    return cleaned || null
  }

  async translateBulk(texts, fromLang, toLang) {
    console.log(`🔄 Bulk translating ${texts.length} texts from ${fromLang} to ${toLang}`)
    
    const results = await Promise.all(
      texts.map(text => this.translateText(text, fromLang, toLang))
    )
    
    console.log(`✅ Bulk translation completed: ${results.filter(r => r).length}/${texts.length} successful`)
    
    return results
  }

  getSupportedLanguages() {
    return [
      { code: 'eng', name: 'English', nativeName: 'English' },
      { code: 'lug', name: 'Luganda', nativeName: 'Luganda' },
      { code: 'ach', name: 'Acholi', nativeName: 'Acholi' },
      { code: 'luo', name: 'Luo', nativeName: 'Dholuo' },
      { code: 'teo', name: 'Ateso', nativeName: 'Ateso' },
      { code: 'nyn', name: 'Runyankole', nativeName: 'Runyankole' },
      { code: 'rny', name: 'Runyoro', nativeName: 'Runyoro' },
      { code: 'sog', name: 'Soga', nativeName: 'Lusoga' },
      { code: 'gwe', name: 'Gwere', nativeName: 'Lugwere' },
      { code: 'xog', name: 'Soga-Gwere', nativeName: 'Lusoga-Lugwere' }
    ]
  }

  getTranslationStats() {
    return {
      cacheSize: this.translationCache.size,
      supportedLanguages: this.supportedLanguages.length,
      initialized: this.initialized,
      hasAI: !!this.hf,
      hasDataset: !!this.dataset
    }
  }

  clearCache() {
    this.translationCache.clear()
    console.log('🗑️ Translation cache cleared')
  }
}

// Create global instance
export const ugandanTranslations = new UgandanTranslationEngine()
