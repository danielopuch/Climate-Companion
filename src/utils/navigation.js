// Navigation Manager for Climate Companion
export class NavigationManager {
  constructor() {
    this.currentTab = 'calculator'
    this.tabs = ['calculator', 'dashboard', 'community']
    this.tabChangeCallbacks = []
  }

  init() {
    this.setupTabNavigation()
    this.setupKeyboardNavigation()
  }

  setupTabNavigation() {
    const tabButtons = document.querySelectorAll('.nav-tab')
    
    tabButtons.forEach(button => {
      button.addEventListener('click', (e) => {
        const tabId = e.currentTarget.dataset.panel
        this.switchToTab(tabId)
      })
    })
  }

  setupKeyboardNavigation() {
    const tabButtons = document.querySelectorAll('.nav-tab')
    
    tabButtons.forEach((button, index) => {
      button.addEventListener('keydown', (e) => {
        let targetIndex = index

        switch (e.key) {
          case 'ArrowLeft':
            e.preventDefault()
            targetIndex = index > 0 ? index - 1 : tabButtons.length - 1
            break
          case 'ArrowRight':
            e.preventDefault()
            targetIndex = index < tabButtons.length - 1 ? index + 1 : 0
            break
          case 'Home':
            e.preventDefault()
            targetIndex = 0
            break
          case 'End':
            e.preventDefault()
            targetIndex = tabButtons.length - 1
            break
          case 'Enter':
          case ' ':
            e.preventDefault()
            const tabId = button.dataset.panel
            this.switchToTab(tabId)
            return
          default:
            return
        }

        tabButtons[targetIndex].focus()
      })
    })
  }

  switchToTab(tabId) {
    if (!this.tabs.includes(tabId)) {
      console.warn(`Invalid tab ID: ${tabId}`)
      return
    }

    // Update tab buttons
    const tabButtons = document.querySelectorAll('.nav-tab')
    tabButtons.forEach(button => {
      const isActive = button.dataset.panel === tabId
      button.classList.toggle('active', isActive)
      button.setAttribute('aria-selected', isActive)
    })

    // Update content panels
    const panels = document.querySelectorAll('.content-panel')
    panels.forEach(panel => {
      const isActive = panel.id === `${tabId}-panel`
      panel.classList.toggle('active', isActive)
      
      if (isActive) {
        panel.removeAttribute('hidden')
        panel.setAttribute('aria-hidden', 'false')
      } else {
        panel.setAttribute('hidden', '')
        panel.setAttribute('aria-hidden', 'true')
      }
    })

    // Update current tab
    const previousTab = this.currentTab
    this.currentTab = tabId

    // Notify listeners
    this.notifyTabChange(tabId, previousTab)

    // Announce to screen readers
    this.announceTabChange(tabId)
  }

  onTabChange(callback) {
    this.tabChangeCallbacks.push(callback)
  }

  notifyTabChange(newTab, previousTab) {
    this.tabChangeCallbacks.forEach(callback => {
      try {
        callback(newTab, previousTab)
      } catch (error) {
        console.error('Error in tab change callback:', error)
      }
    })
  }

  announceTabChange(tabId) {
    // Create announcement for screen readers
    const tabNames = {
      calculator: 'Calculator',
      dashboard: 'Dashboard', 
      community: 'Community'
    }

    const announcement = `Switched to ${tabNames[tabId]} tab`
    
    // Find or create live region
    let liveRegion = document.querySelector('[aria-live="polite"]')
    if (!liveRegion) {
      liveRegion = document.createElement('div')
      liveRegion.setAttribute('aria-live', 'polite')
      liveRegion.setAttribute('aria-atomic', 'true')
      liveRegion.className = 'sr-only'
      liveRegion.style.cssText = 'position: absolute; left: -10000px; width: 1px; height: 1px; overflow: hidden;'
      document.body.appendChild(liveRegion)
    }

    liveRegion.textContent = announcement
  }

  getCurrentTab() {
    return this.currentTab
  }

  getAllTabs() {
    return [...this.tabs]
  }

  getTabIndex(tabId) {
    return this.tabs.indexOf(tabId)
  }

  getNextTab(tabId = null) {
    const currentIndex = this.getTabIndex(tabId || this.currentTab)
    const nextIndex = (currentIndex + 1) % this.tabs.length
    return this.tabs[nextIndex]
  }

  getPreviousTab(tabId = null) {
    const currentIndex = this.getTabIndex(tabId || this.currentTab)
    const prevIndex = currentIndex > 0 ? currentIndex - 1 : this.tabs.length - 1
    return this.tabs[prevIndex]
  }

  // Utility method to focus the active tab button
  focusActiveTab() {
    const activeButton = document.querySelector(`.nav-tab[data-panel="${this.currentTab}"]`)
    if (activeButton) {
      activeButton.focus()
    }
  }

  // Method to handle browser back/forward navigation
  handleBrowserNavigation() {
    // Listen for popstate events to handle browser navigation
    window.addEventListener('popstate', (event) => {
      if (event.state && event.state.tab) {
        this.switchToTab(event.state.tab)
      }
    })

    // Update browser history when tab changes
    this.onTabChange((tabId) => {
      const url = new URL(window.location)
      url.searchParams.set('tab', tabId)
      history.pushState({ tab: tabId }, '', url)
    })

    // Handle initial page load with tab parameter
    const urlParams = new URLSearchParams(window.location.search)
    const initialTab = urlParams.get('tab')
    if (initialTab && this.tabs.includes(initialTab)) {
      this.switchToTab(initialTab)
    }
  }
}
