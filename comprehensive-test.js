// Comprehensive ClimateBERT Integration Test
// Run this in the browser console at http://localhost:5173/test-live.html

console.log('🧪 COMPREHENSIVE CLIMATEBERT INTEGRATION TEST');
console.log('===============================================\n');

async function runFullIntegrationTest() {
    const results = {
        browserSupport: false,
        engineInitialized: false,
        aiActive: false,
        modelsLoaded: false,
        testsPassed: 0,
        totalTests: 0,
        errors: []
    };
    
    try {
        // 1. Browser Environment Check
        console.log('1️⃣ BROWSER ENVIRONMENT CHECK');
        console.log('-----------------------------');
        
        const hasWebAssembly = typeof WebAssembly !== 'undefined';
        const hasWorkers = typeof Worker !== 'undefined';
        const hasMemory = navigator.deviceMemory >= 2 || !navigator.deviceMemory;
        
        console.log(`WebAssembly Support: ${hasWebAssembly ? '✅' : '❌'}`);
        console.log(`Web Workers: ${hasWorkers ? '✅' : '❌'}`);
        console.log(`Memory: ${navigator.deviceMemory || 'Unknown'}GB ${hasMemory ? '✅' : '⚠️'}`);
        console.log(`Browser: ${navigator.userAgent.split(' ')[0]}`);
        
        results.browserSupport = hasWebAssembly && hasWorkers;
        console.log(`Overall Browser Support: ${results.browserSupport ? '✅ COMPATIBLE' : '❌ LIMITED'}\n`);
        
        // 2. Module Loading Test
        console.log('2️⃣ MODULE LOADING TEST');
        console.log('----------------------');
        
        const { ClimateInferenceEngine } = await import('./src/utils/climate-inference.js');
        console.log('✅ ClimateInferenceEngine imported successfully');
        
        // 3. Engine Initialization
        console.log('\n3️⃣ ENGINE INITIALIZATION TEST');
        console.log('------------------------------');
        
        const engine = new ClimateInferenceEngine();
        console.log('✅ Engine instance created');
        
        console.log('🔄 Initializing ClimateBERT models...');
        const initStart = Date.now();
        
        await engine.initialize();
        
        const initTime = Date.now() - initStart;
        results.engineInitialized = engine.initialized;
        results.aiActive = !engine.models.fallbackMode;
        results.modelsLoaded = engine.models.classifier && engine.models.advisor;
        
        console.log(`✅ Engine initialized in ${initTime}ms`);
        console.log(`   Status: ${engine.initialized ? 'SUCCESS' : 'FAILED'}`);
        console.log(`   Mode: ${engine.models.fallbackMode ? 'RULE-BASED FALLBACK' : 'AI-POWERED'}`);
        
        if (!engine.models.fallbackMode) {
            console.log('🧠 ClimateBERT Models:');
            console.log(`   Classifier: ${engine.models.classifier ? '✅ LOADED' : '❌ FAILED'}`);
            console.log(`   Advisor: ${engine.models.advisor ? '✅ LOADED' : '❌ FAILED'}`);
        }
        
        // 4. Functionality Tests
        console.log('\n4️⃣ FUNCTIONALITY TESTS');
        console.log('----------------------');
        
        const testScenarios = [
            {
                name: 'Transportation Advice',
                query: 'How can I reduce my transportation carbon footprint?',
                context: {
                    carbonFootprint: { transport: 2.8, total: 8.2 },
                    location: { country: 'US', district: 'California' },
                    lifestyle: { transport: 'car' }
                },
                expectedType: ['advice', 'calculation']
            },
            {
                name: 'Energy Efficiency', 
                query: 'What are the best ways to save energy at home?',
                context: {
                    carbonFootprint: { energy: 3.5, total: 7.8 },
                    location: { country: 'Uganda', district: 'Kampala' }
                },
                expectedType: ['advice']
            },
            {
                name: 'General Climate Action',
                query: 'Help me understand what I can do about climate change',
                context: {
                    carbonFootprint: { total: 6.5 },
                    location: { country: 'Canada' }
                },
                expectedType: ['advice']
            },
            {
                name: 'Carbon Calculation',
                query: 'Calculate carbon footprint for 50 miles of driving',
                context: {
                    transport: { distance: 50, type: 'car' }
                },
                expectedType: ['calculation']
            },
            {
                name: 'Empty Query Handling',
                query: '',
                context: {},
                expectedType: ['advice', 'error']
            }
        ];
        
        for (let i = 0; i < testScenarios.length; i++) {
            const test = testScenarios[i];
            results.totalTests++;
            
            console.log(`\n📋 Test ${i + 1}: ${test.name}`);
            console.log(`   Query: "${test.query || '(empty)'}"`);
            
            try {
                const queryStart = Date.now();
                const advice = await engine.getClimateAdvice(test.query, test.context);
                const queryTime = Date.now() - queryStart;
                
                const typeMatch = test.expectedType.includes(advice.type);
                const hasContent = advice.content && advice.content !== '';
                const hasValidConfidence = typeof advice.confidence === 'number' && advice.confidence >= 0 && advice.confidence <= 1;
                
                console.log(`   ⏱️  Response Time: ${queryTime}ms`);
                console.log(`   🎯 Type: ${advice.type} ${typeMatch ? '✅' : '⚠️'}`);
                console.log(`   🔍 Source: ${advice.source}`);
                console.log(`   📊 Confidence: ${(advice.confidence * 100).toFixed(1)}%`);
                
                if (advice.category) {
                    console.log(`   🏷️  Category: ${advice.category}`);
                }
                
                if (advice.source === 'climatebert-enhanced') {
                    console.log('   🧠 ClimateBERT Response Detected!');
                }
                
                if (typeMatch && hasContent && hasValidConfidence) {
                    console.log('   ✅ TEST PASSED');
                    results.testsPassed++;
                } else {
                    console.log('   ⚠️  TEST PARTIALLY PASSED');
                    results.testsPassed += 0.5;
                }
                
                // Show sample content
                const sampleContent = typeof advice.content === 'string' 
                    ? advice.content.substring(0, 60) + '...'
                    : 'Object response';
                console.log(`   💡 Sample: "${sampleContent}"`);
                
            } catch (error) {
                console.log(`   ❌ TEST FAILED: ${error.message}`);
                results.errors.push(`${test.name}: ${error.message}`);
            }
        }
        
        // 5. Performance Test
        console.log('\n5️⃣ PERFORMANCE TEST');
        console.log('-------------------');
        
        const perfQuery = "What's the best way to reduce my carbon footprint?";
        const perfContext = { carbonFootprint: { total: 8.0 } };
        const perfRuns = 3;
        const times = [];
        
        for (let i = 0; i < perfRuns; i++) {
            const start = Date.now();
            await engine.getClimateAdvice(perfQuery, perfContext);
            times.push(Date.now() - start);
        }
        
        const avgTime = times.reduce((a, b) => a + b, 0) / times.length;
        const minTime = Math.min(...times);
        const maxTime = Math.max(...times);
        
        console.log(`Average Response Time: ${avgTime.toFixed(1)}ms`);
        console.log(`Min: ${minTime}ms, Max: ${maxTime}ms`);
        console.log(`Performance: ${avgTime < 100 ? '⚡ EXCELLENT' : avgTime < 500 ? '✅ GOOD' : avgTime < 2000 ? '⚠️ ACCEPTABLE' : '❌ SLOW'}`);
        
        // 6. Final Summary
        console.log('\n🏆 INTEGRATION TEST SUMMARY');
        console.log('===========================');
        console.log(`Browser Support: ${results.browserSupport ? '✅ YES' : '❌ NO'}`);
        console.log(`Engine Initialized: ${results.engineInitialized ? '✅ YES' : '❌ NO'}`);
        console.log(`AI Active: ${results.aiActive ? '🧠 YES (ClimateBERT)' : '📋 NO (Fallback)'}`);
        console.log(`Models Loaded: ${results.modelsLoaded ? '✅ YES' : '❌ NO'}`);
        console.log(`Tests Passed: ${results.testsPassed}/${results.totalTests} (${((results.testsPassed/results.totalTests)*100).toFixed(1)}%)`);
        console.log(`Average Performance: ${avgTime.toFixed(1)}ms`);
        
        if (results.errors.length > 0) {
            console.log('\n⚠️  ERRORS ENCOUNTERED:');
            results.errors.forEach(error => console.log(`   - ${error}`));
        }
        
        const overallSuccess = results.engineInitialized && (results.testsPassed / results.totalTests) >= 0.8;
        console.log(`\n🎯 OVERALL RESULT: ${overallSuccess ? '✅ SUCCESS' : '⚠️ PARTIAL SUCCESS'}`);
        
        if (results.aiActive) {
            console.log('\n🎉 CLIMATEBERT INTEGRATION: ✅ ACTIVE AND WORKING!');
        } else {
            console.log('\n🔄 FALLBACK MODE: System working with rule-based engine');
        }
        
        return results;
        
    } catch (error) {
        console.error('❌ CRITICAL TEST FAILURE:', error);
        console.error('Stack:', error.stack);
        results.errors.push(`Critical: ${error.message}`);
        return results;
    }
}

// Auto-run if in browser
if (typeof window !== 'undefined') {
    runFullIntegrationTest().then(results => {
        console.log('\n📊 Test completed. Results:', results);
        window.testResults = results;
    });
} else {
    console.log('Run this script in a browser environment');
}
