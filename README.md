# 🚀 AI Engineer Portfolio - MD Azadur Rahman

A modern, responsive portfolio website showcasing AI engineering expertise, full-stack development skills, and cutting-edge projects. Built with Next.js 15, TypeScript, and Tailwind CSS.

## ✨ Features

### 🎯 AI-Focused Design

- **AI Showcase Section**: Dedicated section highlighting AI/ML projects and capabilities
- **LLM Integration Examples**: Showcase of GPT-4, OpenAI API, and NLP implementations
- **Computer Vision Projects**: AI-powered image analysis and evaluation systems
- **Performance Metrics**: Real-time AI accuracy and performance indicators

### 🎨 Modern UI/UX

- **Responsive Design**: Mobile-first approach with excellent cross-device compatibility
- **Smooth Animations**: Framer Motion powered transitions and micro-interactions
- **Dark/Light Mode**: Automatic theme switching with system preference detection
- **Glass Morphism**: Modern design elements with backdrop blur effects
- **Gradient Accents**: Beautiful color schemes highlighting AI themes

### 🛠️ Technical Excellence

- **Next.js 15**: Latest React framework with App Router and Server Components
- **TypeScript**: Full type safety and enhanced developer experience
- **Tailwind CSS**: Utility-first CSS framework with custom AI-themed components
- **Framer Motion**: Professional animations and page transitions
- **Responsive Grid**: CSS Grid and Flexbox for perfect layouts

## 🏗️ Architecture

```
protfolio/
├── app/                    # Next.js App Router
│   ├── api/               # API routes (AI Chat)
│   ├── globals.css        # Global styles and AI themes
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/             # Reusable components
│   ├── sections/          # Page sections
│   │   ├── HeroSection.tsx
│   │   ├── AboutSection.tsx
│   │   ├── AIShowcaseSection.tsx
│   │   ├── SkillsSection.tsx
│   │   ├── ExperienceSection.tsx
│   │   ├── ProjectsSection.tsx
│   │   └── ContactSection.tsx
│   ├── layout/            # Layout components
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   ├── ui/                # UI components (shadcn/ui)
│   └── chatbot/           # AI chatbot components
└── lib/                   # Utility functions
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd protfolio
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Environment Setup** (Optional for AI Chat)

   ```bash
   # Create .env.local file
   OPENAI_API_KEY=your_openai_api_key_here
   NEXT_PUBLIC_APP_URL=http://localhost:3000
   ```

4. **Run Development Server**

   ```bash
   npm run dev
   ```

5. **Open in Browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
```

## 🎨 Customization

### Colors and Themes

The portfolio uses a sophisticated color palette with AI-themed gradients:

- **Primary**: Blue to Purple gradients (#3B82F6 → #8B5CF6)
- **AI Accent**: Purple to Pink gradients (#8B5CF6 → #EC4899)
- **Success**: Green to Emerald gradients (#10B981 → #059669)

### Adding New Sections

1. Create a new component in `components/sections/`
2. Import and add to `app/page.tsx`
3. Update navigation in `components/layout/Navbar.tsx`

### Modifying AI Projects

Edit the `aiProjects` array in `AIShowcaseSection.tsx` to showcase your latest AI work.

## 🔧 Technologies Used

### Frontend

- **Next.js 15** - React framework with App Router
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **Lucide React** - Icon library

### UI Components

- **shadcn/ui** - Modern component library
- **Radix UI** - Accessible component primitives
- **Class Variance Authority** - Component variant management

### AI & Backend

- **OpenAI API** - GPT-4 integration
- **Node.js** - Server-side runtime
- **Next.js API Routes** - Backend API endpoints

### Development Tools

- **ESLint** - Code linting
- **PostCSS** - CSS processing
- **Tailwind CSS v4** - Latest CSS framework

## 📱 Responsive Design

The portfolio is fully responsive with breakpoints:

- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

## 🌟 Key Sections

### 1. Hero Section

- Professional introduction with AI expertise badges
- Quick stats (4+ years, 100+ projects, 95% AI accuracy)
- Call-to-action buttons

### 2. About Section

- Professional background and AI achievements
- Skills and technologies overview
- Education and certifications

### 3. AI Showcase Section

- Core AI capabilities (LLM, NLP, Computer Vision, ML)
- Featured AI projects with performance metrics
- Technology stack and implementation details

### 4. Skills Section

- Technical skills with proficiency levels
- Categorized by domain (Frontend, Backend, AI/ML, DevOps)
- Visual progress indicators

### 5. Experience Section

- Professional timeline with achievements
- AI-focused role descriptions
- Technology implementations

### 6. Projects Section

- Portfolio of completed projects
- AI/ML project highlights
- Live demos and source code links

### 7. Contact Section

- Professional contact information
- Contact form with validation
- Social media links

## 🎯 AI Features

### AI Chat Integration

- Portfolio-aware chatbot using OpenAI GPT
- Context-aware responses about skills and experience
- Graceful fallback when API is unavailable

### AI Project Showcase

- **NotesGPT**: AI-powered note-taking assistant
- **TurboSeek**: Intelligent search engine
- **PDFtoChat**: Document analysis with AI
- **RateMyRoom**: Computer vision room evaluation

### Performance Metrics

- Real-time accuracy indicators
- User engagement statistics
- Response time measurements

## 🚀 Deployment

### Vercel (Recommended)

1. Connect your GitHub repository
2. Configure environment variables
3. Deploy automatically on push

### Other Platforms

- **Netlify**: Static site hosting
- **AWS Amplify**: Full-stack hosting
- **Docker**: Containerized deployment

## 📊 Performance

- **Lighthouse Score**: 95+ across all metrics
- **Core Web Vitals**: Optimized for user experience
- **Bundle Size**: Optimized with Next.js 15 features
- **Loading Speed**: < 2 seconds on 3G

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 📞 Contact

- **Email**: iamazadur@gmail.com
- **GitHub**: [@iazadur](https://github.com/iazadur)
- **LinkedIn**: [Azadur Rahman](https://linkedin.com/in/iamazadur)

## 🙏 Acknowledgments

- **shadcn/ui** for beautiful component library
- **Framer Motion** for smooth animations
- **Tailwind CSS** for utility-first styling
- **Next.js Team** for the amazing framework

---

**Built with ❤️ using Next.js, TypeScript, and Tailwind CSS**

_This portfolio showcases the perfect blend of AI engineering expertise and modern web development practices._
# protfolio-2025
