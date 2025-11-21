# Ali Minoui - Portfolio

A cutting-edge, AI-themed portfolio website showcasing frontend development expertise with an architectural precision aesthetic. Built with modern web technologies and featuring holographic UI elements, advanced animations, and a cyberpunk-inspired design system.

![Portfolio Preview](https://img.shields.io/badge/Status-Live-success?style=for-the-badge)
![Tech Stack](https://img.shields.io/badge/React-TypeScript-blue?style=for-the-badge&logo=react)

## 🌟 Features

### Design & UX
- **Holographic Hero Section**: Interactive rotating profile display with parallax scrolling effects
- **Cyber-Architect Theme**: Deep void blue palette with electric violet and cyan accents
- **Advanced Animations**: Framer Motion powered entrance animations and micro-interactions
- **Fully Responsive**: Mobile-first design that adapts seamlessly across all devices
- **Custom Scrollbar**: Branded scrollbar with smooth hover states

### Sections
- **Hero**: Animated introduction with holographic profile showcase
- **About**: Background in Architectural Engineering and development
- **Skills**: Visual progress bars showcasing technical expertise
- **Projects**: Interactive project cards with live demos and source code links
- **Experience**: Timeline layout of professional journey
- **Contact**: Working contact form with email integration
- **Footer**: Social links and site navigation

### Technical Highlights
- AI-powered design elements and visual language
- Smooth scroll navigation with anchor links
- Glassmorphism and backdrop blur effects
- Custom CSS animations (float, glow, pulse)
- Performance-optimized image loading
- SEO-friendly meta tags

## 🚀 Tech Stack

### Frontend
- **React 19** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool & dev server
- **Tailwind CSS v4** - Utility-first styling
- **Framer Motion** - Animation library
- **Wouter** - Lightweight routing
- **Lucide React** - Icon system

### UI Components
- **Radix UI** - Accessible component primitives
- **shadcn/ui** - Pre-built component library
- **TanStack Query** - Server state management

### Design System
- Space Grotesk - Display font
- Inter - Body text font
- Custom color palette with HSL variables
- Fluid spacing and typography scales

## 📁 Project Structure

```
├── client/                  # Frontend application
│   ├── src/
│   │   ├── components/     # React components
│   │   │   ├── ui/        # shadcn/ui components
│   │   │   ├── hero.tsx   # Hero section
│   │   │   ├── navbar.tsx # Navigation
│   │   │   ├── projects.tsx
│   │   │   ├── about.tsx
│   │   │   ├── skills.tsx
│   │   │   ├── experience.tsx
│   │   │   ├── contact.tsx
│   │   │   └── footer.tsx
│   │   ├── pages/         # Page components
│   │   ├── lib/           # Utilities
│   │   ├── index.css      # Global styles
│   │   └── App.tsx        # App entry
│   └── index.html         # HTML template
├── server/                 # Backend (not used in static portfolio)
├── attached_assets/        # Static assets
│   └── generated_images/  # AI-generated backgrounds
└── shared/                # Shared types

```

## 🛠️ Installation & Setup

### Prerequisites
- Node.js 20+ 
- npm or equivalent package manager

### Local Development

1. **Clone the repository**
```bash
git clone https://github.com/wwwaliminoo9223-prog/portfolio.git
cd portfolio
```

2. **Install dependencies**
```bash
npm install
```

3. **Start development server**
```bash
npm run dev
```

The application will be available at `http://localhost:5000`

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `dist/` directory.

## 🎨 Customization

### Update Personal Information

**Profile Image**: Replace `attached_assets/IMG_7738_1763747977309.jpg` with your photo

**Projects**: Edit `client/src/components/projects.tsx`:
```typescript
const projects = [
  {
    title: "Your Project",
    description: "Project description",
    tags: ["React", "TypeScript"],
    demoLink: "https://your-demo.com",
    githubLink: "https://github.com/you/repo"
  }
];
```

**Contact Info**: Update `client/src/components/contact.tsx` and `footer.tsx`

### Theme Customization

Colors are defined in `client/src/index.css`:
```css
:root {
  --background: 230 35% 7%;
  --primary: 250 100% 65%;
  --accent: 190 100% 50%;
  /* ... */
}
```

## 📦 Deployment

### Replit (Recommended)
1. Click the "Publish" button in your Replit workspace
2. Your site will be live at `your-project.replit.app`

### Other Platforms
- **Vercel**: `vercel deploy`
- **Netlify**: Drag & drop the `dist/` folder
- **GitHub Pages**: Use GitHub Actions for automated deployment

## 🔗 Live Projects

- **Music Download Platform**: [Demo](https://wwwaliminoo9223-prog.github.io/my-song/) | [Source](https://github.com/wwwaliminoo9223-prog/my-song)
- **Lux Beauty Store**: [Demo](https://wwwaliminoo9223-prog.github.io/my-lux-beauty/) | [Source](https://github.com/wwwaliminoo9223-prog/my-lux-beauty)
- **Pro Sport Shop**: [Demo](https://wwwaliminoo9223-prog.github.io/sport-shop/) | [Source](https://github.com/wwwaliminoo9223-prog/sport-shop)

## 👤 About the Developer

**Ali Minoui**  
Frontend Developer & Architectural Engineer

- 📧 Email: www.aliminoo9223@gmail.com
- 🐙 GitHub: [@wwwaliminoo9223-prog](https://github.com/wwwaliminoo9223-prog)
- 💼 Currently: Programmer at D-Tile Factory
- 🎓 Education: Bachelor's in Architectural Engineering
- 📚 Training: 3 Semesters Python, 2 Semesters International JavaScript

## 🤝 Contributing

This is a personal portfolio project, but suggestions and feedback are welcome! Feel free to:
- Open an issue for bugs or suggestions
- Fork the repo for your own portfolio (give credit!)
- Share your portfolio if you use this as inspiration

## 📄 License

MIT License - feel free to use this project as inspiration for your own portfolio.

## 🙏 Acknowledgments

- Design inspiration: Cyberpunk aesthetics & Swiss minimalism
- AI-generated backgrounds: Powered by modern generative AI
- UI Components: shadcn/ui & Radix UI
- Icons: Lucide React
- Fonts: Google Fonts (Space Grotesk, Inter)

---

**Built with precision. Designed with passion. Coded with architecture.**

⭐ If you found this portfolio inspiring, consider giving it a star!
