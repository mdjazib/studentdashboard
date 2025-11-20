# Design Guidelines: Student Stress Management Platform

## Design Approach
**System-Based Approach**: Extending existing StudentStressPages design system to maintain visual consistency across marketing pages, authentication, questionnaire, and dashboard sections. This is a utility-focused educational platform where clarity and ease of navigation are paramount.

## Core Design Principles
1. **Theme Consistency**: All new pages must match the existing StudentStressPages color scheme, typography, and component styling
2. **Educational Focus**: Clean, distraction-free interface that promotes learning and reduces cognitive load
3. **Progressive Disclosure**: Guide users through a clear flow without overwhelming them
4. **Static Data Implementation**: All user data, chapters, and quizzes use mock data stored client-side

## Typography Hierarchy
- **Headings**: Use existing font stack from StudentStressPages
  - H1: Large, bold for page titles (text-4xl font-bold)
  - H2: Section headers (text-2xl font-semibold)
  - H3: Card titles, subsections (text-xl font-medium)
- **Body Text**: Regular weight for content (text-base)
- **Labels**: Medium weight for form labels and navigation (text-sm font-medium)
- **Buttons**: Medium weight, uppercase for primary actions

## Layout System
**Spacing Primitives**: Use Tailwind units 2, 4, 8, 12, 16 for consistency
- Component padding: p-4, p-6, p-8
- Section margins: mb-8, mb-12, mb-16
- Card spacing: gap-4, gap-6
- Dashboard content: p-8 for main content area

## Component Architecture

### Marketing Pages (Home, About, Features)
**Layout Structure**:
- Header: Fixed navigation with logo, nav links (Home, About, Features, Login, Signup)
- Hero Section: Full-width with heading, subheading, CTA button ("Get Started" → Login)
- Content Sections: 2-3 feature highlights with icons and descriptions
- Footer: Minimal with links and copyright

**Hero Treatment**:
- Large background image showing students in productive, calm learning environment
- Semi-transparent overlay for text readability
- Prominent CTA button with blurred background effect
- Centered content with max-width container

### Authentication Pages (Login, Signup)
**Form Design**:
- Centered card layout with max-w-md
- Single-column form fields with clear labels above inputs
- Input fields: Rounded borders, focus states matching theme
- Primary button: Full-width, prominent
- Secondary links: Text links for "Don't have an account?" / "Already have an account?"
- Client-side validation messages below inputs

### Questionnaire Page
**Multi-Step Flow**:
- Progress indicator at top showing step X of Y
- Single question per view with radio buttons or checkboxes
- Question text in H2 sizing
- Large, clickable option cards with hover states
- Bottom navigation: "Previous" (outlined) and "Next" (filled) buttons
- Final step: "Submit" button that routes to dashboard

### Dashboard Layout
**Sidebar Navigation**:
- Fixed left sidebar (w-64) with:
  - Logo/App name at top
  - User profile section: Avatar (circular, 40px), username, role/level
  - Navigation links: Home, Quizzes, Chapters
  - Logout button at bottom (outlined, red text)
- Sidebar background matches theme, distinct from main content

**Dashboard Header**:
- Top bar with page title (H1)
- User info section in top-right: Profile image (32px), username dropdown
- Breadcrumb navigation for nested pages

**Main Content Area**:
- Full-height with sidebar offset
- Content wrapper: max-w-7xl with p-8
- Responsive: Sidebar collapses to hamburger menu on mobile

### Chapter & Quiz Pages
**List View**:
- Grid layout: 3 columns on desktop, 2 on tablet, 1 on mobile
- Card components for each item:
  - Thumbnail/icon area
  - Title (H3)
  - Description (2-3 lines, truncated)
  - Metadata: Duration, difficulty, completion status
  - "Start" or "Continue" button
- Filters/Search bar above grid

**Detail View**:
- Breadcrumb navigation
- Content area with sidebar for progress/outline
- Quiz: Question cards with answer options, progress bar, timer
- Chapter: Scrollable content with section navigation

### User Settings Page
**Profile Section**:
- Large profile image (128px) with "Change Photo" overlay on hover
- Form fields: Name, Email (read-only), Bio
- Static data display with "Save Changes" button
- Sections: Account Info, Preferences, Privacy

## Images & Assets
**Required Images**:
1. **Hero Image**: Students collaborating peacefully, bright and optimistic (1920x800px)
2. **About Page**: Diverse students using the platform (1200x600px)
3. **Features**: 3 icon-based illustrations for key features
4. **Profile Placeholder**: Generic avatar for users (200x200px)
5. **Chapter Thumbnails**: 6-8 subject-specific images (400x300px)

**Icon Library**: Use Heroicons (outline style) for:
- Navigation icons (Home, Quiz, Book, Settings, Logout)
- Feature highlights (Checkmark, Chart, Bell)
- Form icons (Eye, Mail, Lock)

## Interaction Patterns
- **Navigation**: Instant client-side routing (React Router)
- **Forms**: Real-time validation feedback
- **Cards**: Subtle hover lift effect (transform scale 1.02, shadow increase)
- **Buttons**: Standard hover darkening, no complex animations
- **Modals**: Overlay for logout confirmation, settings changes
- **Loading States**: Skeleton screens for content areas (optional since static data)

## Responsive Behavior
**Breakpoints**:
- Mobile: < 768px (single column, hamburger menu)
- Tablet: 768px - 1024px (2-column grids)
- Desktop: > 1024px (full layout with sidebar)

**Mobile Adaptations**:
- Sidebar becomes overlay drawer
- Profile section in header condenses to avatar only
- Cards stack vertically
- Form fields remain full-width

## Accessibility Standards
- All interactive elements keyboard navigable
- Form labels properly associated with inputs
- ARIA labels for icon-only buttons
- Focus indicators visible and consistent
- Color contrast ratios meet WCAG AA standards
- Alt text for all images

## Static Data Structure
Mock data stored in separate files:
- `mockUsers.ts`: User profiles with avatars, names, progress
- `mockChapters.ts`: Chapter list with titles, descriptions, completion status
- `mockQuizzes.ts`: Quiz data with questions, answers, scores
- `mockQuestionnaire.ts`: Questionnaire questions and answer options

Store in localStorage to persist "login state" and questionnaire responses across page refreshes.