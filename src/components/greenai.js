// Green AI Climate Companion - Interactive Chat Interface
import { climateInference } from '../utils/climate-inference.js'

export class GreenAI {
  constructor() {
    this.container = null
    this.currentLanguage = 'en'
    this.conversationState = 'intro'
    this.userData = {}
    this.messageHistory = []
    this.onComplete = null
    this.typingSpeed = 50 // milliseconds per character
    this.inferenceEngine = climateInference
  }

  async init(container, onComplete) {
    this.container = container
    this.onComplete = onComplete
    this.render()
    
    // Initialize climate inference engine with enhanced status updates
    this.updateAIStatus('🔄 Initializing ClimateBERT...')
    console.log('🌱 Green AI: Starting ClimateBERT initialization')
    
    try {
      await this.inferenceEngine.initialize()
      
      console.log('🌱 Green AI: Initialization complete, checking status...')
      console.log('├─ Initialized:', this.inferenceEngine.initialized)
      console.log('├─ Fallback mode:', this.inferenceEngine.models.fallbackMode)
      console.log('├─ Has classifier:', !!this.inferenceEngine.models.classifier)
      console.log('└─ Has advisor:', !!this.inferenceEngine.models.advisor)
      
      // Update status based on AI capabilities
      if (!this.inferenceEngine.models.fallbackMode && this.inferenceEngine.models.classifier) {
        this.updateAIStatus('🧠 AI-Enhanced Climate Guide Ready!')
        console.log('✅ Green AI: AI models successfully loaded and ready')
      } else if (this.inferenceEngine.initialized) {
        this.updateAIStatus('📋 Rule-based mode (AI loading failed)')
        console.log('⚠️ Green AI: Fallback to rule-based mode')
      } else {
        this.updateAIStatus('❌ AI initialization failed')
        console.log('❌ Green AI: Complete initialization failure')
      }
      
    } catch (error) {
      console.error('❌ Green AI initialization error:', error)
      this.updateAIStatus('❌ AI unavailable - using basic mode')
    }
    
    this.startConversation()
  }
  
  updateAIStatus(status) {
    const statusElement = document.getElementById('ai-status')
    if (statusElement) {
      statusElement.textContent = status
    }
  }

  render() {
    this.container.innerHTML = `
      <div class="green-ai-container">
        <div class="chat-header">
          <div class="ai-avatar">🌱</div>
          <div class="ai-info">
            <h3 class="ai-name">Green</h3>
            <p class="ai-status" id="ai-status">Your AI Climate Companion</p>
          </div>
        </div>
        
        <div class="chat-messages" id="chat-messages">
          <!-- Messages will be added here -->
        </div>
        
        <div class="chat-input-area" id="chat-input-area" style="display: none;">
          <div class="input-container">
            <input 
              type="text" 
              id="user-input" 
              class="chat-input" 
              placeholder="Type your response..."
              autocomplete="off"
            >
            <button id="send-btn" class="send-btn">
              <span>➤</span>
            </button>
          </div>
        </div>

        <div class="options-container" id="options-container" style="display: none;">
          <!-- Dynamic options will be added here -->
        </div>
      </div>
    `
    this.addStyles()
    this.setupEventListeners()
  }

  addStyles() {
    const styles = `
      <style>
        .green-ai-container {
          max-width: 800px;
          margin: 0 auto;
          background: var(--white);
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-md);
          overflow: hidden;
          height: calc(100vh - 200px);
          display: flex;
          flex-direction: column;
        }

        .chat-header {
          background: linear-gradient(135deg, var(--primary-green), var(--light-green));
          color: var(--white);
          padding: 1.5rem;
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .ai-avatar {
          width: 50px;
          height: 50px;
          background: rgba(255, 255, 255, 0.2);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.5rem;
        }

        .ai-name {
          margin: 0;
          font-size: 1.25rem;
          font-weight: 700;
        }

        .ai-status {
          margin: 0;
          opacity: 0.9;
          font-size: 0.875rem;
        }

        .chat-messages {
          flex: 1;
          padding: 1.5rem;
          overflow-y: auto;
          background: #f8fafc;
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .message {
          display: flex;
          align-items: flex-start;
          gap: 0.75rem;
          max-width: 85%;
          animation: messageSlide 0.3s ease-out;
        }

        .message.ai {
          align-self: flex-start;
        }

        .message.user {
          align-self: flex-end;
          flex-direction: row-reverse;
        }

        .message-avatar {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          font-size: 0.875rem;
        }

        .message.ai .message-avatar {
          background: var(--primary-green);
          color: var(--white);
        }

        .message.user .message-avatar {
          background: var(--accent-green);
          color: var(--white);
        }

        .message-bubble {
          padding: 0.75rem 1rem;
          border-radius: 1rem;
          font-size: 0.9rem;
          line-height: 1.4;
          position: relative;
        }

        .message.ai .message-bubble {
          background: var(--white);
          border: 1px solid #e5e7eb;
          border-bottom-left-radius: 0.25rem;
        }

        .message.user .message-bubble {
          background: var(--primary-green);
          color: var(--white);
          border-bottom-right-radius: 0.25rem;
        }

        .typing-indicator {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.75rem 1rem;
          background: var(--white);
          border: 1px solid #e5e7eb;
          border-radius: 1rem;
          border-bottom-left-radius: 0.25rem;
          max-width: 100px;
        }

        .typing-dots {
          display: flex;
          gap: 0.25rem;
        }

        .typing-dot {
          width: 6px;
          height: 6px;
          background: var(--medium-gray);
          border-radius: 50%;
          animation: typingPulse 1.4s infinite;
        }

        .typing-dot:nth-child(2) { animation-delay: 0.2s; }
        .typing-dot:nth-child(3) { animation-delay: 0.4s; }

        .chat-input-area {
          padding: 1rem 1.5rem;
          background: var(--white);
          border-top: 1px solid #e5e7eb;
        }

        .input-container {
          display: flex;
          gap: 0.75rem;
          align-items: center;
        }

        .chat-input {
          flex: 1;
          padding: 0.75rem 1rem;
          border: 1px solid #d1d5db;
          border-radius: 1.5rem;
          font-size: 0.9rem;
          outline: none;
          transition: var(--transition);
        }

        .chat-input:focus {
          border-color: var(--primary-green);
          box-shadow: 0 0 0 3px rgb(45 90 39 / 0.1);
        }

        .send-btn {
          width: 40px;
          height: 40px;
          background: var(--primary-green);
          color: var(--white);
          border: none;
          border-radius: 50%;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: var(--transition);
        }

        .send-btn:hover {
          background: var(--light-green);
          transform: scale(1.05);
        }

        .send-btn:disabled {
          background: var(--medium-gray);
          cursor: not-allowed;
          transform: none;
        }

        .options-container {
          padding: 1rem 1.5rem;
          background: var(--white);
          border-top: 1px solid #e5e7eb;
        }

        .option-buttons {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }

        .option-btn {
          padding: 0.5rem 1rem;
          background: var(--light-gray);
          border: 1px solid #d1d5db;
          border-radius: 1rem;
          cursor: pointer;
          font-size: 0.875rem;
          transition: var(--transition);
        }

        .option-btn:hover {
          background: var(--primary-green);
          color: var(--white);
          border-color: var(--primary-green);
        }

        .progress-indicator {
          text-align: center;
          margin-bottom: 1rem;
          color: var(--text-secondary);
          font-size: 0.8rem;
        }

        .progress-bar {
          width: 100%;
          height: 4px;
          background: #e5e7eb;
          border-radius: 2px;
          overflow: hidden;
          margin-bottom: 0.5rem;
        }

        .progress-fill {
          height: 100%;
          background: var(--primary-green);
          transition: width 0.3s ease;
        }

        @keyframes messageSlide {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes typingPulse {
          0%, 60%, 100% { transform: scale(1); opacity: 0.5; }
          30% { transform: scale(1.2); opacity: 1; }
        }

        /* Responsive design */
        @media (max-width: 768px) {
          .green-ai-container {
            height: calc(100vh - 120px);
          }
          
          .chat-header {
            padding: 1rem;
          }
          
          .chat-messages {
            padding: 1rem;
          }
          
          .message {
            max-width: 95%;
          }
        }
      </style>
    `
    
    if (!document.querySelector('#green-ai-styles')) {
      const styleElement = document.createElement('div')
      styleElement.id = 'green-ai-styles'
      styleElement.innerHTML = styles
      document.head.appendChild(styleElement)
    }
  }

  setupEventListeners() {
    const userInput = document.getElementById('user-input')
    const sendBtn = document.getElementById('send-btn')

    // Send message on Enter or button click
    userInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault()
        this.sendUserMessage()
      }
    })

    sendBtn.addEventListener('click', () => {
      this.sendUserMessage()
    })

    // Auto-focus input when shown
    userInput.addEventListener('focus', () => {
      setTimeout(() => {
        this.scrollToBottom()
      }, 100)
    })
  }

  async startConversation() {
    await this.delay(1000)
    await this.addAIMessage("Hello there! 👋")
    await this.delay(1500)
    await this.addAIMessage("I'm Green, your AI Climate Companion! I'm here to help you understand your carbon footprint using science-based, transparent methods. 🌱")
    await this.delay(2000)
    await this.addAIMessage("Climate Companion is built on the principle that accurate climate data should be free, open-source, and accessible to everyone. No hidden algorithms, no corporate agenda - just reliable science! 🔬")
    await this.delay(2500)
    await this.addAIMessage("I'll guide you through a personalized carbon assessment that takes just 2 minutes. Ready to discover your climate impact?")
    await this.delay(1500)
    await this.addAIMessage("Let's start with your name - what should I call you?")
    
    this.conversationState = 'firstName'
    this.showInput()
  }

  async addAIMessage(text, skipTyping = false) {
    const messagesContainer = document.getElementById('chat-messages')
    
    // Show typing indicator first
    if (!skipTyping) {
      const typingIndicator = this.createTypingIndicator()
      messagesContainer.appendChild(typingIndicator)
      this.scrollToBottom()
      
      // Wait for typing duration
      await this.delay(Math.min(text.length * this.typingSpeed, 3000))
      typingIndicator.remove()
    }

    // Add actual message
    const messageElement = document.createElement('div')
    messageElement.className = 'message ai'
    messageElement.innerHTML = `
      <div class="message-avatar">🌱</div>
      <div class="message-bubble">${text}</div>
    `
    
    messagesContainer.appendChild(messageElement)
    this.scrollToBottom()
    
    this.messageHistory.push({ type: 'ai', text })
  }

  addUserMessage(text) {
    const messagesContainer = document.getElementById('chat-messages')
    
    const messageElement = document.createElement('div')
    messageElement.className = 'message user'
    messageElement.innerHTML = `
      <div class="message-avatar">👤</div>
      <div class="message-bubble">${text}</div>
    `
    
    messagesContainer.appendChild(messageElement)
    this.scrollToBottom()
    
    this.messageHistory.push({ type: 'user', text })
  }

  createTypingIndicator() {
    const typingElement = document.createElement('div')
    typingElement.className = 'message ai'
    typingElement.innerHTML = `
      <div class="message-avatar">🌱</div>
      <div class="typing-indicator">
        <div class="typing-dots">
          <div class="typing-dot"></div>
          <div class="typing-dot"></div>
          <div class="typing-dot"></div>
        </div>
      </div>
    `
    return typingElement
  }

  showInput() {
    document.getElementById('chat-input-area').style.display = 'block'
    document.getElementById('options-container').style.display = 'none'
    document.getElementById('user-input').focus()
  }

  showOptions(options) {
    document.getElementById('chat-input-area').style.display = 'none'
    const optionsContainer = document.getElementById('options-container')
    optionsContainer.style.display = 'block'
    
    optionsContainer.innerHTML = `
      <div class="option-buttons">
        ${options.map(option => `
          <button class="option-btn" data-value="${option.value}">${option.text}</button>
        `).join('')}
      </div>
    `
    
    // Add click handlers
    optionsContainer.querySelectorAll('.option-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const value = btn.getAttribute('data-value')
        const text = btn.textContent
        this.handleOptionSelect(value, text)
      })
    })
  }

  async sendUserMessage() {
    const input = document.getElementById('user-input')
    const text = input.value.trim()
    
    if (!text) return
    
    this.addUserMessage(text)
    input.value = ''
    
    // Hide input while processing
    document.getElementById('chat-input-area').style.display = 'none'
    
    await this.handleUserResponse(text)
  }

  async handleOptionSelect(value, text) {
    this.addUserMessage(text)
    document.getElementById('options-container').style.display = 'none'
    
    await this.handleUserResponse(value)
  }

  async handleUserResponse(response) {
    await this.delay(800) // Brief pause for natural conversation flow
    
    switch (this.conversationState) {
      case 'firstName':
        await this.handleFirstName(response)
        break
      case 'lastName':
        await this.handleLastName(response)
        break
      case 'country':
        await this.handleCountry(response)
        break
      case 'district':
        await this.handleDistrict(response)
        break
      case 'email':
        await this.handleEmail(response)
        break
      case 'username':
        await this.handleUsername(response)
        break
      case 'password':
        await this.handlePassword(response)
        break
      case 'terms':
        await this.handleTerms(response)
        break
      default:
        await this.handleCalculatorQuestions(response)
    }
  }

  async handleFirstName(firstName) {
    this.userData.firstName = firstName.charAt(0).toUpperCase() + firstName.slice(1).toLowerCase()
    
    await this.addAIMessage(`Welcome, ${this.userData.firstName}! 😊`)
    await this.delay(1000)
    await this.addAIMessage(`Your surname will help me remember you better. What's your last name?`)
    
    this.conversationState = 'lastName'
    this.showInput()
  }

  async handleLastName(lastName) {
    this.userData.lastName = lastName.charAt(0).toUpperCase() + lastName.slice(1).toLowerCase()
    
    await this.addAIMessage(`Nice to meet you, ${this.userData.firstName} ${this.userData.lastName}! 🤝`)
    await this.delay(1500)
    await this.addAIMessage(`Now, which country are you from? This helps me give you region-specific climate advice.`)
    
    const countries = [
      { value: 'UG', text: '🇺🇬 Uganda' },
      { value: 'KE', text: '🇰🇪 Kenya' },
      { value: 'TZ', text: '🇹🇿 Tanzania' },
      { value: 'RW', text: '🇷🇼 Rwanda' },
      { value: 'OTHER', text: '🌍 Other country' }
    ]
    
    this.conversationState = 'country'
    this.showOptions(countries)
  }

  async handleCountry(countryCode) {
    this.userData.country = countryCode
    const countryName = this.getCountryName(countryCode)
    
    await this.addAIMessage(`Great! ${countryName} is a beautiful place! 🌍`)
    await this.delay(1000)
    
    if (countryCode === 'UG') {
      await this.addAIMessage(`Which district in Uganda are you from?`)
      
      const districts = [
        { value: 'kampala', text: 'Kampala' },
        { value: 'mukono', text: 'Mukono' },
        { value: 'lira', text: 'Lira' },
        { value: 'kapchorwa', text: 'Kapchorwa' },
        { value: 'jinja', text: 'Jinja' },
        { value: 'mbarara', text: 'Mbarara' },
        { value: 'gulu', text: 'Gulu' },
        { value: 'other', text: 'Other district' }
      ]
      
      this.conversationState = 'district'
      this.showOptions(districts)
    } else {
      await this.addAIMessage(`What region or city are you from?`)
      this.conversationState = 'district'
      this.showInput()
    }
  }

  async handleDistrict(district) {
    this.userData.district = district
    
    await this.addAIMessage(`Perfect! Now I have a good sense of where you're from. 📍`)
    await this.delay(1500)
    await this.addAIMessage(`How can I reach you with climate tips and updates? Please share your email or phone number.`)
    
    this.conversationState = 'email'
    this.showInput()
  }

  async handleEmail(contact) {
    this.userData.email = contact
    
    await this.addAIMessage(`Thanks! I'll keep that safe. 🔒`)
    await this.delay(1000)
    
    // Suggest username based on name
    const suggestedUsername = this.generateUsername()
    await this.addAIMessage(`Now, let's create a username for you. How about "${suggestedUsername}"? Or you can choose your own.`)
    
    this.conversationState = 'username'
    this.showInput()
  }

  async handleUsername(username) {
    this.userData.username = username.toLowerCase().replace(/[^a-z0-9_]/g, '')
    
    await this.addAIMessage(`Great! "${this.userData.username}" it is! 👍`)
    await this.delay(1000)
    await this.addAIMessage(`Finally, please create a secure password (at least 6 characters).`)
    
    this.conversationState = 'password'
    this.showInput()
  }

  async handlePassword(password) {
    if (password.length < 6) {
      await this.addAIMessage(`That password is a bit short. Please choose something with at least 6 characters for better security. 🔐`)
      this.showInput()
      return
    }
    
    this.userData.password = password
    
    await this.addAIMessage(`Perfect! Your account is almost ready. 🎉`)
    await this.delay(1500)
    await this.addAIMessage(`By continuing, you agree to keep your climate data private and secure. Do you agree to our terms?`)
    
    const options = [
      { value: 'yes', text: '✅ Yes, I agree' },
      { value: 'no', text: '❌ Let me think about it' }
    ]
    
    this.conversationState = 'terms'
    this.showOptions(options)
  }

  async handleTerms(response) {
    if (response === 'yes') {
      await this.addAIMessage(`Wonderful! Your account has been created successfully! 🎊`)
      await this.delay(1500)
      await this.addAIMessage(`Now comes the exciting part - let's discover your carbon footprint together! 🌱`)
      await this.delay(2000)
      await this.addAIMessage(`I'll ask you some questions about your lifestyle. Ready to start?`)
      
      const options = [
        { value: 'ready', text: '🚀 Yes, let\'s do this!' },
        { value: 'questions', text: '❓ What will you ask me?' }
      ]
      
      this.conversationState = 'calculatorIntro'
      this.showOptions(options)
    } else {
      await this.addAIMessage(`No worries! Take your time to think about it. You can always come back when you're ready. 😊`)
    }
  }

  generateUsername() {
    const first = this.userData.firstName.toLowerCase()
    const last = this.userData.lastName.toLowerCase()
    return `${first}${last}${Math.floor(Math.random() * 100)}`
  }

  getCountryName(code) {
    const countries = {
      'UG': 'Uganda',
      'KE': 'Kenya', 
      'TZ': 'Tanzania',
      'RW': 'Rwanda',
      'OTHER': 'your country'
    }
    return countries[code] || 'your country'
  }

  scrollToBottom() {
    const messagesContainer = document.getElementById('chat-messages')
    setTimeout(() => {
      messagesContainer.scrollTop = messagesContainer.scrollHeight
    }, 100)
  }

  delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms))
  }

  updateProgress(percentage) {
    // Will implement progress indicator
  }

  // Calculator conversation flow
  async handleCalculatorQuestions(response) {
    switch (this.conversationState) {
      case 'calculatorIntro':
        if (response === 'ready') {
          await this.startCalculatorFlow()
        } else {
          await this.explainCalculator()
        }
        break
      case 'transport':
        await this.handleTransport(response)
        break
      case 'energy':
        await this.handleEnergy(response)
        break
      case 'diet':
        await this.handleDiet(response)
        break
      case 'waste':
        await this.handleWaste(response)
        break
      case 'results':
        await this.handleResults(response)
        break
    }
  }

  async explainCalculator() {
    await this.addAIMessage(`Excellent question! Our carbon calculator is built on peer-reviewed research and transparent methodologies. 📊`)
    await this.delay(1500)
    await this.addAIMessage(`I'll ask about 4 key areas that scientists have identified as the biggest contributors to personal carbon footprints:`)
    await this.delay(1000)
    await this.addAIMessage(`🚗 **Transportation** - How you get around (based on fuel efficiency data)`)
    await this.delay(800)
    await this.addAIMessage(`⚡ **Energy** - Your home electricity usage (using local grid emission factors)`)
    await this.delay(800)
    await this.addAIMessage(`🍽️ **Diet** - What you eat (based on lifecycle assessment studies)`)
    await this.delay(800)
    await this.addAIMessage(`♻️ **Waste** - How much you recycle (waste management emission data)`)
    await this.delay(1500)
    await this.addAIMessage(`All our calculations are open-source - you can see exactly how we compute your footprint. No black boxes! 🔍`)
    await this.delay(1500)
    await this.addAIMessage(`The whole assessment takes about 2 minutes. Ready to begin your personalized carbon journey?`)
    
    const options = [
      { value: 'ready', text: '✅ Yes, let\'s get accurate data!' },
      { value: 'later', text: '⏰ Maybe later' }
    ]
    
    this.showOptions(options)
  }

  async startCalculatorFlow() {
    this.userData.carbonData = {}
    
    await this.addAIMessage(`Excellent! Let's start with transportation. 🚗`)
    await this.delay(1000)
    await this.addAIMessage(`How do you usually get around? (Choose your primary mode of transport)`)
    
    const transportOptions = [
      { value: 'walking', text: '🚶‍♀️ Walking/Cycling' },
      { value: 'public', text: '🚌 Public transport (bus, taxi)' },
      { value: 'motorcycle', text: '🏍️ Motorcycle/Boda boda' },
      { value: 'car', text: '🚗 Personal car' },
      { value: 'mixed', text: '🔄 Mix of different transport' }
    ]
    
    this.conversationState = 'transport'
    this.showOptions(transportOptions)
    this.updateProgress(25)
  }

  async handleTransport(transportType) {
    this.userData.carbonData.transport = transportType
    let response = ''
    let score = 0
    
    switch (transportType) {
      case 'walking':
        response = `Amazing! Walking and cycling are the best for our planet! 🌟 Zero emissions!`
        score = 0
        break
      case 'public':
        response = `Great choice! Public transport is much better than private cars! 🚌`
        score = 1.2
        break
      case 'motorcycle':
        response = `Motorcycles are more efficient than cars, good compromise! 🏍️`
        score = 1.8
        break
      case 'car':
        response = `Cars are convenient but have higher emissions. Consider carpooling! 🚗`
        score = 3.2
        break
      case 'mixed':
        response = `Smart approach! Using different transport types helps reduce emissions! 🔄`
        score = 2.0
        break
    }
    
    this.userData.carbonData.transportScore = score
    
    await this.addAIMessage(response)
    await this.delay(1500)
    await this.addAIMessage(`Now let's talk about energy! ⚡`)
    await this.delay(1000)
    await this.addAIMessage(`How often do you use electricity at home?`)
    
    const energyOptions = [
      { value: 'minimal', text: '💡 Very little (basic lighting)' },
      { value: 'moderate', text: '🏠 Normal household use' },
      { value: 'high', text: '❄️ High use (AC, many appliances)' },
      { value: 'solar', text: '☀️ I use solar power!' }
    ]
    
    this.conversationState = 'energy'
    this.showOptions(energyOptions)
    this.updateProgress(50)
  }

  async handleEnergy(energyType) {
    this.userData.carbonData.energy = energyType
    let response = ''
    let score = 0
    
    switch (energyType) {
      case 'minimal':
        response = `Living simply is great for the environment! 💡`
        score = 0.8
        break
      case 'moderate':
        response = `That's typical household usage. Room for small improvements! 🏠`
        score = 2.1
        break
      case 'high':
        response = `Try to reduce usage when possible - every bit helps! ❄️`
        score = 4.5
        break
      case 'solar':
        response = `Fantastic! Solar power is the future! You're a climate hero! ☀️⭐`
        score = 0.3
        break
    }
    
    this.userData.carbonData.energyScore = score
    
    await this.addAIMessage(response)
    await this.delay(1500)
    await this.addAIMessage(`Next up: food! 🍽️`)
    await this.delay(1000)
    await this.addAIMessage(`What describes your diet best?`)
    
    const dietOptions = [
      { value: 'plant', text: '🥬 Mostly plants and grains' },
      { value: 'mixed', text: '🍗 Balanced (some meat, vegetables)' },
      { value: 'meat', text: '🥩 Lots of meat and dairy' },
      { value: 'local', text: '🌾 Local/organic foods' }
    ]
    
    this.conversationState = 'diet'
    this.showOptions(dietOptions)
    this.updateProgress(75)
  }

  async handleDiet(dietType) {
    this.userData.carbonData.diet = dietType
    let response = ''
    let score = 0
    
    switch (dietType) {
      case 'plant':
        response = `Excellent! Plant-based diets have the lowest carbon footprint! 🥬🌟`
        score = 1.2
        break
      case 'mixed':
        response = `A balanced diet is good! Consider more plant-based meals when possible! 🍗`
        score = 2.8
        break
      case 'meat':
        response = `Meat production has high emissions. Try "Meatless Monday" to start! 🥩`
        score = 4.2
        break
      case 'local':
        response = `Amazing! Local and organic foods reduce transport emissions! 🌾⭐`
        score = 1.0
        break
    }
    
    this.userData.carbonData.dietScore = score
    
    await this.addAIMessage(response)
    await this.delay(1500)
    await this.addAIMessage(`Last question: waste and recycling! ♻️`)
    await this.delay(1000)
    await this.addAIMessage(`How much do you recycle or reuse things?`)
    
    const wasteOptions = [
      { value: 'lots', text: '♻️ I recycle and reuse a lot' },
      { value: 'some', text: '🗂️ I recycle sometimes' },
      { value: 'little', text: '🗑️ Very little recycling' },
      { value: 'compost', text: '🌱 I even compost organic waste!' }
    ]
    
    this.conversationState = 'waste'
    this.showOptions(wasteOptions)
  }

  async handleWaste(wasteType) {
    this.userData.carbonData.waste = wasteType
    let response = ''
    let score = 0
    
    switch (wasteType) {
      case 'lots':
        response = `Great job! Recycling and reusing helps a lot! ♻️`
        score = 0.5
        break
      case 'some':
        response = `Good start! Try to recycle more items when possible! 🗂️`
        score = 1.2
        break
      case 'little':
        response = `There's room to improve here! Start with plastic bottles and paper! 🗑️`
        score = 2.0
        break
      case 'compost':
        response = `Outstanding! Composting is advanced environmental care! 🌱⭐`
        score = 0.2
        break
    }
    
    this.userData.carbonData.wasteScore = score
    
    await this.addAIMessage(response)
    await this.delay(2000)
    await this.addAIMessage(`Calculating your carbon footprint... 🧮`)
    
    // Calculate total score
    const totalScore = this.userData.carbonData.transportScore + 
                      this.userData.carbonData.energyScore + 
                      this.userData.carbonData.dietScore + 
                      this.userData.carbonData.wasteScore
    
    this.userData.carbonData.totalScore = totalScore
    this.updateProgress(100)
    
    await this.delay(3000)
    await this.showResults()
  }

  async showResults() {
    const score = this.userData.carbonData.totalScore
    let level = ''
    let message = ''
    let tips = []
    
    if (score <= 3) {
      level = 'Eco Champion'
      message = `🏆 Outstanding! Your carbon footprint is ${score.toFixed(1)} tons CO₂/year. You're living well within planetary boundaries!`
      tips = ['Share your eco-friendly habits with friends!', 'Consider teaching others about sustainability', 'You could even achieve carbon negativity with offsetting!']
    } else if (score <= 6) {
      level = 'Green Guardian'
      message = `🌟 Great job! Your carbon footprint is ${score.toFixed(1)} tons CO₂/year. You're below the global average of 7 tons!`
      tips = ['Try one car-free day per week', 'Eat one more plant-based meal daily', 'Consider renewable energy options']
    } else if (score <= 9) {
      level = 'Climate Conscious'
      message = `🌱 Your carbon footprint is ${score.toFixed(1)} tons CO₂/year. You're getting there - the global target is 2.3 tons by 2030!`
      tips = ['Use public transport more often', 'Reduce energy usage at home', 'Try "Meatless Monday"', 'Increase recycling efforts']
    } else {
      level = 'Eco Beginner'
      message = `🌍 Your carbon footprint is ${score.toFixed(1)} tons CO₂/year. Great potential for positive impact - every change counts!`
      tips = ['Start with small changes like recycling', 'Walk or cycle for short trips', 'Turn off lights when not needed', 'Choose local, seasonal foods when possible']
    }
    
    await this.addAIMessage(message)
    await this.delay(2000)
    await this.addAIMessage(`You're classified as a "${level}"! 🎯`)
    await this.delay(1500)
    await this.addAIMessage(`This calculation uses IPCC-approved emission factors and peer-reviewed research. Our methodology is completely transparent and open-source! 📊`)
    await this.delay(2000)
    
    if (tips.length > 0) {
      await this.addAIMessage(`Here are some science-backed tips personalized for you:`)
      for (let tip of tips) {
        await this.delay(1000)
        await this.addAIMessage(`💡 ${tip}`)
      }
    }
    
    await this.delay(2000)
    await this.addAIMessage(`Your data stays private and secure. Ready to save your results and join our transparent climate community?`)
    
    const options = [
      { value: 'join', text: '🎉 Yes, save my data!' },
      { value: 'learn', text: '📚 Tell me more about the platform' },
      { value: 'advice', text: '💡 Get personalized climate advice' }
    ]
    
    this.conversationState = 'results'
    this.showOptions(options)
  }

  async generatePersonalizedAdvice() {
    const context = {
      carbonFootprint: this.userData.carbonData,
      location: {
        country: this.userData.country,
        district: this.userData.district
      },
      lifestyle: {
        transport: this.userData.carbonData?.transport,
        energy: this.userData.carbonData?.energy,
        diet: this.userData.carbonData?.diet,
        waste: this.userData.carbonData?.waste
      }
    }

    try {
      // Use ClimateBERT-powered inference engine for personalized advice
      await this.addAIMessage(`Let me analyze your carbon footprint with ClimateBERT...`)
      
      const advice = await this.inferenceEngine.getClimateAdvice(
        "What are the best ways to reduce my carbon footprint based on my lifestyle?",
        context
      )

      await this.delay(1000)
      await this.addAIMessage(`Based on your specific lifestyle, here's my AI-powered analysis:`)
      await this.delay(1000)

      // Show AI source and confidence
      if (advice.source === 'climatebert-enhanced') {
        await this.addAIMessage(`🧠 Using ClimateBERT (${Math.round(advice.confidence * 100)}% confidence)`)
        
        if (advice.category && advice.category !== 'general') {
          await this.addAIMessage(`📊 Category: ${advice.category}`)
        }
      } else {
        await this.addAIMessage(`📋 Using rule-based analysis`)
      }

      await this.delay(1000)

      if (advice.type === 'advice' && advice.content) {
        if (typeof advice.content === 'object') {
          await this.addAIMessage(`💡 ${advice.content.text}`)
          
          if (advice.content.actions) {
            await this.delay(1000)
            await this.addAIMessage(`Here are specific actions you can take:`)
            for (const action of advice.content.actions) {
              await this.delay(800)
              await this.addAIMessage(`✅ ${action}`)
            }
          }

          if (advice.content.impact) {
            await this.delay(1000)
            await this.addAIMessage(`🎯 Potential impact: ${advice.content.impact}`)
          }
        } else {
          await this.addAIMessage(`💡 ${advice.content}`)
        }
      }

      await this.delay(1500)
      await this.addAIMessage(`This advice is based on IPCC research and your specific carbon footprint. Would you like more details on any area?`)

    } catch (error) {
      console.error('Error generating personalized advice:', error)
      await this.addAIMessage(`💡 Based on your footprint, I recommend focusing on transportation and energy use - these typically have the biggest impact!`)
    }
  }

  async handleResults(response) {
    if (response === 'join') {
      await this.addAIMessage(`Perfect! Creating your account now... ⏳`)
      await this.delay(2000)
      
      // Complete the onboarding
      if (this.onComplete) {
        this.onComplete(this.userData)
      }
    } else {
      await this.addAIMessage(`I'm excited to share what makes Climate Companion different! 🌟`)
      await this.delay(1000)
      await this.addAIMessage(`� **Scientific Accuracy** - All calculations based on peer-reviewed research and IPCC data`)
      await this.delay(800)
      await this.addAIMessage(`� **Always Free** - No premium features, no paywalls. Climate action should be accessible to everyone`)
      await this.delay(800)
      await this.addAIMessage(`📖 **Open Source** - You can see our code, suggest improvements, and verify our methods`)
      await this.delay(800)
      await this.addAIMessage(`� **Complete Transparency** - No hidden algorithms or corporate influence`)
      await this.delay(800)
      await this.addAIMessage(`📊 **Track Progress** - Monitor your climate journey with reliable, consistent metrics`)
      await this.delay(800)
      await this.addAIMessage(`👥 **Community Driven** - Built by climate advocates, for climate advocates`)
      await this.delay(800)
      await this.addAIMessage(`🔒 **Privacy First** - Your data stays yours. No selling to advertisers or third parties`)
      await this.delay(1500)
      await this.addAIMessage(`We believe accurate climate data should be a public good, not a profit center. Ready to join our transparent climate community?`)
      
      const options = [
        { value: 'join', text: '✅ Yes, I trust this approach!' },
        { value: 'later', text: '⏰ I need more time to decide' }
      ]
      
      this.showOptions(options)
    }
  }

  updateProgress(percentage) {
    // Add progress indicator to header status
    const statusElement = document.getElementById('ai-status')
    if (statusElement) {
      if (percentage < 100) {
        statusElement.textContent = `Onboarding Progress: ${percentage}%`
      } else {
        statusElement.textContent = 'Setup Complete!'
      }
    }
  }
}
