# Lumora - Premium Workflow Automation Platform

Built with Next.js 15 • React 19 • TypeScript • Tailwind CSS • Framer Motion

## 🚀 Overview

**Lumora** is a premium SaaS workflow automation platform built with cutting-edge technologies. It showcases modern web development practices with a beautiful, interactive UI that demonstrates the power of Next.js 15, React 19, and Framer Motion.

This project is a **production-ready demo** that serves as a portfolio piece, demonstrating:
- Enterprise-grade architecture
- Premium UI/UX design
- Advanced animation techniques
- Scalable component structure
- Modern development practices

## ✨ Key Features

### 🎨 **6 Premium Themes**
- **Light** - Clean and minimal daytime theme
- **Dark** - Sleek dark mode for night owls
- **Glass** - Frosted glass with cyan accents
- **Midnight** - Deep purple cosmic vibes
- **Aurora** - Northern lights inspired (green/blue/purple)
- **Cyber** - Neon pink cyberpunk aesthetic

### 🎯 **Core Features**
- ✅ **Interactive Demo Dashboard** - Fully functional dashboard with real-time stats, workflows, and analytics
- ✅ **Premium Background System** - Animated mesh gradients, floating orbs, mouse-tracking glow effects
- ✅ **Glassmorphism Design** - Beautiful frosted glass effects throughout
- ✅ **Advanced Animations** - Smooth Framer Motion animations with spring physics
- ✅ **Responsive Design** - Pixel-perfect on all devices (320px to 4K)
- ✅ **Modal System** - Create workflows, manage integrations, invite team members
- ✅ **Resource Pages** - Documentation, tutorials, code examples with real links
- ✅ **Search Functionality** - Live search in dashboard and navigation
- ✅ **Theme Persistence** - LocalStorage theme saving with smooth transitions

### 📊 **Demo Dashboard Includes**
- Real-time workflow monitoring
- Analytics cards with trend indicators
- Activity feed with status badges
- Task management with priority levels
- Quick actions panel
- Storage & usage tracking
- Team collaboration features

### 🎓 **Resources Section**
- **Documentation** - Comprehensive guides with third-party links (Next.js, React Flow, MDN)
- **Tutorials** - Video tutorials with YouTube integration
- **Code Examples** - Copy-paste ready code snippets with syntax highlighting
- **Community** - Links to Discord, GitHub, Stack Overflow

## 🛠️ Tech Stack

### Frontend
- **Next.js 15** - React framework with App Router
- **React 19** - Latest React with concurrent features
- **TypeScript** - Type-safe development
- **Tailwind CSS v4** - Utility-first CSS with custom design system
- **Framer Motion** - Advanced animation library
- **Lucide Icons** - Beautiful icon system

### Features
- Server Components & Client Components
- CSS Variables for theming
- LocalStorage for persistence
- Smooth scroll & parallax effects
- Modal system with backdrop blur
- Form handling with validation

## 📦 Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/lumora.git
cd lumora

# Install dependencies
npm install

# Install Lucide React icons
npm install lucide-react

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## 🚀 Quick Start

1. **Clone and install**
   ```bash
   npm install
   npm install lucide-react
   ```

2. **Start development server**
   ```bash
   npm run dev
   ```

3. **Open browser**
   Navigate to `http://localhost:3000`

4. **Explore features**
   - Click theme icon (top-right) to switch between 6 themes
   - Click "Dashboard" to see the interactive demo
   - Click "Watch Demo" or "Get Started" modals
   - Browse Templates and Resources sections

## 📁 Project Structure

```
lumora/
├── app/
│   ├── components/
│   │   ├── backgrounds/      # Animated background components
│   │   ├── modals/           # Modal dialogs (Create, Invite, Contact)
│   │   ├── navigation/       # Navbar component
│   │   ├── providers/        # Theme provider & context
│   │   ├── sections/         # Page sections (Hero, Features, etc.)
│   │   └── ui/              # Reusable UI components
│   ├── dashboard/           # Demo dashboard page
│   ├── resources/           # Resource pages (Docs, Tutorials, Code)
│   ├── globals.css          # Global styles & theme variables
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Home page
├── public/                  # Static assets
├── package.json
└── README.md
```

## 🎨 Design System

### Theme Variables
All colors use CSS variables for dynamic theming:
- `--background`, `--foreground`
- `--primary`, `--secondary`
- `--glass-bg`, `--glass-border`, `--glass-shadow`
- `--gradient-primary`, `--gradient-secondary`

### Component Library
- **Button** - 5 variants (primary, secondary, outline, ghost, glass)
- **Card** - 4 variants (default, glass, elevated, gradient-border)
- **Container** - Responsive layout wrapper
- **Modal** - Backdrop blur with spring animations

### Spacing System
8px base unit: `--spacing-xs` through `--spacing-3xl`

## 🎯 Key Highlights

### 1. **Advanced Theme System**
- 6 unique themes with distinct color palettes
- CSS variable-based (no hardcoded colors)
- Smooth animated transitions
- LocalStorage persistence
- System theme detection

### 2. **Interactive Dashboard**
- Workflow management UI
- Real-time statistics
- Activity feed
- Task management
- Resource usage tracking
- Quick Links to third-party docs
- Fully searchable

### 3. **Premium Animations**
- Framer Motion throughout
- Spring physics
- Scroll-triggered animations
- Parallax effects
- Hover micro-interactions

### 4. **Complete Modal System**
- Create Workflow (6 templates)
- View Integrations (12 apps with search/filter)
- Invite Team (multi-email with roles)
- Watch Demo (video player)
- Get Started (lead capture)
- Contact Sales (full form)

### 5. **Support & Demo Pages**
- **/support** - Contact support with form submission
- **/demo** - Schedule personalized demo with calendar
- Email support, live chat links
- Quick help resources

### 6. **Third-Party Resources**
All resource links connect to real, useful content:
- Next.js, React, Framer Motion official docs
- YouTube video tutorials
- Discord community
- Stack Overflow
- GitHub repositories
- MDN Web Docs

## 🎯 Purpose & Use Cases

This project is ideal for:

### Portfolio Showcase
- Demonstrates advanced React/Next.js skills
- Shows design system architecture
- Proves ability to build production-ready UIs

### SaaS Inspiration
- Reference for building workflow automation platforms
- Template for dashboard applications
- Example of premium design patterns

### Learning Resource
- Study modern Next.js 15 patterns
- Learn Framer Motion animations
- Understand theme system architecture
- See component composition best practices

## 🔗 Live Demo

**Home:** [http://localhost:3000](http://localhost:3000)  
**Dashboard:** [http://localhost:3000/dashboard](http://localhost:3000/dashboard)  
**Documentation:** [http://localhost:3000/resources/documentation](http://localhost:3000/resources/documentation)  
**Tutorials:** [http://localhost:3000/resources/tutorials](http://localhost:3000/resources/tutorials)  
**Code Examples:** [http://localhost:3000/resources/code-examples](http://localhost:3000/resources/code-examples)  
**Contact Support:** [http://localhost:3000/support](http://localhost:3000/support)  
**Schedule Demo:** [http://localhost:3000/demo](http://localhost:3000/demo)

## 📝 Features Checklist

- [x] 6 Premium themes with persistence
- [x] Animated background system
- [x] Floating glass navigation
- [x] Hero section with parallax
- [x] Interactive demo dashboard
- [x] Templates section with filters
- [x] Resources pages (Docs, Tutorials, Code)
- [x] Pricing section
- [x] Modal system (Create, Invite, Contact, Demo)
- [x] Search functionality
- [x] Contact Support page with form
- [x] Schedule Demo page with calendar
- [x] Quick Links to third-party resources
- [x] Footer with real external links
- [x] Responsive design
- [x] Accessibility features
- [x] Smooth animations throughout

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest new features
- Submit pull requests
- Improve documentation

## 👨‍💻 Author

Created with ❤️ as a demonstration of modern web development capabilities.

## 🙏 Acknowledgments

- **Next.js** - Amazing React framework
- **Vercel** - Deployment and hosting
- **Framer Motion** - Beautiful animations
- **Lucide** - Icon system
- **Tailwind CSS** - Utility-first CSS

---

**⭐ Star this repo if you find it useful!**
