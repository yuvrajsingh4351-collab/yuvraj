# Design Guidelines: Gen-Z Dark Rave Portfolio for Yuvraj

## Design Approach
**Reference-Based Approach**: Drawing inspiration from modern rave culture, cyberpunk aesthetics, and Gen-Z visual language. Think neon-lit underground clubs meets futuristic digital interfaces.

## Core Design Elements

### A. Typography
- **Primary Font**: Wide, futuristic, bold sans-serif (e.g., Orbitron, Rajdhani, or similar rave-tech typefaces)
- **Hierarchy**: 
  - Hero Title "YUVRAJ": Massive, glowing, 96-128px
  - Section Headers: Bold, 48-64px with letter-spacing
  - Body Text: Clean, readable 16-18px
  - All caps for emphasis elements
- **Effects**: Chromatic aberration on hover, glitch text animations, neon glow

### B. Color Palette
- **Primary Neon**: #A020F0 (Purple), #00FFFF (Cyan), #FF00FF (Magenta)
- **Background**: Deep black #000000
- **Accents**: Neon gradients, glowing borders
- **Effects**: Static noise overlay, subtle scanlines, blur glass layers

### C. Layout System
- **Spacing**: Tailwind units of 4, 6, 8, 12, 16, 24 for consistent rhythm
- **Grid**: Full-width sections with max-w-7xl containers
- **Sections**: Each occupies 80-100vh for immersive scrolling experience

### D. Component Library

**Navigation**
- Fixed top navigation with glass morphism effect
- Glowing hover states on links
- Smooth scroll anchors to sections

**Hero Section**
- Full viewport Three.js 3D particle/noise field background
- Centered large glowing "YUVRAJ" text with neon effects
- Subtitle "Web Developer" 
- Animated CTA buttons with glow effects
- Cursor-reactive distortions throughout

**About Section**
- Neon-bordered card with dark background
- Scroll-triggered reveal animations
- Glowing accent lines

**Skills Section**
- Grid layout (3-4 columns desktop, 2 tablet, 1 mobile)
- Each skill: HTML, CSS, JavaScript, TypeScript, React, Next.js, Node.js, Three.js, TailwindCSS
- Glowing icon cards with animated skill bars or pulsing neon icons
- Hover 3D lift effect

**Experience & Education Sections**
- Vertical neon timeline with glowing connection lines
- Cards appear on scroll with stagger animations
- Glitch transition effects between timeline items

**Projects Section**
- 2-3 column grid of project cards
- Each card: 3D hover tilt effect, glitch image reveals
- Neon borders that intensify on hover
- Link to individual project pages
- 3-6 featured projects

**Contact Section**
- Two-column layout: Form + Contact Details
- Contact Details: Email (yuvrajsingh4351@gmail.com), Phone (8709732464)
- Form fields: Name, Email, Message
- Glowing input fields with neon focus states
- Animated submit button with rave styling

**Footer**
- Minimal with social links
- Copyright with glowing divider line

### E. Visual Effects

**Consistent Throughout**:
- Static noise/grain overlay (15-20% opacity)
- Subtle scanline effect
- Neon glow on interactive elements
- Chromatic aberration on text hover
- Smooth page transitions with glitch effects
- Scroll-triggered animations using intersection observers

**Three.js Backgrounds**:
- Hero: Animated particle field or neon grid
- Optional: Subtle 3D effects on projects section

**Animations**:
- Page transitions: Smooth fade/slide with glitch distortion
- Component reveals: Stagger animations from bottom
- Hover states: 3D tilt, glow intensification
- Cursor trails: Reactive particle effects on hero

### F. Responsive Behavior
- Desktop: Full immersive experience with all effects
- Tablet: Simplified 3D effects, maintained animations
- Mobile: Reduced particle density, core animations only, single-column layouts

## Images
No large hero images required - Three.js 3D particle background serves as the hero visual. Project cards may include project screenshots with glitch overlay effects.

## Critical Design Principles
1. **High Contrast**: Deep blacks with intense neon highlights
2. **Layered Depth**: Glass morphism, blur layers, particle systems
3. **Kinetic Energy**: Constant subtle motion, never static
4. **Cyberpunk Texture**: Grain, noise, glitch, distortion
5. **Futuristic Typography**: Wide, bold, high-tech aesthetic