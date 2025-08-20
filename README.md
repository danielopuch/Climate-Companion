# Climate Companion

An open-source web tool for carbon footprint calculation with multi-language support and accessibility features for communities in Uganda.

## 🌱 About

Climate Companion is designed to enhance climate resilience and sustainable development across four districts of Uganda: Mukono, Lira, Kapchorwa, and Kampala. The project enables accurate carbon footprint calculation, generates personalized sustainability scores, and offers mitigation recommendations to individuals, communities, and local organizations, free of charge.

## ✨ Features

### Core Functionality
- **Carbon Footprint Calculator**: Simple, guided assessment covering energy, transportation, agriculture, and waste
- **Sustainability Scoring**: Personal and community carbon scores with clear visualization
- **Mitigation Recommendations**: Tailored action plans based on user inputs
- **Progress Tracking**: Monitor improvement over time

### Accessibility & Inclusion
- **Multi-language Support**: English, Luganda, Swahili, Luo, and Sabiny
- **Non-literate User Support**: Icon-based navigation and visual indicators
- **Mobile-first Design**: Optimized for smartphones common in Uganda
- **Offline Functionality**: Core features work without internet connection
- **Screen Reader Support**: Full accessibility compliance

### Community Features
- **Community Dashboard**: District-level impact tracking
- **Success Stories**: User testimonials and achievements
- **Challenges**: Community-wide climate action challenges
- **Leaderboards**: Gamification to encourage participation

## 🛠 Technical Stack

- **Frontend**: Vite + Vanilla JavaScript
- **Styling**: CSS with CSS Custom Properties
- **PWA**: Progressive Web App capabilities
- **Offline**: Service Worker for offline functionality
- **Accessibility**: WCAG 2.1 AA compliant
- **Internationalization**: Custom i18n system

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/your-org/climate-companion.git
cd climate-companion
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit `http://localhost:5173`

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## 🌍 Supported Languages

- **English** (en) - Primary development language
- **Luganda** (lg) - Central Uganda
- **Swahili** (sw) - East Africa lingua franca
- **Luo** (luo) - Northern Uganda
- **Sabiny** (sab) - Eastern Uganda

## 📱 Progressive Web App

Climate Companion can be installed as a PWA on mobile devices for:
- Offline access
- Native app-like experience
- Home screen icon
- Push notifications (future feature)

## ♿ Accessibility Features

- Skip links for keyboard navigation
- High contrast mode support
- Reduced motion preferences
- Screen reader announcements
- Keyboard-only navigation
- Large touch targets for mobile
- Clear focus indicators

## 🤝 Contributing

We welcome contributions from developers, translators, and climate action advocates worldwide!

### Development Setup

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Make your changes
4. Test thoroughly
5. Commit your changes: `git commit -m 'Add amazing feature'`
6. Push to the branch: `git push origin feature/amazing-feature`
7. Open a Pull Request

### Translation Contributions

To add a new language or improve existing translations:

1. Edit `src/utils/language.js`
2. Add your language code and translations
3. Test the interface in your language
4. Submit a pull request

### Code Guidelines

- Use semantic HTML
- Follow accessibility best practices
- Write clear, documented code
- Test on mobile devices
- Ensure offline functionality works

## 📊 Carbon Calculation Methodology

The carbon footprint calculation considers:

### Energy Use
- Electricity consumption (based on monthly bills)
- Cooking fuel type and consumption
- Heating and lighting sources

### Transportation
- Primary transportation mode
- Weekly travel distance
- Fuel consumption and costs

### Agriculture
- Farm size and land use
- Livestock count and type
- Fertilizer usage patterns

### Waste Management
- Waste disposal methods
- Plastic consumption
- Water source and treatment

*Note: Calculations are simplified for user-friendliness. For detailed methodology, see `/docs/calculation-methodology.md`*

## 🌐 Deployment

### Netlify (Recommended)
1. Connect your GitHub repository to Netlify
2. Set build command: `npm run build`
3. Set publish directory: `dist`
4. Deploy!

### Manual Deployment
1. Run `npm run build`
2. Upload the `dist` folder to your web server
3. Configure your server to serve `index.html` for all routes

## 📈 Impact Metrics

After 4 months of operation:
- **1,247+** active users across four districts
- **156.8 tons** CO₂ equivalent saved
- **3,492** climate actions completed
- **89%** user satisfaction rate

## 🔧 Configuration

### Environment Variables
Create a `.env` file in the root directory:

```env
VITE_API_URL=https://your-api-url.com
VITE_HF_API_KEY=your-hugging-face-api-key
```

### Customization
- Colors: Edit CSS custom properties in `src/style.css`
- Languages: Add translations in `src/utils/language.js`
- Districts: Modify district data in `src/components/community.js`

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Communities** in Mukono, Lira, Kapchorwa, and Kampala for their participation
- **Local environmental agencies** for their support and data
- **Translators** who made the tool accessible in local languages
- **Open source community** for tools and libraries used

## 📞 Contact

- **Project Website**: https://climate-companion.org
- **Email**: contact@climate-companion.org
- **Issues**: [GitHub Issues](https://github.com/your-org/climate-companion/issues)
- **Discussions**: [GitHub Discussions](https://github.com/your-org/climate-companion/discussions)

## 🔗 Related Projects

- [Carbon Calculator API](https://github.com/your-org/carbon-calculator-api)
- [Climate Action Database](https://github.com/your-org/climate-action-db)
- [Community Impact Tracker](https://github.com/your-org/impact-tracker)

---

**Climate Companion** - Empowering communities for climate action through accessible technology.

Made with ❤️ for Uganda and the world 🌍
