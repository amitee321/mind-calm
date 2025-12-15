# Stress & Anxiety Detector - Design Guidelines

## Design Approach
**Hybrid Approach**: Drawing from wellness apps like Headspace and Calm combined with Material Design principles for clear, accessible interactions. Focus on creating a supportive, non-judgmental experience that reduces anxiety rather than amplifying it.

## Core Design Principles
1. **Calm & Approachable**: Soft, rounded components with generous spacing
2. **Progress Transparency**: Clear indicators showing user's journey through questionnaire
3. **Non-Judgmental Feedback**: Supportive language and gentle data visualization
4. **Accessibility First**: High contrast, clear labels, keyboard navigation

## Typography
- **Primary Font**: Inter or Source Sans Pro (via Google Fonts CDN)
- **Headings**: 
  - H1: text-4xl md:text-5xl font-semibold
  - H2: text-3xl md:text-4xl font-medium
  - H3: text-xl md:text-2xl font-medium
- **Body Text**: text-base md:text-lg leading-relaxed
- **Micro Copy**: text-sm for helper text and labels

## Layout System
**Spacing Units**: Consistently use Tailwind spacing of 4, 6, 8, 12, and 16
- Section padding: py-16 md:py-24
- Component spacing: gap-6 or gap-8
- Card padding: p-6 md:p-8
- Button padding: px-6 py-3

## Page Structure

### Landing/Home Page
- **Hero Section** (60vh): Welcoming headline, brief explanation of the tool, primary CTA to start assessment, supporting text about privacy/anonymity, subtle background gradient or soft abstract pattern
- **How It Works**: 3-column grid (stacks on mobile) explaining the process - Take Assessment, Get Results, Learn & Improve
- **Benefits Section**: 2-column layout highlighting why understanding stress/anxiety matters
- **Educational Preview**: Featured trivia questions or interesting facts about stress management
- **CTA Section**: Encouraging users to begin their assessment journey

### Questionnaire Page
- **Progress Bar**: Fixed at top showing completion percentage (0-100%)
- **Question Cards**: Single question per card with generous padding, question number and total count visible
- **Input Types**: 
  - Radio buttons for single choice (large hit areas, 48px min)
  - Likert scales (1-5 or 1-10) as button groups
  - Text areas for optional open responses (max-w-2xl)
- **Navigation**: Previous/Next buttons, clear visual distinction for current vs completed questions
- **Layout**: max-w-3xl centered container, questions fade in/slide in gently

### Results Page
- **Summary Card**: Large card at top with overall stress/anxiety level, visual indicator (progress ring or gauge), supportive messaging based on score
- **Dimension Breakdown**: Multiple cards showing different categories (work stress, social anxiety, physical symptoms, etc.) with horizontal bar charts
- **Recommendations Section**: Personalized suggestions based on results, external resources, encouragement to seek professional help if needed
- **Action Items**: CTA to explore trivia section, download/save results, retake assessment

### Trivia Section
- **Trivia Grid**: Cards displaying trivia questions (2-column on desktop, single on mobile)
- **Question Card**: Question text, 4 answer options as large buttons, submit button
- **Feedback State**: Correct/incorrect indication with explanation appearing below
- **Score Tracker**: Running score displayed at top, questions completed counter
- **Categories**: Filter by topic (coping strategies, myths vs facts, science of stress)

## Component Library

### Cards
- Rounded corners: rounded-2xl
- Shadow: shadow-lg hover:shadow-xl transition
- Background: Solid with subtle border
- Padding: p-6 md:p-8

### Buttons
- **Primary**: Large rounded buttons (rounded-full), px-8 py-4, font-medium
- **Secondary**: Outlined style with rounded-full
- **Questionnaire Options**: pill-shaped buttons (rounded-full) with ring on selection
- Hero buttons: Background blur (backdrop-blur-sm bg-white/20) if over images

### Forms
- Input fields: rounded-lg with clear focus states (ring-2)
- Labels: Above inputs, font-medium, text-sm
- Helper text: Below inputs, text-sm
- Error states: Red text and border, includes icon from Heroicons

### Progress Indicators
- Linear progress bar: Rounded full-width bar with smooth transition
- Circular progress: For results visualization
- Step indicators: Numbered circles for multi-step flows

### Data Visualization
- Horizontal bar charts for category scores (using CSS width percentages)
- Gauge/semicircle for overall score
- Simple, clean aesthetic without complex gradients

## Icons
**Heroicons** (via CDN): Use outline style for most UI, solid for emphasis
- Chevrons for navigation
- Check marks for completed steps
- Information icons for tooltips
- Heart/brain icons for mental wellness context

## Images
**Hero Image**: Yes - Soft, abstract illustration or photo suggesting calm (meditation, nature, peaceful environment). Place as background with overlay for text readability.
**Additional Images**: Optional supportive illustrations in How It Works section, avoid clinical/medical imagery that might increase anxiety.

## Animations
**Minimal & Purposeful**:
- Smooth transitions between questions (300ms ease)
- Progress bar fills smoothly
- Cards fade in on scroll (intersection observer)
- NO aggressive animations that could trigger stress

## Accessibility
- Minimum touch targets: 44x44px (48px preferred)
- Focus indicators on all interactive elements (ring-2 ring-offset-2)
- ARIA labels for screen readers on all form inputs
- Color contrast ratio 4.5:1 minimum
- Skip to content link
- Keyboard navigation throughout