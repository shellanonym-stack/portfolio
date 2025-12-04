# Agung's Modern 3D Portfolio

A cutting-edge portfolio website built with Next.js 14, Three.js, and Framer Motion featuring stunning 3D elements, custom cursor system, and advanced animations.

## 🚀 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **3D Graphics**: Three.js with React Three Fiber & Drei
- **Animations**: Framer Motion
- **UI Effects**: Glassmorphism, Custom Cursor, Confetti

## ✨ Features

- 🎨 **Custom Cursor System** - Floating dot with particle trails and magnetic effects
- 🌌 **3D Interactive Elements** - Floating geometric shapes and animated 3D text
- 💫 **Smooth Animations** - Page transitions and scroll-triggered effects
- 🎭 **Glassmorphism Design** - Modern frosted glass UI cards
- 📱 **Fully Responsive** - Optimized for all device sizes
- ⚡ **Performance Optimized** - Lazy loading and instanced meshes
- 🎯 **SEO Ready** - Proper metadata and semantic HTML

## 🛠️ Getting Started

### Prerequisites

- Node.js 18.x or higher
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## 📁 Project Structure

```
Portfolio/
├── app/
│   ├── layout.tsx          # Root layout with fonts and metadata
│   ├── page.tsx            # Main page assembling all sections
│   └── globals.css         # Global styles and utilities
├── components/
│   ├── AnimatedCursor.tsx      # Custom cursor system
│   ├── ThreeScene.tsx          # Three.js canvas wrapper
│   ├── FloatingShapes.tsx      # 3D geometric shapes
│   ├── Text3D.tsx              # 3D text component
│   └── sections/
│       ├── Hero.tsx            # Hero section with 3D background
│       ├── About.tsx           # About section with skills
│       ├── Projects.tsx        # Projects with 3D cards
│       └── Contact.tsx         # Contact section
├── lib/
│   ├── utils.ts               # Utility functions
│   └── constants.ts           # App constants and data
└── public/                     # Static assets

```

## 🎨 Customization

### Update Content

Edit the constants in `lib/constants.ts`:
- Projects data
- Skills and expertise
- Social media links
- Color themes

### Modify Animations

Animation variants are defined in `lib/constants.ts` and can be customized for different effects.

### Change Theme Colors

Update the color palette in `tailwind.config.ts` and `app/globals.css`.

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import your repository on [Vercel](https://vercel.com)
3. Deploy with zero configuration

### Other Platforms

Build the production bundle:
```bash
npm run build
```

The output will be in the `.next` folder ready for deployment.

## 📝 Performance Tips

- 3D components are lazy-loaded for better initial load times
- Images use Next.js Image component for automatic optimization
- Three.js meshes use instancing where possible
- Animations are GPU-accelerated via Framer Motion

## 🐛 Type Checking

Run TypeScript type checking:
```bash
npm run type-check
```

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

**Agung**
- Email: agung@example.com
- GitHub: [@agung](https://github.com/agung)
- LinkedIn: [Agung](https://linkedin.com/in/agung)

---

Built with 💙 using Next.js & Three.js
