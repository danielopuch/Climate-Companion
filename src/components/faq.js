// FAQ Component - Frequently Asked Questions
export class FAQComponent {
  constructor() {
    this.container = null
    this.faqs = this.generateFAQs()
  }

  init(container) {
    this.container = container
    this.render()
    this.setupEventListeners()
  }

  generateFAQs() {
    return [
      {
        id: 'accuracy',
        category: 'Accuracy & Science',
        question: 'How accurate are your carbon footprint calculations?',
        answer: `Our calculations are based on peer-reviewed research and IPCC (Intergovernmental Panel on Climate Change) emission factors. We use the latest scientific data from organizations like the EPA, European Environment Agency, and academic institutions. Our methodology is completely transparent and open-source, so you can verify every calculation. While no carbon calculator can be 100% precise due to regional variations, we aim for the highest scientific accuracy possible.`
      },
      {
        id: 'free',
        category: 'Cost & Access',
        question: 'Is Climate Companion really free? What\'s the catch?',
        answer: `Yes, Climate Companion is completely free with no hidden costs, premium tiers, or paywalls. We believe climate action should be accessible to everyone, regardless of economic status. We\'re funded by environmental grants and donations, not by selling your data or pushing products. Our mission is to democratize accurate carbon reporting, not to make profit from climate anxiety.`
      },
      {
        id: 'opensource',
        category: 'Transparency',
        question: 'What does "open source" mean for users?',
        answer: `Open source means our code is publicly available for anyone to inspect, verify, and improve. You can see exactly how we calculate your carbon footprint - no black box algorithms. Developers and researchers can contribute improvements, and climate scientists can validate our methods. This transparency ensures accountability and builds trust in our calculations.`
      },
      {
        id: 'privacy',
        category: 'Privacy & Security',
        question: 'What happens to my personal data?',
        answer: `Your privacy is our top priority. All data is stored locally on your device and encrypted. We never sell your information to advertisers or third parties. You control your data completely - you can export it, delete it, or keep it private. We only use aggregated, anonymized statistics to improve our platform, and participation in this is always optional.`
      },
      {
        id: 'methodology',
        category: 'Accuracy & Science',
        question: 'What scientific methods do you use?',
        answer: `We use Life Cycle Assessment (LCA) methodology following ISO 14040/14044 standards. Our emission factors come from peer-reviewed sources including IPCC Working Group III, EPA databases, and academic research. We regularly update our calculations as new scientific data becomes available. Our methodology paper is available in our documentation for full transparency.`
      },
      {
        id: 'comparison',
        category: 'Results & Interpretation',
        question: 'How does my footprint compare to others?',
        answer: `We provide context using global averages and scientific targets. The global average is about 7 tons CO₂/year, but the sustainable target is 2.3 tons by 2030 to limit warming to 1.5°C. We show how your footprint compares to these benchmarks and provide personalized recommendations based on your specific situation and location.`
      },
      {
        id: 'regional',
        category: 'Accuracy & Science',
        question: 'Do you account for regional differences?',
        answer: `Yes! We use location-specific data whenever possible, including local electricity grid emission factors, transportation options, and dietary patterns. For example, electricity in Uganda has different emissions than in Germany. We\'re continuously expanding our regional datasets, with a special focus on African countries and developing nations.`
      },
      {
        id: 'improvement',
        category: 'Results & Interpretation',
        question: 'How can I reduce my carbon footprint?',
        answer: `We provide personalized, science-backed recommendations based on your specific lifestyle. The most impactful changes typically include transportation choices, energy use, diet modifications, and waste reduction. We focus on actionable, realistic changes rather than overwhelming lifestyle overhauls. Our AI companion Green provides tailored advice throughout your climate journey.`
      },
      {
        id: 'tracking',
        category: 'Features & Usage',
        question: 'Can I track my progress over time?',
        answer: `Absolutely! Your dashboard shows your carbon footprint trends over time, helping you see the impact of lifestyle changes. You can set goals, track specific improvements, and earn achievements for positive changes. All tracking is private and secure, stored on your device unless you choose to share anonymized data for research.`
      },
      {
        id: 'community',
        category: 'Features & Usage',
        question: 'How does the community feature work?',
        answer: `Our community connects like-minded individuals working on climate action. You can share tips, challenges, and successes while keeping your personal data private. Community features are opt-in, and you control what information you share. It\'s designed to provide support and motivation, not social pressure or competition.`
      },
      {
        id: 'mobile',
        category: 'Technical',
        question: 'Does it work on mobile devices?',
        answer: `Yes! Climate Companion is built as a Progressive Web App (PWA) that works seamlessly on phones, tablets, and computers. You can install it like a native app on your phone for offline access. The interface adapts to your screen size for the best experience on any device.`
      },
      {
        id: 'offline',
        category: 'Technical',
        question: 'Can I use it without internet?',
        answer: `Many features work offline once you\'ve loaded the app. Your data is stored locally, so you can view your dashboard and previous calculations without internet. However, you\'ll need internet for the initial setup, AI onboarding, community features, and syncing data across devices.`
      },
      {
        id: 'business',
        category: 'Advanced Usage',
        question: 'Can organizations use this platform?',
        answer: `While primarily designed for individuals, organizations can use our open-source code to build custom solutions. We\'re developing enterprise features for schools, communities, and small businesses. Contact us if you\'re interested in implementing Climate Companion for your organization.`
      },
      {
        id: 'contribute',
        category: 'Community & Development',
        question: 'How can I contribute to the project?',
        answer: `We welcome contributions! You can help by reporting bugs, suggesting features, improving translations, contributing code, or sharing the platform. Visit our GitHub repository for developer resources, or simply spread the word about free, transparent carbon tracking. Every bit of help advances our mission.`
      },
      {
        id: 'future',
        category: 'Development & Roadmap',
        question: 'What new features are planned?',
        answer: `We\'re working on enhanced regional data, more detailed tracking categories, integration with smart home devices, carbon offset marketplace transparency, and expanded community features. Our roadmap is public and community-driven - you can vote on priorities and suggest new features. Development is guided by user needs and scientific advances.`
      }
    ]
  }

  render() {
    const categories = [...new Set(this.faqs.map(faq => faq.category))]
    
    this.container.innerHTML = `
      <div class="faq-container">
        <div class="faq-header">
          <h2>Frequently Asked Questions</h2>
          <p>Everything you need to know about our transparent carbon reporting platform</p>
        </div>

        <div class="faq-search">
          <div class="search-container">
            <input 
              type="text" 
              id="faq-search" 
              placeholder="Search questions..."
              class="search-input"
            >
            <span class="search-icon">🔍</span>
          </div>
        </div>

        <div class="faq-categories">
          <button class="category-btn active" data-category="all">All Questions</button>
          ${categories.map(category => `
            <button class="category-btn" data-category="${category}">${category}</button>
          `).join('')}
        </div>

        <div class="faq-list" id="faq-list">
          ${this.renderFAQItems(this.faqs)}
        </div>

        <div class="faq-footer">
          <div class="still-questions">
            <h3>Still have questions?</h3>
            <p>We're here to help! Climate Companion is a community-driven project.</p>
            <div class="contact-options">
              <button class="contact-btn">
                <span class="contact-icon">💬</span>
                <span>Join Community Discussion</span>
              </button>
              <button class="contact-btn">
                <span class="contact-icon">📧</span>
                <span>Send Feedback</span>
              </button>
              <button class="contact-btn">
                <span class="contact-icon">🐛</span>
                <span>Report Issue</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    `

    this.addStyles()
  }

  renderFAQItems(faqs) {
    return faqs.map(faq => `
      <div class="faq-item" data-category="${faq.category}" data-id="${faq.id}">
        <button class="faq-question" aria-expanded="false">
          <span class="question-text">${faq.question}</span>
          <span class="faq-icon">+</span>
        </button>
        <div class="faq-answer" hidden>
          <div class="answer-content">
            <span class="category-badge">${faq.category}</span>
            <p>${faq.answer}</p>
          </div>
        </div>
      </div>
    `).join('')
  }

  setupEventListeners() {
    // FAQ item toggles
    this.container.addEventListener('click', (e) => {
      if (e.target.closest('.faq-question')) {
        this.toggleFAQ(e.target.closest('.faq-question'))
      }
    })

    // Category filtering
    this.container.addEventListener('click', (e) => {
      if (e.target.classList.contains('category-btn')) {
        this.filterByCategory(e.target.dataset.category)
        
        // Update active category
        this.container.querySelectorAll('.category-btn').forEach(btn => 
          btn.classList.remove('active'))
        e.target.classList.add('active')
      }
    })

    // Search functionality
    const searchInput = this.container.querySelector('#faq-search')
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        this.searchFAQs(e.target.value)
      })
    }

    // Contact buttons
    this.container.addEventListener('click', (e) => {
      if (e.target.closest('.contact-btn')) {
        const button = e.target.closest('.contact-btn')
        const text = button.querySelector('span:last-child').textContent
        this.handleContactAction(text)
      }
    })
  }

  toggleFAQ(questionElement) {
    const faqItem = questionElement.closest('.faq-item')
    const answer = faqItem.querySelector('.faq-answer')
    const icon = questionElement.querySelector('.faq-icon')
    const isExpanded = questionElement.getAttribute('aria-expanded') === 'true'

    // Close all other FAQs
    this.container.querySelectorAll('.faq-question').forEach(q => {
      if (q !== questionElement) {
        q.setAttribute('aria-expanded', 'false')
        q.querySelector('.faq-icon').textContent = '+'
        q.closest('.faq-item').querySelector('.faq-answer').hidden = true
      }
    })

    // Toggle current FAQ
    questionElement.setAttribute('aria-expanded', !isExpanded)
    icon.textContent = isExpanded ? '+' : '−'
    answer.hidden = isExpanded

    if (!isExpanded) {
      // Scroll to question after opening
      setTimeout(() => {
        questionElement.scrollIntoView({ 
          behavior: 'smooth', 
          block: 'nearest' 
        })
      }, 300)
    }
  }

  filterByCategory(category) {
    const items = this.container.querySelectorAll('.faq-item')
    
    items.forEach(item => {
      if (category === 'all' || item.dataset.category === category) {
        item.style.display = 'block'
      } else {
        item.style.display = 'none'
      }
    })
  }

  searchFAQs(query) {
    const items = this.container.querySelectorAll('.faq-item')
    const searchTerm = query.toLowerCase().trim()

    if (!searchTerm) {
      // Show all items if search is empty
      items.forEach(item => item.style.display = 'block')
      return
    }

    items.forEach(item => {
      const question = item.querySelector('.question-text').textContent.toLowerCase()
      const answer = item.querySelector('.answer-content p').textContent.toLowerCase()
      
      if (question.includes(searchTerm) || answer.includes(searchTerm)) {
        item.style.display = 'block'
      } else {
        item.style.display = 'none'
      }
    })
  }

  handleContactAction(action) {
    switch(action) {
      case 'Join Community Discussion':
        // Navigate to community tab
        if (typeof window !== 'undefined' && window.location) {
          // Would integrate with navigation system
          console.log('Navigate to community')
        }
        break
      case 'Send Feedback':
        // Open feedback form or email
        console.log('Open feedback form')
        break
      case 'Report Issue':
        // Open issue reporting
        console.log('Open issue report')
        break
    }
  }

  addStyles() {
    const styles = `
      <style id="faq-styles">
        .faq-container {
          max-width: 900px;
          margin: 0 auto;
          padding: var(--spacing-6);
        }

        .faq-header {
          text-align: center;
          margin-bottom: var(--spacing-8);
        }

        .faq-header h2 {
          font-size: var(--font-size-3xl);
          color: var(--primary-green);
          margin-bottom: var(--spacing-3);
          font-weight: 700;
        }

        .faq-header p {
          font-size: var(--font-size-lg);
          color: var(--text-secondary);
          max-width: 600px;
          margin: 0 auto;
        }

        .faq-search {
          margin-bottom: var(--spacing-6);
        }

        .search-container {
          position: relative;
          max-width: 400px;
          margin: 0 auto;
        }

        .search-input {
          width: 100%;
          padding: var(--spacing-3) var(--spacing-4) var(--spacing-3) var(--spacing-12);
          border: 2px solid #e5e7eb;
          border-radius: var(--radius-lg);
          font-size: var(--font-size-base);
          transition: var(--transition);
        }

        .search-input:focus {
          outline: none;
          border-color: var(--primary-green);
          box-shadow: 0 0 0 3px rgb(45 90 39 / 0.1);
        }

        .search-icon {
          position: absolute;
          left: var(--spacing-4);
          top: 50%;
          transform: translateY(-50%);
          color: var(--text-secondary);
        }

        .faq-categories {
          display: flex;
          flex-wrap: wrap;
          gap: var(--spacing-2);
          margin-bottom: var(--spacing-8);
          justify-content: center;
        }

        .category-btn {
          padding: var(--spacing-2) var(--spacing-4);
          border: 2px solid #e5e7eb;
          background: var(--white);
          color: var(--text-secondary);
          border-radius: var(--radius-md);
          cursor: pointer;
          transition: var(--transition);
          font-size: var(--font-size-sm);
          font-weight: 500;
        }

        .category-btn:hover {
          border-color: var(--primary-green);
          color: var(--primary-green);
        }

        .category-btn.active {
          background: var(--primary-green);
          color: var(--white);
          border-color: var(--primary-green);
        }

        .faq-list {
          margin-bottom: var(--spacing-8);
        }

        .faq-item {
          margin-bottom: var(--spacing-4);
          border: 1px solid #e5e7eb;
          border-radius: var(--radius-lg);
          overflow: hidden;
          background: var(--white);
          box-shadow: var(--shadow-sm);
          transition: var(--transition);
        }

        .faq-item:hover {
          box-shadow: var(--shadow-md);
        }

        .faq-question {
          width: 100%;
          padding: var(--spacing-5);
          background: none;
          border: none;
          text-align: left;
          cursor: pointer;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: var(--spacing-4);
          transition: var(--transition);
        }

        .faq-question:hover {
          background: var(--light-gray);
        }

        .question-text {
          font-size: var(--font-size-lg);
          font-weight: 600;
          color: var(--text-primary);
          line-height: 1.4;
        }

        .faq-icon {
          font-size: var(--font-size-xl);
          color: var(--primary-green);
          font-weight: bold;
          flex-shrink: 0;
          width: 24px;
          text-align: center;
        }

        .faq-answer {
          border-top: 1px solid #e5e7eb;
        }

        .answer-content {
          padding: var(--spacing-5);
        }

        .category-badge {
          display: inline-block;
          background: var(--light-green);
          color: var(--white);
          padding: var(--spacing-1) var(--spacing-3);
          border-radius: var(--radius-md);
          font-size: var(--font-size-xs);
          font-weight: 600;
          margin-bottom: var(--spacing-3);
        }

        .answer-content p {
          font-size: var(--font-size-base);
          line-height: 1.6;
          color: var(--text-primary);
          margin: 0;
        }

        .faq-footer {
          background: linear-gradient(135deg, var(--light-gray), var(--white));
          padding: var(--spacing-8);
          border-radius: var(--radius-lg);
          text-align: center;
          border: 1px solid #e5e7eb;
        }

        .still-questions h3 {
          font-size: var(--font-size-xl);
          color: var(--primary-green);
          margin-bottom: var(--spacing-3);
          font-weight: 600;
        }

        .still-questions p {
          font-size: var(--font-size-base);
          color: var(--text-secondary);
          margin-bottom: var(--spacing-6);
        }

        .contact-options {
          display: flex;
          flex-wrap: wrap;
          gap: var(--spacing-3);
          justify-content: center;
        }

        .contact-btn {
          display: flex;
          align-items: center;
          gap: var(--spacing-2);
          padding: var(--spacing-3) var(--spacing-5);
          background: var(--primary-green);
          color: var(--white);
          border: none;
          border-radius: var(--radius-md);
          cursor: pointer;
          transition: var(--transition);
          font-size: var(--font-size-sm);
          font-weight: 500;
        }

        .contact-btn:hover {
          background: var(--light-green);
          transform: translateY(-1px);
        }

        .contact-icon {
          font-size: var(--font-size-base);
        }

        /* Responsive design */
        @media (max-width: 768px) {
          .faq-container {
            padding: var(--spacing-4);
          }

          .faq-header h2 {
            font-size: var(--font-size-2xl);
          }

          .faq-categories {
            justify-content: flex-start;
          }

          .category-btn {
            font-size: var(--font-size-xs);
            padding: var(--spacing-2) var(--spacing-3);
          }

          .faq-question {
            padding: var(--spacing-4);
          }

          .question-text {
            font-size: var(--font-size-base);
          }

          .answer-content {
            padding: var(--spacing-4);
          }

          .contact-options {
            flex-direction: column;
            align-items: center;
          }

          .contact-btn {
            width: 100%;
            max-width: 250px;
            justify-content: center;
          }
        }
      </style>
    `
    
    if (!document.querySelector('#faq-styles')) {
      document.head.insertAdjacentHTML('beforeend', styles)
    }
  }
}
