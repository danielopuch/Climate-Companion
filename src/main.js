// Climate Companion - Main Application
import './style.css'
import { LanguageManager } from './utils/language.js'
import { NavigationManager } from './utils/navigation.js'
import { CarbonCalculator } from './components/calculator.js'
import { Dashboard } from './components/dashboard.js'
import { Community } from './components/community.js'
import { AuthComponent } from './components/auth.js'
import { GreenAI } from './components/greenai.js'
import { FAQComponent } from './components/faq.js'

class ClimateCompanion {
  constructor() {
    this.languageManager = new LanguageManager()
    this.navigationManager = new NavigationManager()
    this.calculator = new CarbonCalculator()
    this.dashboard = new Dashboard()
    this.community = new Community()
    this.auth = new AuthComponent()
    this.greenAI = new GreenAI()
    this.faq = new FAQComponent()
    
    this.currentLanguage = 'en'
    this.currentUser = null
    this.init()
  }

  async init() {
    try {
      // Initialize test user for development
      this.initializeTestUser()
      
      // Check authentication status
      this.currentUser = AuthComponent.getCurrentUser()
      
      // Initialize language support
      await this.languageManager.init()
      
      // Set up navigation
      this.setupNavigation()
      
      // Set up language switching
      this.setupLanguageSelector()
      
      // Initialize components
      await this.initializeComponents()
      
      // Set up accessibility features
      this.setupAccessibility()
      
      // Set up PWA features
      this.setupPWA()
      
      // Set up welcome section and AI onboarding
      this.setupWelcomeSection()
      
      // Set up authentication
      this.setupAuthentication()
      
      console.log('Climate Companion initialized successfully')
      
      // Show test user info in development
      if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
        setTimeout(() => {
          this.showMessage('Test user available: dopuch / Admin123', 'info')
        }, 2000)
        
        // Add quick login button for development
        this.addDeveloperQuickLogin()
      }
    } catch (error) {
      console.error('Failed to initialize Climate Companion:', error)
      this.showErrorMessage('Failed to load application. Please refresh the page.')
    }
  }

  setupNavigation() {
    this.navigationManager.init()
    this.navigationManager.onTabChange((tabId) => {
      this.handleTabChange(tabId)
    })
  }

  setupLanguageSelector() {
    const languageBtn = document.getElementById('language-toggle')
    const languageMenu = document.getElementById('language-menu')
    const currentLanguageSpan = document.getElementById('current-language')
    const languageOptions = document.querySelectorAll('.language-option')

    // Toggle language menu
    languageBtn.addEventListener('click', () => {
      const isExpanded = languageBtn.getAttribute('aria-expanded') === 'true'
      languageBtn.setAttribute('aria-expanded', !isExpanded)
      languageMenu.setAttribute('aria-hidden', isExpanded)
    })

    // Handle language selection
    languageOptions.forEach(option => {
      option.addEventListener('click', async (e) => {
        const langCode = e.target.dataset.lang
        await this.changeLanguage(langCode)
        
        // Update UI
        languageOptions.forEach(opt => opt.classList.remove('active'))
        e.target.classList.add('active')
        currentLanguageSpan.textContent = e.target.textContent
        
        // Close menu
        languageBtn.setAttribute('aria-expanded', 'false')
        languageMenu.setAttribute('aria-hidden', 'true')
      })
    })

    // Close menu on outside click
    document.addEventListener('click', (e) => {
      if (!e.target.closest('.language-selector')) {
        languageBtn.setAttribute('aria-expanded', 'false')
        languageMenu.setAttribute('aria-hidden', 'true')
      }
    })

    // Keyboard navigation for menu
    languageOptions.forEach((option, index) => {
      option.addEventListener('keydown', (e) => {
        switch (e.key) {
          case 'ArrowDown':
            e.preventDefault()
            const nextOption = languageOptions[index + 1] || languageOptions[0]
            nextOption.focus()
            break
          case 'ArrowUp':
            e.preventDefault()
            const prevOption = languageOptions[index - 1] || languageOptions[languageOptions.length - 1]
            prevOption.focus()
            break
          case 'Escape':
            languageBtn.setAttribute('aria-expanded', 'false')
            languageMenu.setAttribute('aria-hidden', 'true')
            languageBtn.focus()
            break
        }
      })
    })
  }

  async changeLanguage(langCode) {
    try {
      this.currentLanguage = langCode
      await this.languageManager.setLanguage(langCode)
      this.updateUI()
      
      // Store language preference
      localStorage.setItem('climate-companion-language', langCode)
      
      // Update document language
      document.documentElement.lang = langCode
      
      console.log(`Language changed to: ${langCode}`)
    } catch (error) {
      console.error('Failed to change language:', error)
      this.showErrorMessage('Failed to change language. Please try again.')
    }
  }

  updateUI() {
    // Update all elements with data-i18n attributes
    const i18nElements = document.querySelectorAll('[data-i18n]')
    i18nElements.forEach(element => {
      const key = element.getAttribute('data-i18n')
      const translation = this.languageManager.t(key)
      
      if (translation) {
        if (element.tagName === 'INPUT' && element.type === 'placeholder') {
          element.placeholder = translation
        } else {
          element.textContent = translation
        }
      }
    })

    // Update component-specific content
    this.calculator.updateLanguage(this.currentLanguage)
    this.dashboard.updateLanguage(this.currentLanguage)
    this.community.updateLanguage(this.currentLanguage)
  }

  async initializeComponents() {
    // Initialize calculator (default view)
    await this.calculator.init(document.getElementById('calculator-content'))
    
    // Initialize other components
    await this.dashboard.init(document.getElementById('dashboard-content'))
    await this.community.init(document.getElementById('community-content'))
  }

  handleTabChange(tabId) {
    // Check authentication for protected tabs
    if (tabId === 'dashboard' && !this.currentUser) {
      this.showAuthRequired()
      return
    }

    // Handle tab-specific logic
    switch (tabId) {
      case 'calculator':
        this.calculator.onShow()
        break
      case 'dashboard':
        if (this.currentUser) {
          this.dashboard.onShow()
        }
        break
      case 'community':
        this.community.onShow()
        break
    }
  }

  setupAccessibility() {
    // Add keyboard navigation support
    document.addEventListener('keydown', (e) => {
      // Alt + 1,2,3 for quick navigation
      if (e.altKey && ['1', '2', '3'].includes(e.key)) {
        e.preventDefault()
        const tabIndex = parseInt(e.key) - 1
        const tabs = ['calculator', 'dashboard', 'community']
        if (tabs[tabIndex]) {
          this.navigationManager.switchToTab(tabs[tabIndex])
        }
      }
    })

    // Add focus management
    this.setupFocusManagement()
    
    // Add screen reader announcements
    this.setupScreenReaderSupport()
  }

  setupFocusManagement() {
    // Ensure focus is managed properly when switching tabs
    const tabButtons = document.querySelectorAll('.nav-tab')
    tabButtons.forEach(button => {
      button.addEventListener('click', () => {
        // Move focus to the content area after tab switch
        setTimeout(() => {
          const activePanel = document.querySelector('.content-panel:not([hidden])')
          if (activePanel) {
            const focusableElement = activePanel.querySelector('button, input, select, textarea, [tabindex]:not([tabindex="-1"])')
            if (focusableElement) {
              focusableElement.focus()
            }
          }
        }, 100)
      })
    })
  }

  setupScreenReaderSupport() {
    // Create a live region for announcements
    const liveRegion = document.createElement('div')
    liveRegion.setAttribute('aria-live', 'polite')
    liveRegion.setAttribute('aria-atomic', 'true')
    liveRegion.className = 'sr-only'
    liveRegion.style.cssText = 'position: absolute; left: -10000px; width: 1px; height: 1px; overflow: hidden;'
    document.body.appendChild(liveRegion)
    
    this.announceToScreenReader = (message) => {
      liveRegion.textContent = message
    }
  }

  setupPWA() {
    // Register service worker for offline functionality
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
          .then(registration => {
            console.log('SW registered: ', registration)
          })
          .catch(registrationError => {
            console.log('SW registration failed: ', registrationError)
          })
      })
    }

    // Handle app install prompt
    let deferredPrompt
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault()
      deferredPrompt = e
      this.showInstallPrompt()
    })
  }

  showInstallPrompt() {
    // Show a custom install prompt
    const installBanner = document.createElement('div')
    installBanner.className = 'install-banner'
    installBanner.innerHTML = `
      <p>Install Climate Companion for offline access</p>
      <button id="install-btn">Install</button>
      <button id="dismiss-install">Later</button>
    `
    document.body.appendChild(installBanner)

    document.getElementById('install-btn').addEventListener('click', async () => {
      if (deferredPrompt) {
        deferredPrompt.prompt()
        const { outcome } = await deferredPrompt.userChoice
        console.log(`User response to install prompt: ${outcome}`)
        deferredPrompt = null
      }
      installBanner.remove()
    })

    document.getElementById('dismiss-install').addEventListener('click', () => {
      installBanner.remove()
    })
  }

  setupAuthentication() {
    // Add logout functionality if user is logged in
    this.updateUserInterface()
    
    // Add logout button functionality
    const logoutBtn = document.getElementById('logout-btn')
    if (logoutBtn) {
      logoutBtn.addEventListener('click', () => {
        this.logout()
      })
    }

    // Listen for dashboard requests from calculator
    window.addEventListener('requestDashboard', (event) => {
      if (!this.currentUser) {
        // User not logged in, switch to dashboard tab which will show auth
        this.navigationManager.switchToTab('dashboard')
      } else {
        // User logged in, just switch to dashboard
        this.navigationManager.switchToTab('dashboard')
      }
    })
  }

  updateUserInterface() {
    // Update navigation based on authentication status
    const userInfo = document.getElementById('user-info')
    const dashboardTab = document.querySelector('[data-tab="dashboard"]')
    
    if (this.currentUser) {
      // Hide welcome section if user is logged in
      this.hideWelcomeSection()
      
      // Show user info and enable dashboard
      if (userInfo) {
        userInfo.innerHTML = `
          <div class="user-welcome">
            <span>Welcome, ${this.currentUser.firstName}!</span>
            <button id="logout-btn" class="logout-btn" title="Logout">
              🚪 Logout
            </button>
          </div>
        `
        userInfo.style.display = 'block'
      }
      
      if (dashboardTab) {
        dashboardTab.style.opacity = '1'
        dashboardTab.style.pointerEvents = 'auto'
        dashboardTab.title = 'View your dashboard'
      }
    } else {
      // Show welcome section for new users
      this.showWelcomeSection()
      
      // Hide user info and disable dashboard
      if (userInfo) {
        userInfo.style.display = 'none'
      }
      
      if (dashboardTab) {
        dashboardTab.style.opacity = '0.6'
        dashboardTab.style.pointerEvents = 'none'
        dashboardTab.title = 'Login required to access dashboard'
      }
    }
  }

  showAuthRequired() {
    // Replace dashboard content with authentication form
    const dashboardContent = document.getElementById('dashboard-content')
    if (dashboardContent) {
      this.auth.init(dashboardContent, (user) => {
        this.currentUser = user
        this.updateUserInterface()
        // Reinitialize dashboard with user data
        this.dashboard.init(dashboardContent)
        this.dashboard.onShow()
        this.languageManager.updateTranslations()
      })
      this.languageManager.updateTranslations()
    }
  }

  logout() {
    AuthComponent.logout()
    this.currentUser = null
    this.updateUserInterface()
    
    // If currently on dashboard, switch to calculator
    const currentTab = document.querySelector('.tab-btn.active')
    if (currentTab && currentTab.getAttribute('data-tab') === 'dashboard') {
      this.navigationManager.switchToTab('calculator')
    }
    
    // Show logout message
    this.showMessage('You have been logged out successfully.', 'info')
  }

  showMessage(message, type = 'info') {
    const messageDiv = document.createElement('div')
    messageDiv.className = `message message-${type}`
    messageDiv.textContent = message
    
    const styles = {
      info: 'background: var(--primary-green); color: white;',
      error: 'background: var(--error); color: white;',
      success: 'background: var(--success); color: white;'
    }
    
    messageDiv.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      ${styles[type] || styles.info}
      padding: 1rem;
      border-radius: 0.5rem;
      z-index: 1000;
      max-width: 300px;
      box-shadow: var(--shadow-lg);
    `
    
    document.body.appendChild(messageDiv)
    
    setTimeout(() => {
      messageDiv.remove()
    }, 4000)
  }

  showErrorMessage(message) {
    this.showMessage(message, 'error')
  }

  initializeTestUser() {
    // Check if test user already exists
    const users = JSON.parse(localStorage.getItem('climate-companion-users') || '[]')
    const testUserExists = users.find(u => u.username === 'dopuch')
    
    if (!testUserExists) {
      // Create test user with specified details
      const testUser = {
        id: 'test-user-' + Date.now(),
        username: 'dopuch',
        email: 'dopuch@climatecompanion.org',
        firstName: 'David',
        lastName: 'Opuch',
        country: 'UG',
        district: 'kampala',
        password: 'Admin123',
        createdAt: new Date().toISOString(),
        lastLogin: new Date().toISOString(),
        isTestUser: true
      }
      
      // Add test user to storage
      users.push(testUser)
      localStorage.setItem('climate-companion-users', JSON.stringify(users))
      
      // Also add some sample carbon footprint data for the test user
      const sampleResults = {
        score: 4.2,
        formData: {
          electricity: '150',
          cookingFuel: 'gas',
          transportMode: 'motorcycle',
          distance: '75',
          farmSize: '1.5',
          livestock: '3',
          wasteDisposal: 'composting'
        },
        timestamp: new Date().toISOString(),
        userId: testUser.id
      }
      
      localStorage.setItem('climate-companion-test-results', JSON.stringify(sampleResults))
      
      console.log('✅ Test user "dopuch" created successfully')
      console.log('🔑 Login credentials: dopuch / Admin123')
      console.log('📊 Sample carbon footprint data loaded: 4.2 tons CO₂/year')
    } else {
      console.log('ℹ️  Test user "dopuch" already exists')
      console.log('🔑 Login credentials: dopuch / Admin123')
    }
  }

  addDeveloperQuickLogin() {
    // Only show if not already logged in
    if (this.currentUser) return
    
    const quickLoginBtn = document.createElement('button')
    quickLoginBtn.innerHTML = '🔧 Quick Login (dopuch)'
    quickLoginBtn.style.cssText = `
      position: fixed;
      bottom: 20px;
      left: 20px;
      background: var(--warning);
      color: white;
      border: none;
      padding: 0.5rem 1rem;
      border-radius: var(--radius-md);
      font-size: 0.8rem;
      cursor: pointer;
      z-index: 1000;
      box-shadow: var(--shadow-lg);
      opacity: 0.8;
    `
    
    quickLoginBtn.addEventListener('click', () => {
      // Auto-login the test user
      const users = JSON.parse(localStorage.getItem('climate-companion-users') || '[]')
      const testUser = users.find(u => u.username === 'dopuch')
      
      if (testUser) {
        localStorage.setItem('climate-companion-current-user', JSON.stringify({
          ...testUser,
          password: undefined,
          loginTime: new Date().toISOString()
        }))
        
        this.currentUser = testUser
        this.updateUserInterface()
        this.showMessage('Logged in as dopuch!', 'success')
        quickLoginBtn.remove()
      }
    })
    
    document.body.appendChild(quickLoginBtn)
    
    // Auto-hide after 10 seconds
    setTimeout(() => {
      if (quickLoginBtn.parentNode) {
        quickLoginBtn.remove()
      }
    }, 10000)
  }

  setupWelcomeSection() {
    // Show welcome section if user is not logged in
    if (!this.currentUser) {
      this.showWelcomeSection()
    }

    // Set up welcome section event listeners
    const aiOnboardingBtn = document.getElementById('ai-onboarding-btn')
    const traditionalSignupBtn = document.getElementById('traditional-signup-btn')
    const continueWithoutAccountBtn = document.getElementById('continue-without-account')
    const showFAQBtn = document.getElementById('show-faq-btn')
    const faqBackBtn = document.getElementById('faq-back-btn')

    if (aiOnboardingBtn) {
      aiOnboardingBtn.addEventListener('click', () => {
        this.startAIOnboarding()
      })
    }

    if (traditionalSignupBtn) {
      traditionalSignupBtn.addEventListener('click', () => {
        this.startTraditionalSignup()
      })
    }

    if (continueWithoutAccountBtn) {
      continueWithoutAccountBtn.addEventListener('click', () => {
        this.continueWithoutAccount()
      })
    }

    if (showFAQBtn) {
      showFAQBtn.addEventListener('click', () => {
        this.showFAQSection()
      })
    }

    if (faqBackBtn) {
      faqBackBtn.addEventListener('click', () => {
        this.returnToWelcome()
      })
    }
  }

  showWelcomeSection() {
    const welcomeSection = document.getElementById('welcome-section')
    const mainNav = document.querySelector('.main-nav')
    const contentPanels = document.querySelector('.content-panels')

    if (welcomeSection && mainNav && contentPanels) {
      welcomeSection.style.display = 'block'
      mainNav.style.display = 'none'
      contentPanels.style.display = 'none'
    }
  }

  hideWelcomeSection() {
    const welcomeSection = document.getElementById('welcome-section')
    const mainNav = document.querySelector('.main-nav')
    const contentPanels = document.querySelector('.content-panels')

    if (welcomeSection && mainNav && contentPanels) {
      welcomeSection.style.display = 'none'
      mainNav.style.display = 'flex'
      contentPanels.style.display = 'block'
    }
  }

  async startAIOnboarding() {
    const aiOnboardingPanel = document.getElementById('ai-onboarding-panel')
    const welcomeSection = document.getElementById('welcome-section')

    if (aiOnboardingPanel && welcomeSection) {
      // Hide welcome section
      welcomeSection.style.display = 'none'
      
      // Show AI onboarding panel
      aiOnboardingPanel.style.display = 'block'

      // Initialize Green AI
      const aiContent = document.getElementById('ai-onboarding-content')
      await this.greenAI.init(aiContent, (userData) => {
        this.completeAIOnboarding(userData)
      })
    }
  }

  async completeAIOnboarding(userData) {
    try {
      // Create user account
      const user = {
        id: Date.now().toString(),
        username: userData.username,
        email: userData.email,
        firstName: userData.firstName,
        lastName: userData.lastName,
        country: userData.country,
        district: userData.district,
        carbonFootprint: userData.carbonData?.totalScore || 0,
        createdAt: new Date().toISOString(),
        onboardingCompleted: true,
        onboardingMethod: 'ai'
      }

      // Save user data
      localStorage.setItem('users', JSON.stringify([
        ...JSON.parse(localStorage.getItem('users') || '[]'),
        user
      ]))

      // Set current user
      localStorage.setItem('currentUser', JSON.stringify(user))
      this.currentUser = user

      // Hide AI onboarding panel
      const aiOnboardingPanel = document.getElementById('ai-onboarding-panel')
      if (aiOnboardingPanel) {
        aiOnboardingPanel.style.display = 'none'
      }

      // Show main app
      this.hideWelcomeSection()
      this.updateUserInterface()

      // Switch to dashboard to show results
      this.navigationManager.switchToTab('dashboard')

      // Show success message
      this.showMessage(`Welcome aboard, ${user.firstName}! Your account has been created successfully! 🎉`, 'success')
      
    } catch (error) {
      console.error('Error completing AI onboarding:', error)
      this.showMessage('Error creating account. Please try again.', 'error')
    }
  }

  startTraditionalSignup() {
    // Hide welcome section and show traditional auth
    this.hideWelcomeSection()
    this.navigationManager.switchToTab('dashboard')
  }

  continueWithoutAccount() {
    // Hide welcome section and continue to calculator
    this.hideWelcomeSection()
    this.navigationManager.switchToTab('calculator')
  }

  showFAQSection() {
    const welcomeSection = document.getElementById('welcome-section')
    const faqPanel = document.getElementById('faq-panel')

    if (welcomeSection && faqPanel) {
      // Hide welcome section
      welcomeSection.style.display = 'none'
      
      // Show FAQ panel
      faqPanel.style.display = 'block'

      // Initialize FAQ component
      const faqContent = document.getElementById('faq-content')
      if (faqContent) {
        this.faq.init(faqContent)
      }
    }
  }

  returnToWelcome() {
    const welcomeSection = document.getElementById('welcome-section')
    const faqPanel = document.getElementById('faq-panel')

    if (welcomeSection && faqPanel) {
      // Hide FAQ panel
      faqPanel.style.display = 'none'
      
      // Show welcome section
      welcomeSection.style.display = 'block'
    }
  }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  new ClimateCompanion()
})

// Export for potential use in other modules
export default ClimateCompanion
