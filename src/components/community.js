// Community Component for Climate Companion
export class Community {
  constructor() {
    this.container = null
    this.currentLanguage = 'en'
  }

  async init(container) {
    this.container = container
    this.render()
    this.setupEventListeners()
    this.loadCommunityData()
  }

  render() {
    this.container.innerHTML = `
      <div class="community-container">
        <header class="community-header">
          <h2 class="community-title" data-i18n="community.title">Community Impact</h2>
          <p class="community-description">
            See how our community is working together for climate action
          </p>
        </header>

        <!-- Community Stats -->
        <div class="community-stats">
          <div class="stat-card highlight">
            <div class="stat-icon">👥</div>
            <div class="stat-content">
              <h3 class="stat-value" id="total-users">1,247</h3>
              <p class="stat-label" data-i18n="community.total_users">Active Users</p>
              <span class="stat-trend">+23 this week</span>
            </div>
          </div>

          <div class="stat-card highlight">
            <div class="stat-icon">🌍</div>
            <div class="stat-content">
              <h3 class="stat-value" id="carbon-saved">156.8</h3>
              <p class="stat-label" data-i18n="community.carbon_saved">Tons CO₂ Saved</p>
              <span class="stat-trend">+12.3 this month</span>
            </div>
          </div>

          <div class="stat-card highlight">
            <div class="stat-icon">🎯</div>
            <div class="stat-content">
              <h3 class="stat-value" id="actions-taken">3,492</h3>
              <p class="stat-label">Climate Actions</p>
              <span class="stat-trend">+89 today</span>
            </div>
          </div>
        </div>

        <!-- District Breakdown -->
        <div class="district-section">
          <h3 class="section-title">Impact by District</h3>
          <div class="district-grid">
            <div class="district-card">
              <div class="district-header">
                <h4 class="district-name">Kampala</h4>
                <span class="district-users">456 users</span>
              </div>
              <div class="district-stats">
                <div class="district-metric">
                  <span class="metric-label">Carbon Saved</span>
                  <span class="metric-value">67.2 tons</span>
                </div>
                <div class="district-metric">
                  <span class="metric-label">Avg. Score</span>
                  <span class="metric-value">3.8 tons/year</span>
                </div>
              </div>
              <div class="district-progress">
                <div class="progress-bar">
                  <div class="progress-fill" style="width: 85%"></div>
                </div>
                <span class="progress-label">85% goal achieved</span>
              </div>
            </div>

            <div class="district-card">
              <div class="district-header">
                <h4 class="district-name">Mukono</h4>
                <span class="district-users">298 users</span>
              </div>
              <div class="district-stats">
                <div class="district-metric">
                  <span class="metric-label">Carbon Saved</span>
                  <span class="metric-value">43.1 tons</span>
                </div>
                <div class="district-metric">
                  <span class="metric-label">Avg. Score</span>
                  <span class="metric-value">3.2 tons/year</span>
                </div>
              </div>
              <div class="district-progress">
                <div class="progress-bar">
                  <div class="progress-fill" style="width: 72%"></div>
                </div>
                <span class="progress-label">72% goal achieved</span>
              </div>
            </div>

            <div class="district-card">
              <div class="district-header">
                <h4 class="district-name">Lira</h4>
                <span class="district-users">267 users</span>
              </div>
              <div class="district-stats">
                <div class="district-metric">
                  <span class="metric-label">Carbon Saved</span>
                  <span class="metric-value">28.9 tons</span>
                </div>
                <div class="district-metric">
                  <span class="metric-label">Avg. Score</span>
                  <span class="metric-value">2.9 tons/year</span>
                </div>
              </div>
              <div class="district-progress">
                <div class="progress-bar">
                  <div class="progress-fill" style="width: 58%"></div>
                </div>
                <span class="progress-label">58% goal achieved</span>
              </div>
            </div>

            <div class="district-card">
              <div class="district-header">
                <h4 class="district-name">Kapchorwa</h4>
                <span class="district-users">226 users</span>
              </div>
              <div class="district-stats">
                <div class="district-metric">
                  <span class="metric-label">Carbon Saved</span>
                  <span class="metric-value">17.6 tons</span>
                </div>
                <div class="district-metric">
                  <span class="metric-label">Avg. Score</span>
                  <span class="metric-value">2.6 tons/year</span>
                </div>
              </div>
              <div class="district-progress">
                <div class="progress-bar">
                  <div class="progress-fill" style="width: 45%"></div>
                </div>
                <span class="progress-label">45% goal achieved</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Success Stories -->
        <div class="stories-section">
          <h3 class="section-title">Success Stories</h3>
          <div class="stories-grid" id="stories-grid">
            <!-- Stories will be loaded here -->
          </div>
        </div>

        <!-- Community Challenges -->
        <div class="challenges-section">
          <h3 class="section-title">Community Challenges</h3>
          <div class="challenges-grid" id="challenges-grid">
            <!-- Challenges will be loaded here -->
          </div>
        </div>

        <!-- Leaderboard -->
        <div class="leaderboard-section">
          <h3 class="section-title">Top Contributors</h3>
          <div class="leaderboard-list" id="leaderboard-list">
            <!-- Leaderboard will be loaded here -->
          </div>
        </div>

        <!-- Community Actions -->
        <div class="actions-section">
          <h3 class="section-title">Join Community Actions</h3>
          <div class="action-buttons">
            <button class="action-btn primary" id="share-story-btn">
              📝 Share Your Story
            </button>
            <button class="action-btn secondary" id="join-challenge-btn">
              🏆 Join Challenge
            </button>
            <button class="action-btn secondary" id="organize-event-btn">
              📅 Organize Event
            </button>
          </div>
        </div>
      </div>
    `

    this.addCommunityStyles()
  }

  addCommunityStyles() {
    const styles = `
      <style>
        .community-container {
          max-width: 1200px;
          margin: 0 auto;
        }

        .community-header {
          text-align: center;
          margin-bottom: 2rem;
        }

        .community-title {
          font-size: 1.875rem;
          font-weight: 700;
          color: var(--primary-green);
          margin-bottom: 0.5rem;
        }

        .community-description {
          color: var(--text-secondary);
          font-size: 1.125rem;
        }

        .community-stats {
          display: grid;
          gap: 1.5rem;
          grid-template-columns: 1fr;
          margin-bottom: 2rem;
        }

        @media (min-width: 768px) {
          .community-stats {
            grid-template-columns: repeat(3, 1fr);
          }
        }

        .stat-card.highlight {
          background: linear-gradient(135deg, var(--primary-green), var(--light-green));
          color: var(--white);
          border: none;
        }

        .stat-card.highlight .stat-icon {
          background: rgba(255, 255, 255, 0.2);
          color: var(--white);
        }

        .stat-card.highlight .stat-label,
        .stat-card.highlight .stat-trend {
          color: rgba(255, 255, 255, 0.9);
        }

        .stat-trend {
          font-size: 0.75rem;
          color: var(--success);
          font-weight: 500;
        }

        .district-section,
        .stories-section,
        .challenges-section,
        .leaderboard-section,
        .actions-section {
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

        .district-grid {
          display: grid;
          gap: 1rem;
          grid-template-columns: 1fr;
        }

        @media (min-width: 768px) {
          .district-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        .district-card {
          background: var(--light-gray);
          border-radius: var(--radius-md);
          padding: 1rem;
          border-left: 4px solid var(--primary-green);
        }

        .district-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1rem;
        }

        .district-name {
          font-size: 1.125rem;
          font-weight: 600;
          color: var(--text-primary);
          margin: 0;
        }

        .district-users {
          font-size: 0.875rem;
          color: var(--text-secondary);
        }

        .district-stats {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
          margin-bottom: 1rem;
        }

        .district-metric {
          display: flex;
          flex-direction: column;
        }

        .metric-label {
          font-size: 0.75rem;
          color: var(--text-secondary);
          margin-bottom: 0.25rem;
        }

        .metric-value {
          font-size: 1rem;
          font-weight: 600;
          color: var(--text-primary);
        }

        .district-progress {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .progress-bar {
          height: 0.5rem;
          background: #e5e7eb;
          border-radius: var(--radius-sm);
          overflow: hidden;
        }

        .progress-fill {
          height: 100%;
          background: var(--primary-green);
          border-radius: var(--radius-sm);
          transition: width 1s ease-out;
        }

        .progress-label {
          font-size: 0.75rem;
          color: var(--text-secondary);
        }

        .stories-grid,
        .challenges-grid {
          display: grid;
          gap: 1rem;
          grid-template-columns: 1fr;
        }

        @media (min-width: 768px) {
          .stories-grid,
          .challenges-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        .story-card,
        .challenge-card {
          background: var(--light-gray);
          border-radius: var(--radius-md);
          padding: 1rem;
          border-left: 4px solid var(--accent-green);
        }

        .story-header,
        .challenge-header {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          margin-bottom: 0.75rem;
        }

        .story-avatar,
        .challenge-icon {
          width: 2rem;
          height: 2rem;
          border-radius: 50%;
          background: var(--primary-green);
          color: var(--white);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.875rem;
        }

        .story-name,
        .challenge-title {
          font-weight: 600;
          color: var(--text-primary);
        }

        .story-location,
        .challenge-participants {
          font-size: 0.75rem;
          color: var(--text-secondary);
        }

        .story-content,
        .challenge-description {
          color: var(--text-secondary);
          font-size: 0.875rem;
          line-height: 1.5;
          margin-bottom: 0.75rem;
        }

        .story-impact,
        .challenge-progress {
          font-size: 0.75rem;
          color: var(--success);
          font-weight: 500;
        }

        .leaderboard-list {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .leaderboard-item {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 0.75rem;
          background: var(--light-gray);
          border-radius: var(--radius-md);
        }

        .leaderboard-rank {
          width: 2rem;
          height: 2rem;
          border-radius: 50%;
          background: var(--primary-green);
          color: var(--white);
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 600;
          font-size: 0.875rem;
        }

        .leaderboard-rank.top-3 {
          background: linear-gradient(135deg, #ffd700, #ffed4e);
          color: var(--text-primary);
        }

        .leaderboard-info {
          flex: 1;
        }

        .leaderboard-name {
          font-weight: 600;
          color: var(--text-primary);
          margin-bottom: 0.25rem;
        }

        .leaderboard-location {
          font-size: 0.75rem;
          color: var(--text-secondary);
        }

        .leaderboard-score {
          font-weight: 600;
          color: var(--primary-green);
        }

        .action-buttons {
          display: flex;
          gap: 1rem;
          justify-content: center;
          flex-wrap: wrap;
        }

        .action-btn {
          padding: 0.75rem 1.5rem;
          border-radius: var(--radius-md);
          border: none;
          cursor: pointer;
          font-weight: 500;
          transition: var(--transition);
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
        }

        .action-btn.primary {
          background: var(--primary-green);
          color: var(--white);
        }

        .action-btn.primary:hover {
          background: var(--light-green);
          transform: translateY(-2px);
        }

        .action-btn.secondary {
          background: var(--white);
          color: var(--primary-green);
          border: 1px solid var(--primary-green);
        }

        .action-btn.secondary:hover {
          background: var(--primary-green);
          color: var(--white);
        }
      </style>
    `
    
    if (!document.querySelector('#community-styles')) {
      const styleElement = document.createElement('div')
      styleElement.id = 'community-styles'
      styleElement.innerHTML = styles
      document.head.appendChild(styleElement)
    }
  }

  setupEventListeners() {
    const shareStoryBtn = document.getElementById('share-story-btn')
    const joinChallengeBtn = document.getElementById('join-challenge-btn')
    const organizeEventBtn = document.getElementById('organize-event-btn')

    shareStoryBtn?.addEventListener('click', () => this.shareStory())
    joinChallengeBtn?.addEventListener('click', () => this.joinChallenge())
    organizeEventBtn?.addEventListener('click', () => this.organizeEvent())
  }

  loadCommunityData() {
    this.loadSuccessStories()
    this.loadChallenges()
    this.loadLeaderboard()
    this.animateCounters()
  }

  loadSuccessStories() {
    const stories = [
      {
        name: 'Sarah M.',
        location: 'Kampala',
        avatar: 'S',
        content: 'Switched from charcoal to solar cooking and reduced my carbon footprint by 40%. My family saves money and the air is cleaner!',
        impact: 'Saved 2.1 tons CO₂ this year'
      },
      {
        name: 'James K.',
        location: 'Mukono',
        avatar: 'J',
        content: 'Started composting and convinced 5 neighbors to join. We created a community garden with the compost.',
        impact: 'Community saved 1.8 tons CO₂'
      },
      {
        name: 'Mary A.',
        location: 'Lira',
        avatar: 'M',
        content: 'Organized a tree planting event in our village. We planted 100 trees and plan to plant 200 more next season.',
        impact: '100 trees planted'
      },
      {
        name: 'Peter O.',
        location: 'Kapchorwa',
        avatar: 'P',
        content: 'Converted my boda-boda to electric and started an electric taxi service. Business is growing!',
        impact: 'Saved 3.2 tons CO₂ from transport'
      }
    ]

    const grid = document.getElementById('stories-grid')
    grid.innerHTML = stories.map(story => `
      <div class="story-card">
        <div class="story-header">
          <div class="story-avatar">${story.avatar}</div>
          <div>
            <div class="story-name">${story.name}</div>
            <div class="story-location">${story.location}</div>
          </div>
        </div>
        <div class="story-content">${story.content}</div>
        <div class="story-impact">${story.impact}</div>
      </div>
    `).join('')
  }

  loadChallenges() {
    const challenges = [
      {
        title: 'No Car Week',
        icon: '🚲',
        description: 'Challenge yourself to avoid using cars for one week. Use bikes, walk, or use public transport.',
        participants: '234 participants',
        progress: 'Week 2 of 4'
      },
      {
        title: 'Zero Waste Month',
        icon: '♻️',
        description: 'Reduce household waste to near zero through composting, reusing, and conscious consumption.',
        participants: '156 participants',
        progress: 'Week 3 of 4'
      },
      {
        title: 'Tree Planting Drive',
        icon: '🌳',
        description: 'Plant at least one tree per family and share photos of your progress.',
        participants: '89 participants',
        progress: 'Week 1 of 2'
      },
      {
        title: 'Solar Cooking Week',
        icon: '☀️',
        description: 'Try solar cooking for all daytime meals and share your recipes.',
        participants: '67 participants',
        progress: 'Week 2 of 2'
      }
    ]

    const grid = document.getElementById('challenges-grid')
    grid.innerHTML = challenges.map(challenge => `
      <div class="challenge-card">
        <div class="challenge-header">
          <div class="challenge-icon">${challenge.icon}</div>
          <div>
            <div class="challenge-title">${challenge.title}</div>
            <div class="challenge-participants">${challenge.participants}</div>
          </div>
        </div>
        <div class="challenge-description">${challenge.description}</div>
        <div class="challenge-progress">${challenge.progress}</div>
      </div>
    `).join('')
  }

  loadLeaderboard() {
    const leaders = [
      { name: 'Grace Nakato', location: 'Kampala', score: '98 pts', rank: 1 },
      { name: 'David Okello', location: 'Lira', score: '87 pts', rank: 2 },
      { name: 'Susan Nakirya', location: 'Mukono', score: '79 pts', rank: 3 },
      { name: 'Michael Kiprotich', location: 'Kapchorwa', score: '74 pts', rank: 4 },
      { name: 'Agnes Namutebi', location: 'Kampala', score: '68 pts', rank: 5 }
    ]

    const list = document.getElementById('leaderboard-list')
    list.innerHTML = leaders.map(leader => `
      <div class="leaderboard-item">
        <div class="leaderboard-rank ${leader.rank <= 3 ? 'top-3' : ''}">${leader.rank}</div>
        <div class="leaderboard-info">
          <div class="leaderboard-name">${leader.name}</div>
          <div class="leaderboard-location">${leader.location}</div>
        </div>
        <div class="leaderboard-score">${leader.score}</div>
      </div>
    `).join('')
  }

  animateCounters() {
    // Animate the main stats counters
    this.animateCounter('total-users', 1247)
    this.animateCounter('carbon-saved', 156.8)
    this.animateCounter('actions-taken', 3492)
  }

  animateCounter(elementId, targetValue) {
    const element = document.getElementById(elementId)
    if (!element) return

    const startValue = 0
    const duration = 2000
    const startTime = performance.now()

    const updateCounter = (currentTime) => {
      const elapsed = currentTime - startTime
      const progress = Math.min(elapsed / duration, 1)
      
      const currentValue = startValue + (targetValue - startValue) * progress
      
      if (typeof targetValue === 'number' && targetValue % 1 !== 0) {
        element.textContent = currentValue.toFixed(1)
      } else {
        element.textContent = Math.floor(currentValue).toLocaleString()
      }

      if (progress < 1) {
        requestAnimationFrame(updateCounter)
      }
    }

    requestAnimationFrame(updateCounter)
  }

  shareStory() {
    alert('Share Story feature coming soon! You will be able to share your climate action success story with the community.')
  }

  joinChallenge() {
    alert('Join Challenge feature coming soon! You will be able to participate in community climate challenges.')
  }

  organizeEvent() {
    alert('Organize Event feature coming soon! You will be able to create and organize local climate action events.')
  }

  updateLanguage(langCode) {
    this.currentLanguage = langCode
    // Language updates are handled by the main app
  }

  onShow() {
    // Called when community tab becomes active
    console.log('Community tab activated')
    this.loadCommunityData() // Refresh data when shown
  }
}
