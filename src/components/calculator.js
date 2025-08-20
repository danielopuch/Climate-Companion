// CarbonCalculator Component for Climate Companion with ClimateBERT Integration
import { climateInference } from '../utils/climate-inference.js'

export class CarbonCalculator {
  constructor() {
    this.container = null
    this.currentLanguage = 'en'
    this.results = null
    this.inferenceEngine = climateInference
    this.currentStep = 1
    this.totalSteps = 4
    this.formData = {}
  }

  async init(container) {
    this.container = container
    this.render()
    this.setupEventListeners()
    this.loadSavedResults()
    
    // Initialize ClimateBERT for personalized recommendations
    if (!this.inferenceEngine.initialized) {
      await this.inferenceEngine.initialize()
    }
  }

  render() {
    this.container.innerHTML = `
      <div class="calculator-container">
        <header class="calculator-header">
          <h2 class="calculator-title" data-i18n="calculator.title">🧮 AI-Powered Carbon Calculator</h2>
          <p class="calculator-description">
            Calculate your carbon footprint with ClimateBERT-powered insights and personalized recommendations.
          </p>
          <div class="progress-bar">
            <div class="progress-fill" style="width: ${(this.currentStep / this.totalSteps) * 100}%"></div>
            <span class="progress-text">Step ${this.currentStep} of ${this.totalSteps}</span>
          </div>
          <div class="ai-status" id="calc-ai-status">
            ${this.inferenceEngine.models?.fallbackMode ? '📋 Rule-based calculations' : '🧠 ClimateBERT enhanced'}
          </div>
        </header>
        
        ${this.renderCurrentStep()}
        
        <div class="calculator-navigation">
          ${this.currentStep > 1 ? '<button type="button" id="prev-step" class="nav-button">← Previous</button>' : ''}
          ${this.currentStep < this.totalSteps ? '<button type="button" id="next-step" class="nav-button">Next →</button>' : ''}
          ${this.currentStep === this.totalSteps ? '<button type="button" id="calculate-btn" class="calculate-button">🧠 Calculate with AI</button>' : ''}
        </div>
        
        <div id="results-container" class="results-container" style="display: none;">
          <!-- Results will be populated here -->
        </div>
      </div>
    `
  }
  
  renderCurrentStep() {
    switch (this.currentStep) {
      case 1:
        return this.renderEnergyStep()
      case 2:
        return this.renderTransportStep()
      case 3:
        return this.renderLifestyleStep()
      case 4:
        return this.renderLocationStep()
      default:
        return this.renderEnergyStep()
    }
  }
  
  renderEnergyStep() {
    return `
      <form id="carbon-form" class="step-form">
        <fieldset class="calculator-fieldset">
          <legend class="step-title">🔋 Energy Usage</legend>
          <p class="step-description">Tell us about your household energy consumption</p>
          
          <!-- AI Suggestion Panel -->
          <div class="ai-suggestion-panel" id="ai-suggestions">
            <div class="ai-avatar">🧠</div>
            <div class="ai-message" id="ai-message">
              Getting personalized suggestions ready for you...
            </div>
          </div>
          
          <div class="form-group">
            <label for="electricity">Monthly Electricity Usage (kWh)</label>
            <input type="number" id="electricity" name="electricity" min="0" step="1" 
                   value="${this.formData.electricity || ''}" placeholder="e.g., 150" required 
                   data-ai-field="electricity" />
            <small class="help-text">Check your electricity bill or estimate based on appliances</small>
            <div class="ai-field-tip" id="tip-electricity" style="display: none;"></div>
          </div>
          
          <div class="form-group">
            <label for="cookingFuel">Primary Cooking Fuel</label>
            <select id="cookingFuel" name="cookingFuel" required data-ai-field="cookingFuel">
              <option value="">Select cooking fuel...</option>
              <option value="charcoal" ${this.formData.cookingFuel === 'charcoal' ? 'selected' : ''}>Charcoal</option>
              <option value="firewood" ${this.formData.cookingFuel === 'firewood' ? 'selected' : ''}>Firewood</option>
              <option value="gas" ${this.formData.cookingFuel === 'gas' ? 'selected' : ''}>LPG Gas</option>
              <option value="electric" ${this.formData.cookingFuel === 'electric' ? 'selected' : ''}>Electric</option>
              <option value="solar" ${this.formData.cookingFuel === 'solar' ? 'selected' : ''}>Solar</option>
            </select>
            <div class="ai-field-tip" id="tip-cookingFuel" style="display: none;"></div>
          </div>
          
          <div class="form-group">
            <label for="heatingCooling">Heating/Cooling</label>
            <select id="heatingCooling" name="heatingCooling" data-ai-field="heatingCooling">
              <option value="none" ${this.formData.heatingCooling === 'none' ? 'selected' : ''}>None</option>
              <option value="fan" ${this.formData.heatingCooling === 'fan' ? 'selected' : ''}>Electric Fan</option>
              <option value="ac" ${this.formData.heatingCooling === 'ac' ? 'selected' : ''}>Air Conditioning</option>
              <option value="solar-fan" ${this.formData.heatingCooling === 'solar-fan' ? 'selected' : ''}>Solar Fan</option>
            </select>
            <div class="ai-field-tip" id="tip-heatingCooling" style="display: none;"></div>
          </div>
          
          <div class="form-group">
            <label for="householdSize">Household Size</label>
            <input type="number" id="householdSize" name="householdSize" min="1" max="20" 
                   value="${this.formData.householdSize || ''}" placeholder="Number of people" required 
                   data-ai-field="householdSize" />
            <div class="ai-field-tip" id="tip-householdSize" style="display: none;"></div>
          </div>
        </fieldset>
      </form>
    `
  }
  
  renderTransportStep() {
    return `
      <form id="carbon-form" class="step-form">
        <fieldset class="calculator-fieldset">
          <legend class="step-title">🚗 Transportation</legend>
          <p class="step-description">How do you get around?</p>
          
          <div class="form-group">
            <label for="primaryTransport">Primary Transportation</label>
            <select id="primaryTransport" name="primaryTransport" required>
              <option value="">Select primary transport...</option>
              <option value="walk" ${this.formData.primaryTransport === 'walk' ? 'selected' : ''}>Walking</option>
              <option value="bicycle" ${this.formData.primaryTransport === 'bicycle' ? 'selected' : ''}>Bicycle</option>
              <option value="matatu" ${this.formData.primaryTransport === 'matatu' ? 'selected' : ''}>Matatu/Public Bus</option>
              <option value="boda" ${this.formData.primaryTransport === 'boda' ? 'selected' : ''}>Boda Boda/Motorcycle</option>
              <option value="car" ${this.formData.primaryTransport === 'car' ? 'selected' : ''}>Personal Car</option>
              <option value="taxi" ${this.formData.primaryTransport === 'taxi' ? 'selected' : ''}>Taxi/Uber</option>
            </select>
          </div>
          
          <div class="form-group">
            <label for="weeklyDistance">Weekly Travel Distance (km)</label>
            <input type="number" id="weeklyDistance" name="weeklyDistance" min="0" step="1" 
                   value="${this.formData.weeklyDistance || ''}" placeholder="e.g., 50" required />
            <small class="help-text">Estimate your total weekly travel distance</small>
          </div>
          
          <div class="form-group">
            <label for="carOwnership">Car Ownership</label>
            <select id="carOwnership" name="carOwnership">
              <option value="none" ${this.formData.carOwnership === 'none' ? 'selected' : ''}>No car</option>
              <option value="shared" ${this.formData.carOwnership === 'shared' ? 'selected' : ''}>Shared/Family car</option>
              <option value="personal" ${this.formData.carOwnership === 'personal' ? 'selected' : ''}>Personal car</option>
              <option value="multiple" ${this.formData.carOwnership === 'multiple' ? 'selected' : ''}>Multiple cars</option>
            </select>
          </div>
          
          <div class="form-group">
            <label for="flightFrequency">Flight Frequency (per year)</label>
            <select id="flightFrequency" name="flightFrequency">
              <option value="none" ${this.formData.flightFrequency === 'none' ? 'selected' : ''}>No flights</option>
              <option value="rare" ${this.formData.flightFrequency === 'rare' ? 'selected' : ''}>1-2 flights</option>
              <option value="occasional" ${this.formData.flightFrequency === 'occasional' ? 'selected' : ''}>3-5 flights</option>
              <option value="frequent" ${this.formData.flightFrequency === 'frequent' ? 'selected' : ''}>6+ flights</option>
            </select>
          </div>
        </fieldset>
      </form>
    `
  }
  
  renderLifestyleStep() {
    return `
      <form id="carbon-form" class="step-form">
        <fieldset class="calculator-fieldset">
          <legend class="step-title">🛍️ Lifestyle & Consumption</legend>
          <p class="step-description">Your daily habits and consumption patterns</p>
          
          <div class="form-group">
            <label for="dietType">Diet Type</label>
            <select id="dietType" name="dietType" required>
              <option value="">Select diet type...</option>
              <option value="vegetarian" ${this.formData.dietType === 'vegetarian' ? 'selected' : ''}>Vegetarian</option>
              <option value="mixed" ${this.formData.dietType === 'mixed' ? 'selected' : ''}>Mixed (meat & vegetables)</option>
              <option value="meat-heavy" ${this.formData.dietType === 'meat-heavy' ? 'selected' : ''}>Meat-heavy</option>
              <option value="vegan" ${this.formData.dietType === 'vegan' ? 'selected' : ''}>Vegan</option>
            </select>
          </div>
          
          <div class="form-group">
            <label for="shoppingFrequency">Shopping Frequency</label>
            <select id="shoppingFrequency" name="shoppingFrequency">
              <option value="minimal" ${this.formData.shoppingFrequency === 'minimal' ? 'selected' : ''}>Buy only essentials</option>
              <option value="moderate" ${this.formData.shoppingFrequency === 'moderate' ? 'selected' : ''}>Moderate shopping</option>
              <option value="frequent" ${this.formData.shoppingFrequency === 'frequent' ? 'selected' : ''}>Frequent shopper</option>
              <option value="excessive" ${this.formData.shoppingFrequency === 'excessive' ? 'selected' : ''}>Love shopping</option>
            </select>
          </div>
          
          <div class="form-group">
            <label for="wasteManagement">Waste Management</label>
            <select id="wasteManagement" name="wasteManagement">
              <option value="recycle" ${this.formData.wasteManagement === 'recycle' ? 'selected' : ''}>Recycle and compost</option>
              <option value="some-recycle" ${this.formData.wasteManagement === 'some-recycle' ? 'selected' : ''}>Some recycling</option>
              <option value="minimal" ${this.formData.wasteManagement === 'minimal' ? 'selected' : ''}>Minimal recycling</option>
              <option value="none" ${this.formData.wasteManagement === 'none' ? 'selected' : ''}>No recycling</option>
            </select>
          </div>
          
          <div class="form-group">
            <label for="waterUsage">Water Usage</label>
            <select id="waterUsage" name="waterUsage">
              <option value="conservative" ${this.formData.waterUsage === 'conservative' ? 'selected' : ''}>Very conservative</option>
              <option value="moderate" ${this.formData.waterUsage === 'moderate' ? 'selected' : ''}>Moderate usage</option>
              <option value="high" ${this.formData.waterUsage === 'high' ? 'selected' : ''}>High usage</option>
              <option value="excessive" ${this.formData.waterUsage === 'excessive' ? 'selected' : ''}>Very high usage</option>
            </select>
          </div>
        </fieldset>
      </form>
    `
  }
  
  renderLocationStep() {
    return `
      <form id="carbon-form" class="step-form">
        <fieldset class="calculator-fieldset">
          <legend class="step-title">📍 Location & Context</legend>
          <p class="step-description">Help us provide personalized recommendations</p>
          
          <div class="form-group">
            <label for="country">Country</label>
            <select id="country" name="country" required>
              <option value="">Select country...</option>
              <option value="kenya" ${this.formData.country === 'kenya' ? 'selected' : ''}>Kenya</option>
              <option value="uganda" ${this.formData.country === 'uganda' ? 'selected' : ''}>Uganda</option>
              <option value="tanzania" ${this.formData.country === 'tanzania' ? 'selected' : ''}>Tanzania</option>
              <option value="ethiopia" ${this.formData.country === 'ethiopia' ? 'selected' : ''}>Ethiopia</option>
              <option value="ghana" ${this.formData.country === 'ghana' ? 'selected' : ''}>Ghana</option>
              <option value="nigeria" ${this.formData.country === 'nigeria' ? 'selected' : ''}>Nigeria</option>
              <option value="other-africa" ${this.formData.country === 'other-africa' ? 'selected' : ''}>Other African country</option>
              <option value="other" ${this.formData.country === 'other' ? 'selected' : ''}>Other</option>
            </select>
          </div>
          
          <div class="form-group">
            <label for="areaType">Area Type</label>
            <select id="areaType" name="areaType" required>
              <option value="">Select area type...</option>
              <option value="urban" ${this.formData.areaType === 'urban' ? 'selected' : ''}>Urban/City</option>
              <option value="suburban" ${this.formData.areaType === 'suburban' ? 'selected' : ''}>Suburban</option>
              <option value="rural" ${this.formData.areaType === 'rural' ? 'selected' : ''}>Rural/Village</option>
            </select>
          </div>
          
          <div class="form-group">
            <label for="incomeLevel">Household Income Level</label>
            <select id="incomeLevel" name="incomeLevel">
              <option value="low" ${this.formData.incomeLevel === 'low' ? 'selected' : ''}>Low income</option>
              <option value="medium" ${this.formData.incomeLevel === 'medium' ? 'selected' : ''}>Medium income</option>
              <option value="high" ${this.formData.incomeLevel === 'high' ? 'selected' : ''}>High income</option>
            </select>
            <small class="help-text">This helps provide relevant recommendations</small>
          </div>
          
          <div class="form-group">
            <label for="environmentalConcern">Environmental Awareness</label>
            <select id="environmentalConcern" name="environmentalConcern">
              <option value="low" ${this.formData.environmentalConcern === 'low' ? 'selected' : ''}>Just learning</option>
              <option value="medium" ${this.formData.environmentalConcern === 'medium' ? 'selected' : ''}>Somewhat aware</option>
              <option value="high" ${this.formData.environmentalConcern === 'high' ? 'selected' : ''}>Very concerned</option>
            </select>
          </div>
        </fieldset>
      </form>
    `
  }

  setupEventListeners() {
    // Navigation buttons
    this.container.addEventListener('click', (e) => {
      if (e.target.id === 'next-step') {
        this.handleNextStep()
      } else if (e.target.id === 'prev-step') {
        this.handlePreviousStep()
      } else if (e.target.id === 'calculate-btn') {
        this.handleCalculation()
      }
    })

    // Form input changes with AI assistance
    this.container.addEventListener('change', (e) => {
      if (e.target.form && e.target.form.id === 'carbon-form') {
        this.updateFormData(e.target)
        
        // Trigger AI suggestions for fields with ai-field attribute
        if (e.target.hasAttribute('data-ai-field')) {
          this.triggerAIFieldAssistance(e.target)
        }
      }
    })

    // Auto-save and AI assistance on input
    this.container.addEventListener('input', (e) => {
      if (e.target.form && e.target.form.id === 'carbon-form') {
        this.updateFormData(e.target)
        
        // Debounced AI assistance for text inputs
        if (e.target.hasAttribute('data-ai-field') && e.target.type === 'number') {
          clearTimeout(this.aiAssistanceTimeout)
          this.aiAssistanceTimeout = setTimeout(() => {
            this.triggerAIFieldAssistance(e.target)
          }, 1000) // 1 second delay
        }
      }
    })

    // Initialize AI assistance when step renders
    setTimeout(() => {
      this.initializeStepAI()
    }, 500)
  }

  updateFormData(input) {
    this.formData[input.name] = input.value
    // Save to localStorage for persistence
    localStorage.setItem('climateCompanion_formData', JSON.stringify(this.formData))
  }

  // AI-powered form assistance methods
  async initializeStepAI() {
    if (!this.inferenceEngine.initialized) {
      await this.inferenceEngine.initialize()
    }
    
    // Get step-specific AI introduction
    const stepContext = this.getStepContext()
    const introduction = await this.getStepIntroduction(stepContext)
    this.updateAIMessage(introduction)
  }

  getStepContext() {
    const stepNames = ['', 'Energy Usage', 'Transportation', 'Lifestyle & Consumption', 'Location & Context']
    return {
      step: this.currentStep,
      stepName: stepNames[this.currentStep],
      totalSteps: this.totalSteps,
      existingData: this.formData
    }
  }

  async getStepIntroduction(context) {
    const query = `Introduce step ${context.step} of ${context.totalSteps}: ${context.stepName}. Provide brief, encouraging guidance for carbon footprint calculation.`
    
    try {
      const advice = await this.inferenceEngine.getClimateAdvice(query, context)
      return advice.advice || this.getDefaultStepIntroduction(context.step)
    } catch (error) {
      console.log('Using fallback step introduction:', error)
      return this.getDefaultStepIntroduction(context.step)
    }
  }

  getDefaultStepIntroduction(step) {
    const introductions = {
      1: "Let's start with your household energy consumption. This information helps us understand your electricity and cooking fuel usage patterns.",
      2: "Now let's explore how you get around. Transportation is often a significant part of your carbon footprint.",
      3: "Your daily lifestyle choices matter! Let's look at your consumption patterns and habits.",
      4: "Finally, tell us about your location and context. This helps us provide personalized, relevant recommendations."
    }
    return introductions[step] || "Let's continue with your carbon footprint assessment."
  }

  async triggerAIFieldAssistance(field) {
    if (!field.value || !this.inferenceEngine.initialized) {
      return
    }

    const fieldName = field.name
    const fieldValue = field.value
    const context = {
      field: fieldName,
      value: fieldValue,
      step: this.currentStep,
      allData: this.formData
    }

    try {
      const assistance = await this.getFieldAssistance(fieldName, fieldValue, context)
      this.showFieldTip(fieldName, assistance)
    } catch (error) {
      console.log('AI field assistance error:', error)
    }
  }

  async getFieldAssistance(fieldName, value, context) {
    const query = `User entered "${value}" for ${fieldName}. Provide a brief, helpful tip about this choice's environmental impact and potential improvements.`
    
    try {
      const advice = await this.inferenceEngine.getClimateAdvice(query, context)
      return advice.advice || this.getDefaultFieldTip(fieldName, value)
    } catch (error) {
      return this.getDefaultFieldTip(fieldName, value)
    }
  }

  getDefaultFieldTip(fieldName, value) {
    const tips = {
      electricity: {
        low: "Great! Your electricity usage is quite efficient. Consider solar options to reduce it further.",
        medium: "Your electricity usage is typical. LED bulbs and efficient appliances can help reduce it.",
        high: "Consider energy-efficient appliances and solar solutions to reduce your electricity consumption."
      },
      cookingFuel: {
        solar: "Excellent choice! Solar cooking has zero emissions and saves money.",
        gas: "LPG is cleaner than charcoal. Consider solar cooking for even lower emissions.",
        electric: "Electric cooking can be clean if your electricity comes from renewable sources.",
        charcoal: "Consider transitioning to LPG or solar cooking to reduce emissions.",
        firewood: "While renewable, firewood creates indoor air pollution. Consider cleaner alternatives."
      },
      householdSize: {
        small: "Smaller households often have higher per-person emissions. Sharing resources helps!",
        large: "Larger households can be more efficient per person when resources are shared well."
      }
    }

    if (tips[fieldName]) {
      if (fieldName === 'electricity') {
        const usage = parseInt(value)
        if (usage < 100) return tips[fieldName].low
        if (usage < 200) return tips[fieldName].medium
        return tips[fieldName].high
      }
      
      if (fieldName === 'householdSize') {
        const size = parseInt(value)
        return size <= 2 ? tips[fieldName].small : tips[fieldName].large
      }
      
      return tips[fieldName][value] || "Thanks for providing this information!"
    }
    
    return "Your input helps us provide more accurate carbon footprint calculations."
  }

  showFieldTip(fieldName, tip) {
    const tipElement = this.container.querySelector(`#tip-${fieldName}`)
    if (tipElement && tip) {
      tipElement.innerHTML = `
        <div class="ai-tip">
          <span class="ai-icon">💡</span>
          <span class="tip-text">${tip}</span>
        </div>
      `
      tipElement.style.display = 'block'
      
      // Auto-hide after 8 seconds
      setTimeout(() => {
        tipElement.style.display = 'none'
      }, 8000)
    }
  }

  updateAIMessage(message) {
    const messageElement = this.container.querySelector('#ai-message')
    if (messageElement) {
      messageElement.innerHTML = message
    }
  }

  handleNextStep() {
    if (this.validateCurrentStep()) {
      this.currentStep++
      this.render()
      this.setupEventListeners()
    }
  }

  handlePreviousStep() {
    this.currentStep--
    this.render()
    this.setupEventListeners()
  }

  validateCurrentStep() {
    const form = this.container.querySelector('#carbon-form')
    const requiredFields = form.querySelectorAll('[required]')
    
    for (let field of requiredFields) {
      if (!field.value.trim()) {
        field.focus()
        field.style.borderColor = '#ff4757'
        setTimeout(() => {
          field.style.borderColor = ''
        }, 3000)
        return false
      }
    }
    return true
  }

  async handleCalculation() {
    if (!this.validateCurrentStep()) {
      return
    }

    // Show loading state
    const calcButton = this.container.querySelector('#calculate-btn')
    const originalText = calcButton.textContent
    calcButton.textContent = '🧠 Calculating with AI...'
    calcButton.disabled = true

    try {
      // Calculate carbon footprint
      const footprint = this.calculateCarbonFootprint()
      
      // Get AI-powered recommendations
      const aiRecommendations = await this.getAIRecommendations(footprint)
      
      // Display results
      this.displayResults(footprint, aiRecommendations)
      
    } catch (error) {
      console.error('Calculation error:', error)
      this.displayResults(this.calculateCarbonFootprint(), {
        fallback: true,
        recommendations: this.getFallbackRecommendations()
      })
    } finally {
      calcButton.textContent = originalText
      calcButton.disabled = false
    }
  }

  calculateCarbonFootprint() {
    const data = this.formData
    let totalCO2 = 0
    const breakdown = {}

    // Energy calculations (CO2 kg per month)
    const electricityFactor = this.getElectricityFactor(data.country)
    const electricityCO2 = (parseFloat(data.electricity) || 0) * electricityFactor
    breakdown.electricity = electricityCO2

    const cookingCO2 = this.getCookingEmissions(data.cookingFuel, data.householdSize)
    breakdown.cooking = cookingCO2

    const heatingCoolingCO2 = this.getHeatingCoolingEmissions(data.heatingCooling)
    breakdown.heatingCooling = heatingCoolingCO2

    // Transport calculations (CO2 kg per month)
    const transportCO2 = this.getTransportEmissions(data.primaryTransport, data.weeklyDistance, data.carOwnership) * 4.33
    breakdown.transport = transportCO2

    const flightCO2 = this.getFlightEmissions(data.flightFrequency) / 12 // Annual to monthly
    breakdown.flights = flightCO2

    // Lifestyle calculations (CO2 kg per month)
    const dietCO2 = this.getDietEmissions(data.dietType)
    breakdown.diet = dietCO2

    const shoppingCO2 = this.getShoppingEmissions(data.shoppingFrequency, data.incomeLevel)
    breakdown.shopping = shoppingCO2

    // Calculate total
    totalCO2 = electricityCO2 + cookingCO2 + heatingCoolingCO2 + transportCO2 + flightCO2 + dietCO2 + shoppingCO2

    return {
      totalMonthly: Math.round(totalCO2 * 100) / 100,
      totalAnnual: Math.round(totalCO2 * 12 * 100) / 100,
      breakdown: breakdown,
      householdSize: parseInt(data.householdSize) || 1,
      perPerson: Math.round((totalCO2 / (parseInt(data.householdSize) || 1)) * 100) / 100
    }
  }

  async getAIRecommendations(footprint) {
    if (!this.inferenceEngine.initialized) {
      return this.getFallbackRecommendations()
    }

    const context = this.buildContextForAI(footprint)
    const advice = await this.inferenceEngine.getClimateAdvice(context)
    
    return {
      ai: true,
      advice: advice.advice,
      confidence: advice.confidence,
      personalized: this.generatePersonalizedTips(footprint),
      comparison: this.generateComparison(footprint)
    }
  }

  buildContextForAI(footprint) {
    const data = this.formData
    return `User carbon footprint: ${footprint.totalAnnual} kg CO2/year (${footprint.perPerson} kg per person). 
    Location: ${data.country}, ${data.areaType}. 
    Transport: ${data.primaryTransport}, ${data.weeklyDistance}km/week. 
    Energy: ${data.electricity}kWh/month, ${data.cookingFuel} cooking, ${data.heatingCooling} climate control.
    Lifestyle: ${data.dietType} diet, ${data.shoppingFrequency} shopping, ${data.wasteManagement} waste management.
    Income: ${data.incomeLevel}, Environmental awareness: ${data.environmentalConcern}.
    Provide specific, actionable recommendations for reducing carbon footprint.`
  }

  generatePersonalizedTips(footprint) {
    const tips = []
    const data = this.formData
    const breakdown = footprint.breakdown

    // Energy tips
    if (breakdown.electricity > 50) {
      tips.push({
        category: 'Energy',
        tip: 'Consider switching to LED bulbs and unplugging appliances when not in use',
        impact: 'Medium',
        cost: 'Low'
      })
    }

    // Transport tips
    if (breakdown.transport > 100) {
      tips.push({
        category: 'Transport',
        tip: 'Try combining trips or using public transport for longer distances',
        impact: 'High',
        cost: 'Low'
      })
    }

    // Diet tips
    if (data.dietType === 'meat-heavy') {
      tips.push({
        category: 'Diet',
        tip: 'Consider having one meat-free day per week',
        impact: 'Medium',
        cost: 'Low'
      })
    }

    return tips
  }

  generateComparison(footprint) {
    const averages = {
      global: 4000,
      africa: 1200,
      kenya: 800
    }

    return {
      global: {
        value: averages.global,
        comparison: footprint.totalAnnual > averages.global ? 'above' : 'below',
        percentage: Math.round(((footprint.totalAnnual - averages.global) / averages.global) * 100)
      },
      regional: {
        value: averages.africa,
        comparison: footprint.totalAnnual > averages.africa ? 'above' : 'below',
        percentage: Math.round(((footprint.totalAnnual - averages.africa) / averages.africa) * 100)
      },
      country: {
        value: averages.kenya,
        comparison: footprint.totalAnnual > averages.kenya ? 'above' : 'below',
        percentage: Math.round(((footprint.totalAnnual - averages.kenya) / averages.kenya) * 100)
      }
    }
  }

  displayResults(footprint, recommendations) {
    const resultsContainer = this.container.querySelector('#results-container')
    
    resultsContainer.innerHTML = `
      <div class="results-header">
        <h3>Your Carbon Footprint Results</h3>
        <div class="ai-badge ${recommendations.ai ? 'ai-enhanced' : 'fallback'}">
          ${recommendations.ai ? '🧠 ClimateBERT Analysis' : '📋 Standard Analysis'}
        </div>
      </div>
      
      <div class="results-summary">
        <div class="footprint-total">
          <span class="footprint-number">${footprint.totalAnnual}</span>
          <span class="footprint-unit">kg CO₂/year</span>
        </div>
        <div class="footprint-per-person">
          ${footprint.perPerson} kg CO₂ per person per month
        </div>
      </div>
      
      <div class="results-breakdown">
        <h4>Breakdown by Category</h4>
        ${this.renderBreakdownChart(footprint.breakdown)}
      </div>
      
      ${recommendations.ai ? this.renderAIRecommendations(recommendations) : this.renderFallbackRecommendations(recommendations)}
      
      <div class="actions">
        <button type="button" id="save-results" class="action-button">💾 Save Results</button>
        <button type="button" id="share-results" class="action-button">📤 Share</button>
        <button type="button" id="new-calculation" class="action-button">🔄 New Calculation</button>
      </div>
    `
    
    resultsContainer.style.display = 'block'
    resultsContainer.scrollIntoView({ behavior: 'smooth' })
    
    // Save results
    this.results = { footprint, recommendations, timestamp: Date.now() }
    this.saveResults()
  }

  renderBreakdownChart(breakdown) {
    const total = Object.values(breakdown).reduce((sum, val) => sum + val, 0)
    
    return `
      <div class="breakdown-chart">
        ${Object.entries(breakdown).map(([category, value]) => {
          const percentage = total > 0 ? (value / total) * 100 : 0
          return `
            <div class="breakdown-item">
              <div class="breakdown-label">${this.formatCategoryName(category)}</div>
              <div class="breakdown-bar">
                <div class="breakdown-fill" style="width: ${percentage}%"></div>
              </div>
              <div class="breakdown-value">${Math.round(value)} kg</div>
            </div>
          `
        }).join('')}
      </div>
    `
  }

  renderAIRecommendations(recommendations) {
    return `
      <div class="ai-recommendations">
        <h4>🧠 AI-Powered Recommendations</h4>
        <div class="confidence-score">
          Confidence: ${Math.round(recommendations.confidence * 100)}%
        </div>
        <div class="ai-advice">
          ${recommendations.advice}
        </div>
        
        <div class="personalized-tips">
          <h5>Personalized Action Items</h5>
          ${recommendations.personalized.map(tip => `
            <div class="tip-card">
              <div class="tip-category">${tip.category}</div>
              <div class="tip-text">${tip.tip}</div>
              <div class="tip-meta">
                <span class="tip-impact impact-${tip.impact.toLowerCase()}">${tip.impact} Impact</span>
                <span class="tip-cost cost-${tip.cost.toLowerCase()}">${tip.cost} Cost</span>
              </div>
            </div>
          `).join('')}
        </div>
        
        <div class="comparison-section">
          <h5>How You Compare</h5>
          <div class="comparison-grid">
            <div class="comparison-item">
              <div class="comparison-label">Global Average</div>
              <div class="comparison-value">${recommendations.comparison.global.value} kg CO₂</div>
              <div class="comparison-status ${recommendations.comparison.global.comparison}">
                ${Math.abs(recommendations.comparison.global.percentage)}% ${recommendations.comparison.global.comparison}
              </div>
            </div>
            <div class="comparison-item">
              <div class="comparison-label">African Average</div>
              <div class="comparison-value">${recommendations.comparison.regional.value} kg CO₂</div>
              <div class="comparison-status ${recommendations.comparison.regional.comparison}">
                ${Math.abs(recommendations.comparison.regional.percentage)}% ${recommendations.comparison.regional.comparison}
              </div>
            </div>
          </div>
        </div>
      </div>
    `
  }

  renderFallbackRecommendations(recommendations) {
    return `
      <div class="fallback-recommendations">
        <h4>📋 Recommendations</h4>
        <div class="recommendations-list">
          ${recommendations.recommendations.map(rec => `
            <div class="recommendation-item">
              <div class="rec-icon">${rec.icon}</div>
              <div class="rec-content">
                <div class="rec-title">${rec.title}</div>
                <div class="rec-description">${rec.description}</div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `
  }

  // Utility methods for emission calculations
  getElectricityFactor(country) {
    const factors = {
      'kenya': 0.31,
      'uganda': 0.12,
      'tanzania': 0.28,
      'ethiopia': 0.02,
      'ghana': 0.35,
      'nigeria': 0.45,
      'other-africa': 0.25,
      'other': 0.40
    }
    return factors[country] || 0.40
  }

  getCookingEmissions(fuel, householdSize) {
    const emissions = {
      'charcoal': 120,
      'firewood': 80,
      'gas': 30,
      'electric': 20,
      'solar': 0
    }
    return (emissions[fuel] || 30) * (householdSize || 1) / 4
  }

  getHeatingCoolingEmissions(type) {
    const emissions = {
      'none': 0,
      'fan': 15,
      'ac': 80,
      'solar-fan': 0
    }
    return emissions[type] || 0
  }

  getTransportEmissions(transport, distance, ownership) {
    const factors = {
      'walk': 0,
      'bicycle': 0,
      'matatu': 0.05,
      'boda': 0.08,
      'car': 0.15,
      'taxi': 0.12
    }
    
    let emissions = (factors[transport] || 0.05) * (distance || 0)
    
    // Add car ownership emissions
    if (ownership === 'personal') emissions += 50
    if (ownership === 'multiple') emissions += 120
    
    return emissions
  }

  getFlightEmissions(frequency) {
    const emissions = {
      'none': 0,
      'rare': 800,
      'occasional': 2000,
      'frequent': 5000
    }
    return emissions[frequency] || 0
  }

  getDietEmissions(dietType) {
    const emissions = {
      'vegan': 30,
      'vegetarian': 45,
      'mixed': 70,
      'meat-heavy': 120
    }
    return emissions[dietType] || 70
  }

  getShoppingEmissions(frequency, income) {
    const base = {
      'minimal': 20,
      'moderate': 50,
      'frequent': 100,
      'excessive': 200
    }
    
    const multiplier = {
      'low': 0.5,
      'medium': 1.0,
      'high': 2.0
    }
    
    return (base[frequency] || 50) * (multiplier[income] || 1.0)
  }

  getFallbackRecommendations() {
    return {
      fallback: true,
      recommendations: [
        {
          icon: '💡',
          title: 'Switch to LED Lighting',
          description: 'Replace traditional bulbs with LED lights to reduce electricity consumption by up to 80%'
        },
        {
          icon: '🚌',
          title: 'Use Public Transport',
          description: 'Take matatu or public buses for longer trips to reduce personal transport emissions'
        },
        {
          icon: '🌱',
          title: 'Eat More Plant-Based Foods',
          description: 'Include more vegetables and legumes in your diet to reduce food-related emissions'
        },
        {
          icon: '♻️',
          title: 'Practice Waste Reduction',
          description: 'Reduce, reuse, and recycle to minimize waste and lower your environmental impact'
        }
      ]
    }
  }

  formatCategoryName(category) {
    const names = {
      'electricity': 'Electricity',
      'cooking': 'Cooking Fuel',
      'heatingCooling': 'Climate Control',
      'transport': 'Transportation',
      'flights': 'Air Travel',
      'diet': 'Food & Diet',
      'shopping': 'Shopping & Goods'
    }
    return names[category] || category
  }

  saveResults() {
    localStorage.setItem('climateCompanion_results', JSON.stringify(this.results))
  }

  loadSavedResults() {
    const saved = localStorage.getItem('climateCompanion_results')
    if (saved) {
      this.results = JSON.parse(saved)
    }
    
    const savedForm = localStorage.getItem('climateCompanion_formData')
    if (savedForm) {
      this.formData = JSON.parse(savedForm)
    }
  }

  updateLanguage(language) {
    this.currentLanguage = language
    this.render()
    this.setupEventListeners()
  }
}
