# ClimateBERT Integration Guide

## Overview
Climate Companion now integrates with ClimateBERT, a specialized AI model trained on climate science literature. This provides intelligent, context-aware climate advice powered by cutting-edge AI.

## What's Included

### 🧠 ClimateBERT Model
- **Model**: `climatebert/distilroberta-base-climate-f`
- **Purpose**: Climate text classification and understanding
- **Size**: ~82MB (efficient for web deployment)
- **Capabilities**: Understands climate terminology and context

### 🎯 T5-Small Text Generation
- **Model**: `Xenova/t5-small`
- **Purpose**: Generating personalized climate advice
- **Size**: ~60MB
- **Capabilities**: Creates contextual responses based on user data

## Integration Details

### Dependencies Installed
```bash
npm install @xenova/transformers onnxruntime-web
```

### Key Files Modified
1. **`src/utils/climate-inference.js`** - Enhanced with ClimateBERT integration
2. **`src/components/greenai.js`** - Updated to show AI status and enhanced responses
3. **`src/style.css`** - Added AI chat styling
4. **`package.json`** - Added AI dependencies

## Features

### 🔄 Hybrid System
- **AI-Powered**: Uses ClimateBERT for advanced query understanding
- **Rule-Based Fallback**: Maintains scientific accuracy for calculations
- **Graceful Degradation**: Falls back to rules if AI unavailable

### 🎯 Smart Classification
- Analyzes user queries with climate-specific understanding
- Provides confidence scores for AI recommendations
- Categorizes climate topics automatically

### 📊 Enhanced Responses
- **Source Attribution**: Shows whether advice comes from AI or rules
- **Confidence Scores**: Displays AI confidence levels
- **Personalization**: Considers user's carbon footprint and location

## Testing

### Live Demo
1. Start the development server: `npm run dev`
2. Open http://localhost:5173 in your browser
3. Click "Start Climate Journey" to interact with the AI

### Direct Testing
1. Open `test-climatebert.html` in your browser
2. Test ClimateBERT responses directly
3. See detailed JSON output of AI analysis

## AI Status Indicators

The AI chat header shows the current status:

- 🧠 **"ClimateBERT powered"** - AI models loaded successfully
- 📋 **"Rule-based mode"** - AI unavailable, using fallback
- 🔄 **"Initializing ClimateBERT..."** - Loading AI models

## Performance

### Model Loading Times
- **ClimateBERT**: ~3-10 seconds (first load)
- **T5-Small**: ~2-5 seconds (first load)
- **Subsequent queries**: ~50-200ms

### Memory Usage
- **Light load**: 100-500MB RAM
- **Optimized for web**: WASM-based inference
- **Caching**: Models cached after first load

## Browser Support

### Requirements
- **WebAssembly**: Required for AI inference
- **Web Workers**: Required for background processing
- **Modern Browser**: Chrome 88+, Firefox 89+, Safari 14+

### Fallback
- Automatic fallback to rule-based system
- No functionality lost if AI unavailable
- Transparent operation for users

## Configuration

### Environment Detection
The system automatically detects:
- WebAssembly support
- Available memory
- Processing capabilities

### Model Selection
Current models optimized for:
- Fast loading
- Low memory usage
- High accuracy on climate topics
- Web deployment

## Future Enhancements

### Phase 2 (Next 3 months)
- Fine-tuned climate models
- Additional language support
- Image analysis capabilities

### Phase 3 (6-12 months)
- Larger models (Llama 2 7B)
- Learning from user feedback
- Advanced personalization

## Troubleshooting

### AI Not Loading
1. Check browser console for errors
2. Verify WebAssembly support
3. Check available memory (minimum 2GB recommended)
4. Clear browser cache and reload

### Slow Performance
1. Close other browser tabs
2. Use desktop browser (mobile may be slower)
3. Wait for initial model caching
4. Check network connection for first load

### Fallback Mode
- System automatically uses rule-based advice
- No action needed from user
- Still provides accurate climate guidance

## Impact

This integration brings state-of-the-art climate AI to your web browser while maintaining:
- ✅ Privacy (runs locally)
- ✅ Accessibility (graceful fallback)
- ✅ Accuracy (scientific rule-based backup)
- ✅ Transparency (shows AI confidence and source)

The Climate Companion is now powered by specialized climate science AI while remaining accessible and trustworthy for all users.
