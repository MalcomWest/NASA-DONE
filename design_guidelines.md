# WeatherWise Design Guidelines

## Design Approach
**Reference-Based + Custom Aesthetic**: Drawing inspiration from Apple Weather's clarity and Airbnb's card-based layouts, combined with a distinctive glass morphism identity that emphasizes atmospheric, weather-focused visuals.

## Core Design Principles
1. **Atmospheric Clarity**: Visual design should feel like looking through clear sky - transparent, crisp, and unobstructed
2. **Data Comfort**: Weather data presented as comforting guidance, not overwhelming statistics
3. **Responsive Flow**: Interface adapts like weather - smooth transitions between states

## Color Palette

### Light Mode
- **Primary Brand**: 200 100% 50% (Sky Blue) - main CTAs, interactive elements
- **Accent**: 185 100% 55% (Bright Cyan) - highlights, active states
- **Background Base**: Linear gradient from 200 95% 90% to 195 85% 88%
- **Card Background**: 0 0% 100% with 40% opacity (glass effect)
- **Text Primary**: 210 15% 20%
- **Text Secondary**: 210 10% 45%

### Dark Mode
- **Primary Brand**: 200 90% 60% (Lighter sky blue)
- **Accent**: 185 85% 60%
- **Background Base**: Linear gradient from 220 30% 8% to 215 35% 12%
- **Card Background**: 220 20% 15% with 30% opacity
- **Text Primary**: 0 0% 95%
- **Text Secondary**: 210 15% 70%

### Semantic Colors
- **Temperature Warm**: 25 95% 55% (Sunset orange)
- **Temperature Cold**: 210 85% 55% (Cool blue)
- **Humidity**: 190 75% 50% (Aqua)
- **Air Quality Good**: 140 60% 50% (Fresh green)
- **Air Quality Poor**: 0 75% 55% (Alert red)

## Typography
- **Font Family**: System fonts - `-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`
- **Display (Hero/Large Numbers)**: 3.5rem/4rem (56px/64px), font-weight: 700
- **Heading 1 (Sections)**: 2rem (32px), font-weight: 600
- **Heading 2 (Cards)**: 1.5rem (24px), font-weight: 600
- **Body**: 1rem (16px), font-weight: 400, line-height: 1.6
- **Small (Labels)**: 0.875rem (14px), font-weight: 500

## Layout System
**Spacing Primitives**: Use Tailwind units of 2, 4, 6, 8, 12, 16, 24 for consistent rhythm
- Container: max-w-7xl with px-4 md:px-8
- Section Padding: py-12 md:py-16
- Card Padding: p-6 md:p-8
- Grid Gaps: gap-4 md:gap-6

## Component Library

### Glass Morphism Cards
- Backdrop blur (blur-xl or blur-2xl)
- Semi-transparent background (bg-white/40 dark:bg-slate-800/30)
- Border: 1px solid with 20% opacity white/black
- Shadow: subtle shadow-lg
- Border radius: rounded-2xl

### Navigation Bar
- Fixed top position with glass effect
- Height: h-16 md:h-20
- Contains logo, theme toggle, and settings icon
- Smooth backdrop blur on scroll

### Location Search Component
- Floating search bar with glass card styling
- Dropdown suggestions with hover states (hover:bg-white/20)
- Loading spinner: animated pulse in primary color
- Results: up to 5 items, truncated addresses with ellipsis

### Comfort Settings Panel
- Collapsible accordion style with smooth transitions
- Sliders: Custom styled with primary color track, thumb with shadow
- Temperature range: -10°C to 45°C with color gradient from cold blue to warm orange
- Humidity: 0-100% with aqua accent
- Air Quality: 0-100 with color-coded zones (green/yellow/red)
- Checkboxes for respiratory conditions with subtle glass styling

### Interactive Map (Mapbox)
- Full-width container with 16:9 aspect ratio on mobile, 2:1 on desktop
- Rounded corners matching card style (rounded-2xl)
- Custom map markers with primary color
- Zoom controls with glass button styling
- Current location indicator with pulsing animation

### Weather Data Cards
- Grid layout: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- Each card shows: icon, temperature, condition, time
- Hover effect: slight scale up (scale-105) with enhanced shadow
- Icons: Large (2.5rem), colored based on condition

### Theme Toggle
- Circular button with sun/moon icon transition
- Smooth rotation animation (rotate-180)
- Located in navbar top-right
- Glass button effect with hover lift

## Images

### Hero Section Background
- **Description**: Atmospheric photograph of clear sky transitioning to soft clouds, shot during golden hour with blue-to-warm gradient
- **Placement**: Full viewport height (100vh) background with overlay
- **Treatment**: 50% opacity overlay in primary gradient, blur on lower portion for text legibility
- **Alternative**: Abstract weather pattern visualization with flowing lines representing wind or temperature gradients

### Weather Condition Icons
- Use Lucide React icons for consistency
- Animated state changes (fade between icons)
- Sized at 3rem for main display, 2rem for cards
- Colors match weather conditions (sun: yellow, cloud: gray, rain: blue)

### Location Preview Images
- **Optional**: Small thumbnail images for saved locations (if feature added)
- 4:3 aspect ratio, rounded-lg
- Subtle overlay with location name

## Animations
**Principle**: Minimal and purposeful - weather feels natural, not gimmicky

### Core Animations
- **Page Load**: Staggered fade-in for cards (delay-100, delay-200, delay-300)
- **Card Hover**: transform scale-105 + shadow enhancement (duration-200)
- **Data Update**: Pulse effect on changed values (duration-300)
- **Theme Switch**: Smooth color transitions (duration-500)
- **Float**: Gentle up-down motion for weather icons (keyframes float, 3s ease-in-out infinite)

### Transitions
- All interactive elements: transition-all duration-200 ease-out
- Background/theme changes: transition-colors duration-500

## Responsive Breakpoints
- **Mobile First**: Base styles for 320px+
- **Tablet**: md: (768px) - 2-column grids, increased spacing
- **Desktop**: lg: (1024px) - 3-column grids, full feature layout
- **Wide**: xl: (1280px) - max-width constraints, optimal reading width

## Key Interactions
- **Search**: Debounced input (800ms), show loading during API call
- **Sliders**: Real-time value display, smooth dragging
- **Map**: Click to select location, double-click to zoom
- **Cards**: Tap/click for expanded view (future enhancement)
- **Settings Panel**: Expand/collapse with smooth height transition

## Accessibility
- All interactive elements have focus states (ring-2 ring-primary/50)
- Sufficient color contrast (WCAG AA minimum)
- Glass effects maintain readability with darker overlays when needed
- Form inputs have clear labels and error states
- Keyboard navigation supported throughout