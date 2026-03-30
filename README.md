# IDS Academy — AI-Powered Digital Marketing Institute

A modern, high-performance website for India's leading AI-infused digital marketing education platform. Built with Next.js 16, React 19, TypeScript, and Tailwind CSS.

## 🚀 Features

- **AI-Infused Curriculum**: Master ChatGPT, Gemini, Claude, Midjourney, and 20+ AI tools
- **Real Career Outcomes**: 90% placement rate with average salary of ₹1.2L/month
- **Live Workshops**: 2-day intensive AI + Digital Marketing masterclass
- **Job-Ready Training**: Real projects, live mentors, and guaranteed placement support
- **Responsive Design**: Optimized for all devices with smooth animations
- **Performance Optimized**: Fast loading, SEO-friendly, accessibility compliant

## 📋 Tech Stack

- **Framework**: Next.js 16.2.1
- **UI Library**: React 19.2.4
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS 4 + PostCSS
- **Fonts**: Google Fonts (Playfair Display, Plus Jakarta Sans, Space Grotesk, JetBrains Mono)
- **Linting**: ESLint 9
- **Compiler**: Babel React Compiler

## 🛠️ Installation

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Setup

1. **Clone the repository**
```bash
git clone https://github.com/Anmolsoni04/ids-2.0-site.git
cd ids-academy
```

2. **Install dependencies**
```bash
npm install
```

3. **Run development server**
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the site.

## 📦 Available Scripts

```bash
# Development server
npm run dev

# Production build
npm run build

# Start production server
npm start

# Run linter
npm run lint
```

## 📁 Project Structure

```
ids-academy/
├── src/
│   └── app/
│       ├── layout.tsx          # Root layout with fonts & metadata
│       ├── page.tsx            # Main homepage component
│       ├── globals.css         # Global styles & design system
│       └── favicon.ico
├── public/                     # Static assets
├── package.json
├── tsconfig.json
├── next.config.ts
├── tailwind.config.js
├── postcss.config.mjs
├── eslint.config.mjs
└── README.md
```

## 🎨 Design System

### Color Palette
- **Primary**: #EA2525 (Red)
- **Dark**: #0D0505 (Ink)
- **Light**: #FFF8F8 (Background)
- **Accent Colors**: Green, Amber, Purple, Rose, Cyan

### Typography
- **Display**: Playfair Display (headings)
- **Body**: Plus Jakarta Sans (content)
- **Numbers**: Space Grotesk (stats)
- **Mono**: JetBrains Mono (code)

### Spacing & Radius
- Gutter: `clamp(16px, 4vw, 40px)`
- Border Radius: 6px, 12px, 18px, 24px

## 🌐 Key Sections

1. **Promo Strip**: Limited-time workshop offer
2. **Navigation**: Sticky navbar with CTA
3. **Hero Section**: Main value proposition with stats
4. **Trust Bar**: Partner companies carousel
5. **AI USP Section**: 6-card grid showcasing AI tools
6. **Salary Outcomes**: Real student success stories
7. **Modals**: Workshop enrollment & video player

## 🔧 Configuration

### Environment Variables
Create a `.env.local` file if needed:
```
NEXT_PUBLIC_API_URL=your_api_url
```

### Tailwind CSS
Configured in `tailwind.config.js` with custom theme extensions.

### ESLint
Configured with Next.js recommended rules in `eslint.config.mjs`.

## 📱 Responsive Design

- **Desktop**: Full layout with all features
- **Tablet (768px)**: Optimized grid and navigation
- **Mobile (640px)**: Stacked layout with touch-friendly buttons
- **Small Mobile (380px)**: Minimal padding and compact stats

## ♿ Accessibility

- Semantic HTML with ARIA labels
- Focus-visible states for keyboard navigation
- Reduced motion support for animations
- Color contrast compliance
- Proper heading hierarchy

## 🚀 Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Docker
```bash
docker build -t ids-academy .
docker run -p 3000:3000 ids-academy
```

### Manual Deployment
```bash
npm run build
npm start
```

## 📊 Performance

- Optimized images with Next.js Image component
- CSS-in-JS with Tailwind for minimal bundle
- React Compiler for automatic optimization
- Lazy loading for modals and heavy components

## 🤝 Contributing

1. Create a feature branch: `git checkout -b feature/your-feature`
2. Commit changes: `git commit -m "Add your feature"`
3. Push to branch: `git push origin feature/your-feature`
4. Open a Pull Request

## 📄 License

This project is proprietary. All rights reserved.

## 📞 Support

For issues, questions, or feedback:
- Email: support@idsacademy.com
- Website: https://idsacademy.com
- GitHub Issues: [Create an issue](https://github.com/Anmolsoni04/ids-2.0-site/issues)

## 👨‍💻 Author

**Anmol Soni**
- GitHub: [@Anmolsoni04](https://github.com/Anmolsoni04)
- Email: anmol@idsacademy.com

---

**Made with ❤️ for India's digital future**
