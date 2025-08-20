// Authentication Component for Climate Companion
import { climateInference } from '../utils/climate-inference.js'

export class AuthComponent {
  constructor() {
    this.container = null
    this.currentLanguage = 'en'
    this.currentView = 'login' // 'login' or 'signup'
    this.onAuthSuccess = null
    this.inferenceEngine = climateInference
    this.nameCleaningCache = new Map()
  }

  async init(container, onAuthSuccess) {
    this.container = container
    this.onAuthSuccess = onAuthSuccess
    
    // Store instance reference for global functions
    container._authInstance = this
    
    // Initialize AI inference engine for name cleaning
    if (!this.inferenceEngine.initialized) {
      console.log('🧠 Initializing AI inference for name cleaning...')
      try {
        await this.inferenceEngine.initialize()
        console.log('✅ AI inference ready for interactive form assistance')
      } catch (error) {
        console.warn('⚠️ AI inference not available, using fallback name cleaning')
      }
    }
    
    this.render()
    this.setupEventListeners()
  }

  render() {
    this.container.innerHTML = `
      <div class="auth-container">
        <div class="auth-card">
          <div class="auth-header">
            <h2 class="auth-title" data-i18n="auth.title">Welcome to Climate Companion</h2>
            <p class="auth-subtitle" data-i18n="auth.subtitle">
              Track your carbon footprint and join the climate action community
            </p>
          </div>

          <div class="auth-tabs">
            <button 
              type="button" 
              class="auth-tab ${this.currentView === 'login' ? 'active' : ''}" 
              data-tab="login"
              data-i18n="auth.login.tab"
            >
              Login
            </button>
            <button 
              type="button" 
              class="auth-tab ${this.currentView === 'signup' ? 'active' : ''}" 
              data-tab="signup"
              data-i18n="auth.signup.tab"
            >
              Sign Up
            </button>
          </div>

          <div class="auth-content">
            ${this.currentView === 'login' ? this.renderLoginForm() : this.renderSignupForm()}
          </div>

          <div class="auth-footer">
            <p class="auth-note" data-i18n="auth.note">
              🌱 Your data is stored locally and securely on your device
            </p>
          </div>
        </div>
      </div>
    `
    this.addAuthStyles()
  }

  renderLoginForm() {
    return `
      <form id="login-form" class="auth-form">
        <div class="form-group">
          <label for="login-username" class="form-label" data-i18n="auth.login.username">
            Username or Email
          </label>
          <input 
            type="text" 
            id="login-username" 
            name="username" 
            class="form-input"
            required
            autocomplete="username"
            placeholder="Enter your username or email"
          >
        </div>

        <div class="form-group">
          <label for="login-password" class="form-label" data-i18n="auth.login.password">
            Password
          </label>
          <input 
            type="password" 
            id="login-password" 
            name="password" 
            class="form-input"
            required
            autocomplete="current-password"
            placeholder="Enter your password"
          >
        </div>

        <div class="form-actions">
          <button type="submit" class="auth-btn primary" data-i18n="auth.login.submit">
            <span class="btn-icon">🔑</span>
            Login
          </button>
        </div>

        <div class="auth-links">
          <p class="switch-form">
            <span data-i18n="auth.login.no_account">Don't have an account?</span>
            <button type="button" class="link-btn" data-tab="signup" data-i18n="auth.signup.link">
              Sign up here
            </button>
          </p>
        </div>
      </form>
    `
  }

  renderSignupForm() {
    return `
      <form id="signup-form" class="auth-form">
        <div class="form-grid">
          <div class="form-group">
            <label for="signup-username" class="form-label" data-i18n="auth.signup.username">
              Username <span class="required">*</span>
            </label>
            <input 
              type="text" 
              id="signup-username" 
              name="username" 
              class="form-input"
              required
              autocomplete="username"
              placeholder="Choose a username"
              pattern="[a-zA-Z0-9_]{3,20}"
              title="3-20 characters, letters, numbers, and underscores only"
            >
          </div>

          <div class="form-group">
            <label for="signup-email" class="form-label" data-i18n="auth.signup.email">
              Email or Phone <span class="required">*</span>
            </label>
            <input 
              type="text" 
              id="signup-email" 
              name="email" 
              class="form-input"
              required
              placeholder="email@example.com or +256700000000"
            >
          </div>
        </div>

        <div class="form-grid">
          <div class="form-group">
            <label for="signup-firstname" class="form-label" data-i18n="auth.signup.firstname">
              First Name <span class="required">*</span>
            </label>
            <input 
              type="text" 
              id="signup-firstname" 
              name="firstName" 
              class="form-input ai-enhanced-input"
              required
              autocomplete="given-name"
              placeholder="Your first name"
              data-ai-field="firstName"
            >
            <div id="firstname-ai-tip" class="ai-field-tip" style="display: none;">
              <span class="tip-icon">🤖</span>
              <span class="tip-text"></span>
            </div>
            <div id="firstname-suggestion" class="name-suggestion" style="display: none;">
              <span class="suggestion-label">Did you mean:</span>
              <button type="button" class="suggestion-button" onclick="acceptNameSuggestion()"></button>
              <button type="button" class="dismiss-suggestion" onclick="dismissNameSuggestion()">×</button>
            </div>
          </div>

          <div class="form-group">
            <label for="signup-lastname" class="form-label" data-i18n="auth.signup.lastname">
              Last Name <span class="required">*</span>
            </label>
            <input 
              type="text" 
              id="signup-lastname" 
              name="lastName" 
              class="form-input ai-enhanced-input"
              required
              autocomplete="family-name"
              placeholder="Your last name"
              data-ai-field="lastName"
            >
            <div id="lastname-ai-tip" class="ai-field-tip" style="display: none;">
              <span class="tip-icon">🤖</span>
              <span class="tip-text"></span>
            </div>
            <div id="lastname-suggestion" class="name-suggestion" style="display: none;">
              <span class="suggestion-label">Did you mean:</span>
              <button type="button" class="suggestion-button" onclick="acceptLastNameSuggestion()"></button>
              <button type="button" class="dismiss-suggestion" onclick="dismissLastNameSuggestion()">×</button>
            </div>
          </div>
        </div>

        <div class="form-grid">
          <div class="form-group">
            <label for="signup-country" class="form-label" data-i18n="auth.signup.country">
              Country <span class="required">*</span>
            </label>
            <select id="signup-country" name="country" class="form-select" required>
              <option value="">Select your country</option>
              <option value="UG" selected>Uganda</option>
              <option value="KE">Kenya</option>
              <option value="TZ">Tanzania</option>
              <option value="RW">Rwanda</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div class="form-group">
            <label for="signup-district" class="form-label" data-i18n="auth.signup.district">
              District/Region <span class="required">*</span>
            </label>
            <select id="signup-district" name="district" class="form-select" required>
              <option value="">Select your district</option>
              <option value="kampala">Kampala</option>
              <option value="mukono">Mukono</option>
              <option value="lira">Lira</option>
              <option value="kapchorwa">Kapchorwa</option>
              <option value="jinja">Jinja</option>
              <option value="mbarara">Mbarara</option>
              <option value="gulu">Gulu</option>
              <option value="fort-portal">Fort Portal</option>
              <option value="other">Other</option>
            </select>
          </div>
        </div>

        <div class="form-group">
          <label for="signup-password" class="form-label" data-i18n="auth.signup.password">
            Password <span class="required">*</span>
          </label>
          <input 
            type="password" 
            id="signup-password" 
            name="password" 
            class="form-input"
            required
            autocomplete="new-password"
            placeholder="Create a strong password"
            minlength="6"
          >
          <small class="form-help" data-i18n="auth.signup.password_help">
            Minimum 6 characters
          </small>
        </div>

        <div class="form-group">
          <label for="signup-confirm-password" class="form-label" data-i18n="auth.signup.confirm_password">
            Confirm Password <span class="required">*</span>
          </label>
          <input 
            type="password" 
            id="signup-confirm-password" 
            name="confirmPassword" 
            class="form-input"
            required
            autocomplete="new-password"
            placeholder="Confirm your password"
          >
        </div>

        <div class="form-group">
          <label class="checkbox-label">
            <input type="checkbox" name="agreeTerms" required>
            <span class="checkbox-text" data-i18n="auth.signup.agree_terms">
              I agree to the Terms of Service and Privacy Policy
            </span>
          </label>
        </div>

        <div class="form-actions">
          <button type="submit" class="auth-btn primary" data-i18n="auth.signup.submit">
            <span class="btn-icon">🌱</span>
            Create Account
          </button>
        </div>

        <div class="auth-links">
          <p class="switch-form">
            <span data-i18n="auth.signup.have_account">Already have an account?</span>
            <button type="button" class="link-btn" data-tab="login" data-i18n="auth.login.link">
              Login here
            </button>
          </p>
        </div>
      </form>
    `
  }

  addAuthStyles() {
    const styles = `
      <style>
        .auth-container {
          display: flex;
          justify-content: center;
          align-items: flex-start;
          min-height: 60vh;
          padding: 1rem;
        }

        .auth-card {
          background: var(--white);
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-lg);
          padding: 1.5rem;
          width: 100%;
          max-width: 600px;
          border: 1px solid #e5e7eb;
        }

        .auth-header {
          text-align: center;
          margin-bottom: 1.5rem;
        }

        .auth-title {
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--primary-green);
          margin-bottom: 0.5rem;
        }

        .auth-subtitle {
          color: var(--text-secondary);
          font-size: 0.9rem;
        }

        .auth-tabs {
          display: flex;
          border-bottom: 2px solid #e5e7eb;
          margin-bottom: 2rem;
        }

        .auth-tab {
          flex: 1;
          padding: 0.75rem 1rem;
          border: none;
          background: transparent;
          color: var(--text-secondary);
          font-weight: 500;
          cursor: pointer;
          transition: var(--transition);
          border-bottom: 2px solid transparent;
        }

        .auth-tab.active {
          color: var(--primary-green);
          border-bottom-color: var(--primary-green);
        }

        .auth-tab:hover {
          color: var(--primary-green);
        }

        .auth-form {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .form-grid {
          display: grid;
          gap: 1rem;
          grid-template-columns: 1fr;
        }

        @media (min-width: 640px) {
          .form-grid {
            grid-template-columns: 1fr 1fr;
          }
        }

        .form-group {
          display: flex;
          flex-direction: column;
        }

        .form-label {
          font-weight: 500;
          color: var(--text-primary);
          margin-bottom: 0.25rem;
          font-size: 0.8rem;
        }

        .required {
          color: #ef4444;
        }

        .form-input,
        .form-select {
          padding: 0.75rem;
          border: 1px solid #d1d5db;
          border-radius: var(--radius-md);
          font-size: 1rem;
          transition: var(--transition);
          background: var(--white);
        }

        .form-input:focus,
        .form-select:focus {
          border-color: var(--primary-green);
          box-shadow: 0 0 0 3px rgb(45 90 39 / 0.1);
          outline: none;
        }

        .form-help {
          color: var(--text-secondary);
          font-size: 0.75rem;
          margin-top: 0.25rem;
        }

        .checkbox-label {
          display: flex;
          align-items: flex-start;
          gap: 0.5rem;
          cursor: pointer;
          font-size: 0.875rem;
        }

        .checkbox-label input[type="checkbox"] {
          margin-top: 0.125rem;
        }

        .checkbox-text {
          color: var(--text-secondary);
        }

        .form-actions {
          margin-top: 1rem;
        }

        .auth-btn {
          width: 100%;
          padding: 0.875rem 1.5rem;
          border-radius: var(--radius-md);
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          transition: var(--transition);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          border: none;
        }

        .auth-btn.primary {
          background: linear-gradient(135deg, var(--primary-green), var(--light-green));
          color: var(--white);
        }

        .auth-btn.primary:hover {
          transform: translateY(-1px);
          box-shadow: var(--shadow-lg);
        }

        .auth-links {
          text-align: center;
          margin-top: 1.5rem;
        }

        .switch-form {
          color: var(--text-secondary);
          font-size: 0.875rem;
        }

        .link-btn {
          background: none;
          border: none;
          color: var(--primary-green);
          cursor: pointer;
          text-decoration: underline;
          font-size: inherit;
        }

        .link-btn:hover {
          color: var(--light-green);
        }

        .auth-footer {
          text-align: center;
          margin-top: 2rem;
        }

        .auth-note {
          color: var(--text-secondary);
          font-size: 0.75rem;
          font-style: italic;
        }

        .auth-error {
          background: #fef2f2;
          border: 1px solid #fecaca;
          color: #dc2626;
          padding: 0.75rem;
          border-radius: var(--radius-md);
          margin-bottom: 1rem;
          font-size: 0.875rem;
        }

        .auth-success {
          background: #f0fdf4;
          border: 1px solid #bbf7d0;
          color: #166534;
          padding: 0.75rem;
          border-radius: var(--radius-md);
          margin-bottom: 1rem;
          font-size: 0.875rem;
        }

        /* AI-Enhanced Input Styling */
        .ai-enhanced-input {
          position: relative;
        }

        .ai-enhanced-input:focus {
          border-color: var(--primary-green);
          box-shadow: 0 0 0 3px rgba(45, 90, 39, 0.1);
        }

        .ai-field-tip {
          display: flex;
          align-items: center;
          gap: 8px;
          background: linear-gradient(135deg, #e8f5e8, #f0f8f0);
          border: 1px solid var(--primary-green);
          border-radius: 8px;
          padding: 10px 12px;
          margin-top: 8px;
          font-size: 0.875rem;
          color: var(--primary-green);
          animation: slideDown 0.3s ease;
        }

        .ai-field-tip .tip-icon {
          font-size: 1.1em;
        }

        .ai-field-tip .tip-text {
          flex: 1;
          font-weight: 500;
        }

        .name-suggestion {
          display: flex;
          align-items: center;
          gap: 10px;
          background: #fff3cd;
          border: 1px solid #ffc107;
          border-radius: 8px;
          padding: 10px 12px;
          margin-top: 8px;
          font-size: 0.875rem;
          animation: slideDown 0.3s ease;
        }

        .suggestion-label {
          color: #856404;
          font-weight: 500;
        }

        .suggestion-button {
          background: var(--primary-green);
          color: white;
          border: none;
          padding: 4px 12px;
          border-radius: 6px;
          font-size: 0.875rem;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .suggestion-button:hover {
          background: var(--dark-green);
          transform: translateY(-1px);
        }

        .dismiss-suggestion {
          background: #6c757d;
          color: white;
          border: none;
          width: 24px;
          height: 24px;
          border-radius: 50%;
          font-size: 14px;
          font-weight: bold;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s ease;
        }

        .dismiss-suggestion:hover {
          background: #495057;
        }

        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .ai-processing {
          border-color: #ffc107;
          background: #fff9e6;
        }

        .ai-success {
          border-color: var(--primary-green);
          background: #f0fdf4;
        }
      </style>
    `
    
    if (!document.querySelector('#auth-styles')) {
      const styleElement = document.createElement('div')
      styleElement.id = 'auth-styles'
      styleElement.innerHTML = styles
      document.head.appendChild(styleElement)
    }
  }

  setupEventListeners() {
    // Tab switching
    const tabs = this.container.querySelectorAll('.auth-tab, .link-btn')
    tabs.forEach(tab => {
      tab.addEventListener('click', (e) => {
        const targetTab = e.target.getAttribute('data-tab')
        if (targetTab && targetTab !== this.currentView) {
          this.currentView = targetTab
          this.render()
          this.setupEventListeners()
        }
      })
    })

    // AI-Enhanced Name Input Listeners
    this.setupAINameValidation()

    // Form submissions
    const loginForm = this.container.querySelector('#login-form')
    const signupForm = this.container.querySelector('#signup-form')

    if (loginForm) {
      loginForm.addEventListener('submit', (e) => {
        e.preventDefault()
        this.handleLogin(e.target)
      })
    }

    if (signupForm) {
      signupForm.addEventListener('submit', (e) => {
        e.preventDefault()
        this.handleSignup(e.target)
      })

      // Password confirmation validation
      const password = signupForm.querySelector('#signup-password')
      const confirmPassword = signupForm.querySelector('#signup-confirm-password')
      
      confirmPassword.addEventListener('input', () => {
        if (confirmPassword.value && password.value !== confirmPassword.value) {
          confirmPassword.setCustomValidity('Passwords do not match')
        } else {
          confirmPassword.setCustomValidity('')
        }
      })
    }
  }

  handleLogin(form) {
    const formData = new FormData(form)
    const credentials = Object.fromEntries(formData.entries())

    // Get stored users
    const users = JSON.parse(localStorage.getItem('climate-companion-users') || '[]')
    
    // Find user
    const user = users.find(u => 
      (u.username === credentials.username || u.email === credentials.username) &&
      u.password === credentials.password
    )

    if (user) {
      // Store current session
      localStorage.setItem('climate-companion-current-user', JSON.stringify({
        ...user,
        password: undefined, // Don't store password in session
        loginTime: new Date().toISOString()
      }))

      this.showMessage('Login successful! Welcome back.', 'success')
      
      setTimeout(() => {
        if (this.onAuthSuccess) {
          this.onAuthSuccess(user)
        }
      }, 1000)
    } else {
      this.showMessage('Invalid username/email or password. Please try again.', 'error')
    }
  }

  setupAINameValidation() {
    const firstNameInput = this.container.querySelector('#signup-firstname')
    const lastNameInput = this.container.querySelector('#signup-lastname')
    
    if (firstNameInput) {
      console.log('🧠 Setting up AI-powered firstname validation')
      
      let debounceTimer
      
      firstNameInput.addEventListener('input', (e) => {
        clearTimeout(debounceTimer)
        debounceTimer = setTimeout(() => {
          this.processNameInput(e.target, 'firstName')
        }, 500)
      })
      
      firstNameInput.addEventListener('blur', (e) => {
        this.finalizeNameInput(e.target, 'firstName')
      })
    }
    
    if (lastNameInput) {
      console.log('🧠 Setting up AI-powered lastname validation')
      
      let debounceTimer
      
      lastNameInput.addEventListener('input', (e) => {
        clearTimeout(debounceTimer)
        debounceTimer = setTimeout(() => {
          this.processNameInput(e.target, 'lastName')
        }, 500)
      })
      
      lastNameInput.addEventListener('blur', (e) => {
        this.finalizeNameInput(e.target, 'lastName')
      })
    }
  }

  async processNameInput(inputElement, fieldType) {
    const rawValue = inputElement.value.trim()
    
    if (!rawValue || rawValue.length < 2) {
      this.clearNameSuggestions(fieldType)
      return
    }
    
    console.log(`🔍 Processing ${fieldType} input: "${rawValue}"`)
    
    try {
      // First check cache
      const cacheKey = `${fieldType}:${rawValue.toLowerCase()}`
      if (this.nameCleaningCache.has(cacheKey)) {
        const cached = this.nameCleaningCache.get(cacheKey)
        this.handleNameProcessingResult(inputElement, fieldType, cached)
        return
      }
      
      // Use AI inference to clean the name
      const cleanedName = await this.cleanNameWithAI(rawValue, fieldType)
      
      // Cache the result
      this.nameCleaningCache.set(cacheKey, cleanedName)
      
      this.handleNameProcessingResult(inputElement, fieldType, cleanedName)
      
    } catch (error) {
      console.warn('⚠️ AI name cleaning failed, using fallback:', error)
      const fallbackCleaned = this.cleanNameFallback(rawValue)
      this.handleNameProcessingResult(inputElement, fieldType, fallbackCleaned)
    }
  }

  async cleanNameWithAI(rawInput, fieldType) {
    if (!this.inferenceEngine.initialized) {
      return this.cleanNameFallback(rawInput)
    }
    
    const context = `Clean and extract the ${fieldType === 'firstName' ? 'first name' : 'last name'} from user input: "${rawInput}". 
    
    Common patterns to handle:
    - "My name is John" → "John"
    - "I am called Mary" → "Mary"
    - "Call me Mike" → "Mike"
    - "My first name is Sarah" → "Sarah"
    - "The name is David" → "David"
    - "John Smith" → "John" (for firstName) or "Smith" (for lastName)
    
    Return only the clean name, no explanations.`
    
    try {
      const response = await this.inferenceEngine.getClimateAdvice(context, { 
        type: 'name_cleaning',
        field: fieldType,
        rawInput: rawInput
      })
      
      let cleanedName = response.advice || rawInput
      
      // Extract the actual name from AI response
      cleanedName = this.extractNameFromAIResponse(cleanedName, rawInput)
      
      console.log(`🤖 AI cleaned "${rawInput}" → "${cleanedName}"`)
      
      return {
        original: rawInput,
        cleaned: cleanedName,
        confidence: response.confidence || 0.8,
        source: 'ai'
      }
      
    } catch (error) {
      console.warn('AI name cleaning error:', error)
      return this.cleanNameFallback(rawInput)
    }
  }

  extractNameFromAIResponse(aiResponse, originalInput) {
    // Remove common response patterns from AI
    let cleaned = aiResponse
      .replace(/^(the\s+)?(clean|cleaned|extracted)\s+(name\s+)?is\s+/i, '')
      .replace(/^(result|answer|output):\s*/i, '')
      .replace(/['"]/g, '') // Remove quotes
      .trim()
    
    // If AI response is too long or contains explanations, use fallback
    if (cleaned.length > 50 || cleaned.includes(' is ') || cleaned.includes(' the ')) {
      return this.cleanNameFallback(originalInput).cleaned
    }
    
    return cleaned || originalInput
  }

  cleanNameFallback(rawInput) {
    console.log(`📋 Using fallback name cleaning for: "${rawInput}"`)
    
    let cleaned = rawInput.trim()
    
    // Remove common prefixes
    const prefixPatterns = [
      /^(my\s+name\s+is\s+)/i,
      /^(i\s+am\s+(called\s+)?)/i,
      /^(call\s+me\s+)/i,
      /^(my\s+(first|last)\s+name\s+is\s+)/i,
      /^(the\s+name\s+is\s+)/i,
      /^(name:\s*)/i,
      /^(it\s+is\s+)/i
    ]
    
    prefixPatterns.forEach(pattern => {
      cleaned = cleaned.replace(pattern, '')
    })
    
    // Split by space and take first word for firstName, last for lastName
    const words = cleaned.split(/\s+/).filter(word => word.length > 0)
    
    if (words.length > 1) {
      // For compound names, take the first meaningful word
      cleaned = words.find(word => 
        word.length >= 2 && 
        /^[a-zA-Z]/.test(word) &&
        !['the', 'is', 'am', 'called', 'me'].includes(word.toLowerCase())
      ) || words[0]
    } else {
      cleaned = words[0] || rawInput
    }
    
    // Capitalize first letter
    cleaned = cleaned.charAt(0).toUpperCase() + cleaned.slice(1).toLowerCase()
    
    return {
      original: rawInput,
      cleaned: cleaned,
      confidence: 0.7,
      source: 'fallback'
    }
  }

  handleNameProcessingResult(inputElement, fieldType, result) {
    const original = result.original
    const cleaned = result.cleaned
    
    // If the cleaned name is different and looks valid, show suggestion
    if (cleaned !== original && cleaned.length >= 2 && /^[a-zA-Z]/.test(cleaned)) {
      this.showNameSuggestion(fieldType, cleaned, original)
      this.showAITip(fieldType, `AI detected extra text. Suggested: "${cleaned}"`)
    } else if (result.source === 'ai' && result.confidence > 0.9) {
      this.showAITip(fieldType, `✅ Name looks good!`)
    } else {
      this.clearNameSuggestions(fieldType)
    }
  }

  showNameSuggestion(fieldType, suggestedName, originalInput) {
    const suggestionId = fieldType === 'firstName' ? 'firstname-suggestion' : 'lastname-suggestion'
    const suggestionElement = this.container.querySelector(`#${suggestionId}`)
    
    if (suggestionElement) {
      const button = suggestionElement.querySelector('.suggestion-button')
      button.textContent = suggestedName
      button.onclick = () => this.acceptNameSuggestion(fieldType, suggestedName)
      
      suggestionElement.style.display = 'flex'
      
      console.log(`💡 Showing name suggestion: "${originalInput}" → "${suggestedName}"`)
    }
  }

  showAITip(fieldType, message) {
    const tipId = fieldType === 'firstName' ? 'firstname-ai-tip' : 'lastname-ai-tip'
    const tipElement = this.container.querySelector(`#${tipId}`)
    
    if (tipElement) {
      tipElement.querySelector('.tip-text').textContent = message
      tipElement.style.display = 'flex'
      
      // Auto-hide positive tips after 3 seconds
      if (message.includes('✅')) {
        setTimeout(() => {
          tipElement.style.display = 'none'
        }, 3000)
      }
    }
  }

  acceptNameSuggestion(fieldType, suggestedName) {
    const inputId = fieldType === 'firstName' ? 'signup-firstname' : 'signup-lastname'
    const inputElement = this.container.querySelector(`#${inputId}`)
    
    if (inputElement) {
      inputElement.value = suggestedName
      this.clearNameSuggestions(fieldType)
      this.showAITip(fieldType, `✅ Name updated to "${suggestedName}"`)
      
      console.log(`✅ User accepted name suggestion: "${suggestedName}"`)
    }
  }

  clearNameSuggestions(fieldType) {
    const suggestionId = fieldType === 'firstName' ? 'firstname-suggestion' : 'lastname-suggestion'
    const tipId = fieldType === 'firstName' ? 'firstname-ai-tip' : 'lastname-ai-tip'
    
    const suggestionElement = this.container.querySelector(`#${suggestionId}`)
    const tipElement = this.container.querySelector(`#${tipId}`)
    
    if (suggestionElement) suggestionElement.style.display = 'none'
    if (tipElement) tipElement.style.display = 'none'
  }

  finalizeNameInput(inputElement, fieldType) {
    // Final validation when user leaves the field
    const value = inputElement.value.trim()
    
    if (value && /^[a-zA-Z\s\-'\.]+$/.test(value)) {
      this.showAITip(fieldType, `✅ Valid ${fieldType}`)
    } else if (value) {
      this.showAITip(fieldType, `⚠️ Names should only contain letters`)
    }
  }

  handleSignup(form) {
    const formData = new FormData(form)
    const userData = Object.fromEntries(formData.entries())

    // AI-enhanced name cleaning before validation
    console.log('🧠 Applying final AI name cleaning before signup')
    
    // Clean names one final time
    if (userData.firstName) {
      const cleanedFirst = this.cleanNameFallback(userData.firstName)
      userData.firstName = cleanedFirst.cleaned
      console.log(`✨ Final firstName: "${cleanedFirst.original}" → "${cleanedFirst.cleaned}"`)
    }
    
    if (userData.lastName) {
      const cleanedLast = this.cleanNameFallback(userData.lastName)
      userData.lastName = cleanedLast.cleaned
      console.log(`✨ Final lastName: "${cleanedLast.original}" → "${cleanedLast.cleaned}"`)
    }

    // Validate passwords match
    if (userData.password !== userData.confirmPassword) {
      this.showMessage('Passwords do not match.', 'error')
      return
    }

    // Get existing users
    const users = JSON.parse(localStorage.getItem('climate-companion-users') || '[]')

    // Check if username or email already exists
    const existingUser = users.find(u => 
      u.username === userData.username || u.email === userData.email
    )

    if (existingUser) {
      this.showMessage('Username or email already exists. Please choose another.', 'error')
      return
    }

    // Create new user
    const newUser = {
      id: Date.now().toString(),
      username: userData.username,
      email: userData.email,
      firstName: userData.firstName,
      lastName: userData.lastName,
      country: userData.country,
      district: userData.district,
      password: userData.password, // In real app, this would be hashed
      createdAt: new Date().toISOString(),
      lastLogin: new Date().toISOString()
    }

    // Save user
    users.push(newUser)
    localStorage.setItem('climate-companion-users', JSON.stringify(users))

    // Store current session
    localStorage.setItem('climate-companion-current-user', JSON.stringify({
      ...newUser,
      password: undefined,
      loginTime: new Date().toISOString()
    }))

    this.showMessage('Account created successfully! Welcome to Climate Companion.', 'success')
    
    setTimeout(() => {
      if (this.onAuthSuccess) {
        this.onAuthSuccess(newUser)
      }
    }, 1000)
  }

  showMessage(message, type = 'info') {
    // Remove existing messages
    const existingMessage = this.container.querySelector('.auth-error, .auth-success')
    if (existingMessage) {
      existingMessage.remove()
    }

    // Create new message
    const messageEl = document.createElement('div')
    messageEl.className = type === 'error' ? 'auth-error' : 'auth-success'
    messageEl.textContent = message

    // Insert at the beginning of auth-content
    const authContent = this.container.querySelector('.auth-content')
    authContent.insertBefore(messageEl, authContent.firstChild)

    // Auto-remove after 5 seconds
    setTimeout(() => {
      if (messageEl.parentNode) {
        messageEl.remove()
      }
    }, 5000)
  }

  updateLanguage(langCode) {
    this.currentLanguage = langCode
    // Language updates are handled by the main app
  }

  // Check if user is already logged in
  static isAuthenticated() {
    const currentUser = localStorage.getItem('climate-companion-current-user')
    return currentUser !== null
  }

  // Get current user data
  static getCurrentUser() {
    const currentUser = localStorage.getItem('climate-companion-current-user')
    return currentUser ? JSON.parse(currentUser) : null
  }

  // Logout user
  static logout() {
    localStorage.removeItem('climate-companion-current-user')
  }
}

// Global functions for inline button handlers
window.acceptNameSuggestion = function() {
  // Find the active auth component instance
  const authContainer = document.querySelector('.auth-container')
  if (authContainer && authContainer._authInstance) {
    authContainer._authInstance.acceptNameSuggestion('firstName', 
      authContainer.querySelector('#firstname-suggestion .suggestion-button').textContent)
  }
}

window.acceptLastNameSuggestion = function() {
  const authContainer = document.querySelector('.auth-container')
  if (authContainer && authContainer._authInstance) {
    authContainer._authInstance.acceptNameSuggestion('lastName', 
      authContainer.querySelector('#lastname-suggestion .suggestion-button').textContent)
  }
}

window.dismissNameSuggestion = function() {
  const authContainer = document.querySelector('.auth-container')
  if (authContainer && authContainer._authInstance) {
    authContainer._authInstance.clearNameSuggestions('firstName')
  }
}

window.dismissLastNameSuggestion = function() {
  const authContainer = document.querySelector('.auth-container')
  if (authContainer && authContainer._authInstance) {
    authContainer._authInstance.clearNameSuggestions('lastName')
  }
}
