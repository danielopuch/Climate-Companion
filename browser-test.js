// Browser Console Test for ClimateBERT Integration
// Copy and paste this into the browser console at http://localhost:5173

(async function testClimateBERT() {
    console.log('🧪 Testing ClimateBERT Integration in Browser...\n');
    
    try {
        // Import the climate inference engine
        const { ClimateInferenceEngine } = await import('./src/utils/climate-inference.js');
        
        console.log('1️⃣ Creating Climate Inference Engine...');
        const engine = new ClimateInferenceEngine();
        
        console.log('2️⃣ Checking browser capabilities...');
        const canUseAI = engine.canUseAI();
        console.log(`   - WebAssembly: ${typeof WebAssembly !== 'undefined' ? '✅' : '❌'}`);
        console.log(`   - Web Workers: ${typeof Worker !== 'undefined' ? '✅' : '❌'}`);
        console.log(`   - Memory: ${navigator.deviceMemory ? navigator.deviceMemory + 'GB' : 'Unknown'}`);
        console.log(`   - Can use AI: ${canUseAI ? '✅' : '❌'}`);
        
        console.log('\n3️⃣ Initializing ClimateBERT models...');
        const startTime = Date.now();
        
        await engine.initialize();
        
        const initTime = Date.now() - startTime;
        console.log(`   - Initialization time: ${initTime}ms`);
        console.log(`   - Engine initialized: ${engine.initialized ? '✅' : '❌'}`);
        console.log(`   - Fallback mode: ${engine.models.fallbackMode ? '⚠️ Yes' : '✅ No'}`);
        
        if (!engine.models.fallbackMode) {
            console.log('🧠 ClimateBERT Models Status:');
            console.log(`   - Classifier: ${engine.models.classifier ? '✅ Loaded' : '❌ Failed'}`);
            console.log(`   - Advisor: ${engine.models.advisor ? '✅ Loaded' : '❌ Failed'}`);
        }
        
        console.log('\n4️⃣ Testing Climate Advice Generation...');
        
        const testCases = [
            {
                name: "Transportation Query",
                query: "How can I reduce my carbon footprint from transportation?",
                context: {
                    carbonFootprint: { transport: 2.8, total: 7.5 },
                    location: { country: 'US', district: 'California' }
                }
            },
            {
                name: "Energy Efficiency",
                query: "What are the best ways to make my home more energy efficient?",
                context: {
                    carbonFootprint: { energy: 3.5, total: 8.2 },
                    location: { country: 'Uganda', district: 'Kampala' }
                }
            },
            {
                name: "General Climate Action",
                query: "I want to help fight climate change, what should I do?",
                context: {
                    carbonFootprint: { total: 6.8 },
                    location: { country: 'Canada' }
                }
            }
        ];
        
        for (const testCase of testCases) {
            console.log(`\n📋 Testing: ${testCase.name}`);
            console.log(`   Query: "${testCase.query}"`);
            
            try {
                const queryStart = Date.now();
                const advice = await engine.getClimateAdvice(testCase.query, testCase.context);
                const queryTime = Date.now() - queryStart;
                
                console.log(`   ⏱️  Response time: ${queryTime}ms`);
                console.log(`   🎯 Type: ${advice.type}`);
                console.log(`   🔍 Source: ${advice.source}`);
                console.log(`   📊 Confidence: ${(advice.confidence * 100).toFixed(1)}%`);
                
                if (advice.category) {
                    console.log(`   🏷️  Category: ${advice.category}`);
                }
                
                const content = typeof advice.content === 'string' 
                    ? advice.content.substring(0, 80) + '...'
                    : JSON.stringify(advice.content).substring(0, 80) + '...';
                console.log(`   💡 Content: ${content}`);
                
                // Log full response for detailed inspection
                console.log('   📄 Full Response:', advice);
                
            } catch (error) {
                console.error(`   ❌ Error: ${error.message}`);
            }
        }
        
        console.log('\n5️⃣ Testing Edge Cases...');
        
        // Test calculation queries
        try {
            const calcAdvice = await engine.getClimateAdvice(
                "Calculate my carbon footprint for flying 1000 miles",
                { transport: { distance: 1000, type: 'flight' } }
            );
            console.log('   🧮 Calculation query:', calcAdvice.type, calcAdvice.source);
        } catch (error) {
            console.error('   ❌ Calculation test failed:', error.message);
        }
        
        // Test empty query
        try {
            const emptyAdvice = await engine.getClimateAdvice("", {});
            console.log('   📝 Empty query handled:', emptyAdvice.source);
        } catch (error) {
            console.error('   ❌ Empty query test failed:', error.message);
        }
        
        console.log('\n✅ ClimateBERT Integration Test Complete!');
        console.log('\n📊 FINAL SUMMARY:');
        console.log(`   - Browser Support: ${canUseAI ? '✅ Full' : '⚠️ Limited'}`);
        console.log(`   - AI Status: ${engine.models.fallbackMode ? '⚠️ Fallback' : '🧠 ClimateBERT Active'}`);
        console.log(`   - Engine Health: ${engine.initialized ? '✅ Healthy' : '❌ Failed'}`);
        console.log(`   - Performance: ${engine.models.fallbackMode ? '⚡ Fast (Rule-based)' : '🧠 AI-Powered'}`);
        
        return {
            success: true,
            aiActive: !engine.models.fallbackMode,
            browserSupport: canUseAI,
            engine: engine
        };
        
    } catch (error) {
        console.error('❌ Test Failed:', error);
        console.error('Stack trace:', error.stack);
        return { success: false, error: error.message };
    }
})();
