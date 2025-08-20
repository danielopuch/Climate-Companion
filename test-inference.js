// ClimateBERT Integration Test Script
import { ClimateInferenceEngine } from './src/utils/climate-inference.js';

console.log('🧪 Testing ClimateBERT Integration...\n');

async function testClimateInference() {
    try {
        console.log('1️⃣ Initializing Climate Inference Engine...');
        const engine = new ClimateInferenceEngine();
        
        console.log('2️⃣ Loading ClimateBERT models...');
        await engine.initialize();
        
        // Check initialization status
        if (engine.initialized) {
            console.log('✅ Engine initialized successfully!');
        } else {
            console.log('❌ Engine failed to initialize');
            return;
        }
        
        // Check AI availability
        if (engine.models.fallbackMode) {
            console.log('⚠️  Running in fallback mode (AI models not available)');
        } else {
            console.log('🧠 ClimateBERT models loaded successfully!');
            console.log(`   - Classifier: ${engine.models.classifier ? '✅' : '❌'}`);
            console.log(`   - Advisor: ${engine.models.advisor ? '✅' : '❌'}`);
        }
        
        console.log('\n3️⃣ Testing climate advice generation...');
        
        // Test scenarios
        const testQueries = [
            {
                query: "How can I reduce my transportation carbon footprint?",
                context: {
                    carbonFootprint: { transport: 3.2, total: 8.5 },
                    location: { country: 'US', district: 'California' },
                    lifestyle: { transport: 'car', energy: 'mixed' }
                }
            },
            {
                query: "What are the best ways to save energy at home?",
                context: {
                    carbonFootprint: { energy: 4.1, total: 9.2 },
                    location: { country: 'Uganda', district: 'Kampala' },
                    lifestyle: { energy: 'grid', transport: 'public' }
                }
            },
            {
                query: "Help me understand climate change impacts",
                context: {
                    carbonFootprint: { total: 6.5 },
                    location: { country: 'Canada' }
                }
            }
        ];
        
        for (let i = 0; i < testQueries.length; i++) {
            const { query, context } = testQueries[i];
            console.log(`\n📋 Test ${i + 1}: "${query}"`);
            
            try {
                const startTime = Date.now();
                const advice = await engine.getClimateAdvice(query, context);
                const duration = Date.now() - startTime;
                
                console.log(`⏱️  Response time: ${duration}ms`);
                console.log(`🎯 Type: ${advice.type}`);
                console.log(`🔍 Source: ${advice.source}`);
                console.log(`📊 Confidence: ${(advice.confidence * 100).toFixed(1)}%`);
                
                if (advice.category) {
                    console.log(`🏷️  Category: ${advice.category}`);
                }
                
                console.log(`💡 Advice: ${typeof advice.content === 'string' ? advice.content.substring(0, 100) + '...' : 'Object response'}`);
                
            } catch (error) {
                console.log(`❌ Error: ${error.message}`);
            }
        }
        
        console.log('\n4️⃣ Testing calculation queries...');
        
        const calcQuery = "Calculate my carbon footprint for driving 50 miles";
        const calcContext = { transport: { distance: 50, type: 'car' } };
        
        try {
            const calcResult = await engine.getClimateAdvice(calcQuery, calcContext);
            console.log(`🧮 Calculation result: ${calcResult.source}`);
            console.log(`📊 Type: ${calcResult.type}`);
        } catch (error) {
            console.log(`❌ Calculation error: ${error.message}`);
        }
        
        console.log('\n✅ ClimateBERT integration test completed!');
        
        // Summary
        console.log('\n📊 TEST SUMMARY:');
        console.log(`- Engine Status: ${engine.initialized ? 'Initialized' : 'Failed'}`);
        console.log(`- AI Mode: ${engine.models.fallbackMode ? 'Fallback' : 'ClimateBERT'}`);
        console.log(`- Models Available: ${engine.models.classifier && engine.models.advisor ? 'Both' : 'Limited'}`);
        console.log(`- Browser Support: ${engine.canUseAI() ? 'Compatible' : 'Limited'}`);
        
    } catch (error) {
        console.error('❌ Test failed:', error);
        console.error('Stack:', error.stack);
    }
}

// Run the test
testClimateInference().catch(console.error);
