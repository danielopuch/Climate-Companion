// Dashboard Component for Climate Companion
import { AuthComponent } from './auth.js'

export class Dashboard {
  constructor() {
    this.container = null
    this.currentLanguage = 'en'
    this.currentUser = null
  }

  async init(container) {
    this.container = container
    this.currentUser = AuthComponent.getCurrentUser()
    this.render()
    this.setupEventListeners()
    this.loadUserData()
  }

  render() {
    const userName = this.currentUser ? this.currentUser.firstName : 'User'
    
    this.container.innerHTML = `
      <div class="dashboard-container">
        <header class="dashboard-header">
          <h2 class="dashboard-title" data-i18n="dashboard.title">Your Dashboard</h2>
          <p class="dashboard-description">
            Welcome back, <strong>${userName}</strong>! Track your progress and see personalized recommendations
          </p>
        </header>

        <!-- Stats Overview -->
        <div class="stats-grid">
          <div class="stat-card">
            <div class="stat-icon">📊</div>
            <div class="stat-content">
              <h3 class="stat-value" id="current-score">--</h3>
              <p class="stat-label">Current Carbon Score</p>
              <span class="stat-unit">tons CO₂/year</span>
            </div>
          </div>

          <div class="stat-card">
            <div class="stat-icon">📈</div>
            <div class="stat-content">
              <h3 class="stat-value" id="progress-percentage">--</h3>
              <p class="stat-label" data-i18n="dashboard.progress">Progress This Month</p>
              <span class="stat-unit">% improvement</span>
            </div>
          </div>

          <div class="stat-card">
            <div class="stat-icon">🎯</div>
            <div class="stat-content">
              <h3 class="stat-value" id="target-score">3.0</h3>
              <p class="stat-label">Target Score</p>
              <span class="stat-unit">tons CO₂/year</span>
            </div>
          </div>

          <div class="stat-card">
            <div class="stat-icon">🌱</div>
            <div class="stat-content">
              <h3 class="stat-value" id="actions-completed">--</h3>
              <p class="stat-label">Actions Completed</p>
              <span class="stat-unit">this month</span>
            </div>
          </div>
        </div>

        <!-- Progress Chart -->
        <div class="progress-section">
          <h3 class="section-title">Progress Over Time</h3>
          <div class="chart-container">
            <div class="chart-placeholder" id="progress-chart">
              <div class="chart-bar" style="height: 80%">
                <span class="bar-label">Jan</span>
              </div>
              <div class="chart-bar" style="height: 75%">
                <span class="bar-label">Feb</span>
              </div>
              <div class="chart-bar" style="height: 70%">
                <span class="bar-label">Mar</span>
              </div>
              <div class="chart-bar" style="height: 65%">
                <span class="bar-label">Apr</span>
              </div>
              <div class="chart-bar" style="height: 60%">
                <span class="bar-label">May</span>
              </div>
              <div class="chart-bar" style="height: 55%">
                <span class="bar-label">Jun</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Recommendations -->
        <div class="recommendations-section">
          <h3 class="section-title" data-i18n="dashboard.recommendations">Personalized Recommendations</h3>
          <div class="recommendations-grid" id="recommendations-grid">
            <!-- Recommendations will be loaded here -->
          </div>
        </div>

        <!-- Action Items -->
        <div class="actions-section">
          <h3 class="section-title">Suggested Actions</h3>
          <div class="actions-list" id="actions-list">
            <!-- Action items will be loaded here -->
          </div>
        </div>

        <!-- Community Comparison -->
        <div class="comparison-section">
          <h3 class="section-title">Community Comparison</h3>
          <div class="comparison-card">
            <div class="comparison-item">
              <span class="comparison-label">Your Score</span>
              <div class="comparison-bar">
                <div class="comparison-fill user-score" style="width: 60%"></div>
              </div>
              <span class="comparison-value" id="user-comparison-score">--</span>
            </div>
            <div class="comparison-item">
              <span class="comparison-label">Community Average</span>
              <div class="comparison-bar">
                <div class="comparison-fill community-score" style="width: 75%"></div>
              </div>
              <span class="comparison-value">4.2 tons</span>
            </div>
            <div class="comparison-item">
              <span class="comparison-label">Global Average</span>
              <div class="comparison-bar">
                <div class="comparison-fill global-score" style="width: 90%"></div>
              </div>
              <span class="comparison-value">4.8 tons</span>
            </div>
          </div>
        </div>
      </div>
    `

    this.addDashboardStyles()
  }

  addDashboardStyles() {
    const styles = `
      <style>
        .dashboard-container {
          max-width: 1200px;
          margin: 0 auto;
        }

        .dashboard-header {
          text-align: center;
          margin-bottom: 2rem;
        }

        .dashboard-title {
          font-size: 1.875rem;
          font-weight: 700;
          color: var(--primary-green);
          margin-bottom: 0.5rem;
        }

        .dashboard-description {
          color: var(--text-secondary);
          font-size: 1.125rem;
        }

        .stats-grid {
          display: grid;
          gap: 1.5rem;
          grid-template-columns: 1fr;
          margin-bottom: 2rem;
        }

        @media (min-width: 640px) {
          .stats-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (min-width: 1024px) {
          .stats-grid {
            grid-template-columns: repeat(4, 1fr);
          }
        }

        .stat-card {
          background: var(--white);
          border-radius: var(--radius-lg);
          padding: 1.5rem;
          box-shadow: var(--shadow-sm);
          border: 1px solid #e5e7eb;
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .stat-icon {
          font-size: 2rem;
          width: 3rem;
          height: 3rem;
          display: flex;
          align-items: center;
          justify-content: center;
          background: var(--light-gray);
          border-radius: var(--radius-lg);
        }

        .stat-content {
          flex: 1;
        }

        .stat-value {
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--primary-green);
          margin: 0;
        }

        .stat-label {
          font-size: 0.875rem;
          color: var(--text-secondary);
          margin: 0.25rem 0;
        }

        .stat-unit {
          font-size: 0.75rem;
          color: var(--text-secondary);
        }

        .progress-section,
        .recommendations-section,
        .actions-section,
        .comparison-section {
          background: var(--white);
          border-radius: var(--radius-lg);
          padding: 1.5rem;
          margin-bottom: 1.5rem;
          box-shadow: var(--shadow-sm);
          border: 1px solid #e5e7eb;
        }

        .section-title {
          font-size: 1.25rem;
          font-weight: 600;
          color: var(--primary-green);
          margin-bottom: 1.5rem;
        }

        .chart-container {
          background: var(--light-gray);
          border-radius: var(--radius-md);
          padding: 1rem;
          height: 200px;
        }

        .chart-placeholder {
          display: flex;
          align-items: end;
          justify-content: space-around;
          height: 100%;
          gap: 0.5rem;
        }

        .chart-bar {
          background: linear-gradient(to top, var(--primary-green), var(--light-green));
          width: 100%;
          max-width: 40px;
          border-radius: var(--radius-sm) var(--radius-sm) 0 0;
          position: relative;
          transition: var(--transition);
        }

        .chart-bar:hover {
          opacity: 0.8;
        }

        .bar-label {
          position: absolute;
          bottom: -20px;
          left: 50%;
          transform: translateX(-50%);
          font-size: 0.75rem;
          color: var(--text-secondary);
        }

        .recommendations-grid {
          display: grid;
          gap: 1rem;
          grid-template-columns: 1fr;
        }

        @media (min-width: 768px) {
          .recommendations-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        .recommendation-card {
          background: var(--light-gray);
          border-radius: var(--radius-md);
          padding: 1rem;
          border-left: 4px solid var(--primary-green);
        }

        .recommendation-title {
          font-weight: 600;
          color: var(--text-primary);
          margin-bottom: 0.5rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .recommendation-description {
          color: var(--text-secondary);
          font-size: 0.875rem;
          margin-bottom: 0.75rem;
        }

        .recommendation-impact {
          font-size: 0.75rem;
          color: var(--success);
          font-weight: 500;
        }

        .actions-list {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .action-item {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.75rem;
          background: var(--light-gray);
          border-radius: var(--radius-md);
          transition: var(--transition);
        }

        .action-item:hover {
          background: #e5e7eb;
        }

        .action-checkbox {
          width: 1.25rem;
          height: 1.25rem;
          border: 2px solid var(--primary-green);
          border-radius: var(--radius-sm);
          cursor: pointer;
        }

        .action-checkbox.checked {
          background: var(--primary-green);
          color: var(--white);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .action-text {
          flex: 1;
          font-size: 0.875rem;
        }

        .action-points {
          font-size: 0.75rem;
          color: var(--success);
          font-weight: 500;
        }

        .comparison-card {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .comparison-item {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .comparison-label {
          min-width: 120px;
          font-size: 0.875rem;
          color: var(--text-secondary);
        }

        .comparison-bar {
          flex: 1;
          height: 1rem;
          background: #e5e7eb;
          border-radius: var(--radius-sm);
          overflow: hidden;
        }

        .comparison-fill {
          height: 100%;
          border-radius: var(--radius-sm);
          transition: width 1s ease-out;
        }

        .comparison-fill.user-score {
          background: var(--primary-green);
        }

        .comparison-fill.community-score {
          background: var(--warning);
        }

        .comparison-fill.global-score {
          background: var(--error);
        }

        .comparison-value {
          min-width: 60px;
          text-align: right;
          font-size: 0.875rem;
          font-weight: 500;
        }
      </style>
    `
    
    if (!document.querySelector('#dashboard-styles')) {
      const styleElement = document.createElement('div')
      styleElement.id = 'dashboard-styles'
      styleElement.innerHTML = styles
      document.head.appendChild(styleElement)
    }
  }

  setupEventListeners() {
    // Set up action item checkboxes
    this.container.addEventListener('click', (e) => {
      if (e.target.classList.contains('action-checkbox')) {
        this.toggleAction(e.target)
      }
    })
  }

  loadUserData() {
    // Check if this is test user and load sample data
    if (this.currentUser && this.currentUser.username === 'dopuch') {
      const testResults = localStorage.getItem('climate-companion-test-results')
      if (testResults) {
        const results = JSON.parse(testResults)
        this.updateStats(results)
        // Also save as current results for consistency
        localStorage.setItem('climate-companion-results', testResults)
      }
    } else {
      // Load saved results for regular users
      const savedResults = localStorage.getItem('climate-companion-results')
      if (savedResults) {
        const results = JSON.parse(savedResults)
        this.updateStats(results)
      }
    }

    // Load and display recommendations
    this.loadRecommendations()
    
    // Load and display action items
    this.loadActionItems()
  }

  updateStats(results) {
    document.getElementById('current-score').textContent = results.score || '--'
    document.getElementById('user-comparison-score').textContent = `${results.score || '--'} tons`
    
    // Calculate progress (mock data for now)
    const progress = Math.random() * 20 + 5 // 5-25% improvement
    document.getElementById('progress-percentage').textContent = Math.round(progress)
    
    // Mock actions completed
    document.getElementById('actions-completed').textContent = Math.floor(Math.random() * 8) + 2
  }

  loadRecommendations() {
    const recommendations = [
      {
        icon: '🌱',
        title: 'Switch to Solar Cooking',
        description: 'Consider using solar cookers during sunny days to reduce charcoal consumption.',
        impact: 'Can reduce 0.5 tons CO₂/year'
      },
      {
        icon: '🚲',
        title: 'Bike to Work Once a Week',
        description: 'Replace one car/boda trip per week with cycling or walking.',
        impact: 'Can reduce 0.3 tons CO₂/year'
      },
      {
        icon: '♻️',
        title: 'Start Composting',
        description: 'Turn organic waste into compost instead of burning or dumping.',
        impact: 'Can reduce 0.2 tons CO₂/year'
      },
      {
        icon: '💡',
        title: 'Use LED Bulbs',
        description: 'Replace traditional bulbs with energy-efficient LED lights.',
        impact: 'Can reduce 0.1 tons CO₂/year'
      }
    ]

    const grid = document.getElementById('recommendations-grid')
    grid.innerHTML = recommendations.map(rec => `
      <div class="recommendation-card">
        <div class="recommendation-title">
          <span>${rec.icon}</span>
          ${rec.title}
        </div>
        <div class="recommendation-description">${rec.description}</div>
        <div class="recommendation-impact">${rec.impact}</div>
      </div>
    `).join('')
  }

  loadActionItems() {
    const actions = [
      { text: 'Calculate monthly electricity usage', points: '+10 points', completed: false },
      { text: 'Try bike commuting for one week', points: '+25 points', completed: false },
      { text: 'Set up a compost bin', points: '+20 points', completed: false },
      { text: 'Switch to LED bulbs in main rooms', points: '+15 points', completed: false },
      { text: 'Plant a tree in your compound', points: '+30 points', completed: false }
    ]

    const list = document.getElementById('actions-list')
    list.innerHTML = actions.map((action, index) => `
      <div class="action-item">
        <div class="action-checkbox ${action.completed ? 'checked' : ''}" data-index="${index}">
          ${action.completed ? '✓' : ''}
        </div>
        <div class="action-text">${action.text}</div>
        <div class="action-points">${action.points}</div>
      </div>
    `).join('')
  }

  toggleAction(checkbox) {
    const isChecked = checkbox.classList.contains('checked')
    const index = checkbox.dataset.index

    if (isChecked) {
      checkbox.classList.remove('checked')
      checkbox.textContent = ''
    } else {
      checkbox.classList.add('checked')
      checkbox.textContent = '✓'
      
      // Show completion message
      this.showActionCompletion()
    }

    // Save action state
    this.saveActionState(index, !isChecked)
  }

  showActionCompletion() {
    const message = document.createElement('div')
    message.className = 'completion-message'
    message.textContent = '🎉 Action completed! Great work!'
    message.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      background: var(--success);
      color: white;
      padding: 1rem;
      border-radius: 0.5rem;
      z-index: 1000;
      animation: slideIn 0.3s ease-out;
    `

    document.body.appendChild(message)

    setTimeout(() => {
      message.remove()
    }, 3000)
  }

  saveActionState(index, completed) {
    const actions = JSON.parse(localStorage.getItem('climate-companion-actions') || '[]')
    actions[index] = completed
    localStorage.setItem('climate-companion-actions', JSON.stringify(actions))
  }

  updateLanguage(langCode) {
    this.currentLanguage = langCode
    // Language updates are handled by the main app
  }

  onShow() {
    // Called when dashboard tab becomes active
    console.log('Dashboard tab activated')
    this.loadUserData() // Refresh data when shown
  }
}
