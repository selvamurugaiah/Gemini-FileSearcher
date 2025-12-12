# Design Guidelines: Gemini File Search Interface

## Design Approach
**System-Based Approach** - Drawing from modern developer tools (Linear, Vercel, GitHub) with emphasis on clarity, efficiency, and clean information hierarchy. This utility-focused application prioritizes usability and learnability over visual flair.

## Typography System
**Font Stack:**
- Primary: Inter (Google Fonts) - for all UI text
- Monospace: JetBrains Mono - for file names, API responses, technical details

**Hierarchy:**
- Page titles: text-3xl font-semibold
- Section headers: text-xl font-medium
- Form labels: text-sm font-medium
- Body text: text-base
- Helper text: text-sm
- Technical details: text-sm font-mono

## Layout System
**Spacing Primitives:** Tailwind units of 2, 4, 6, 8, and 12
- Component padding: p-6 to p-8
- Section spacing: space-y-6
- Form field gaps: gap-4
- Page margins: max-w-4xl mx-auto px-8

**Container Strategy:**
- Main content: max-w-4xl centered with px-8
- Forms: max-w-2xl for optimal readability
- Results grid: full container width within max-w-4xl

## Page-Specific Layouts

### Upload Page
**Structure:**
- Clean header with page title and description
- Single-column centered form (max-w-2xl)
- File drop zone: Large drag-and-drop area (min-h-64) with dashed border, centered icon and instructional text
- File input alternative below drop zone
- Upload button: Primary button, right-aligned below form
- Recent uploads section: Table/list showing uploaded files with metadata (name, size, upload date, status)

### Search Page
**Structure:**
- Header with search context description
- Search form: Single-column, prominent search input with search icon
- Advanced filters (collapsible): File type, date range, relevance options
- Search button: Primary action, full-width on mobile, inline on desktop
- Empty state: Centered illustration-style placeholder with search suggestions

### Results Page
**Two-Column Layout on Desktop:**
- Left sidebar (w-80): Search query summary, applied filters, refine options
- Main content (flex-1): Search results as cards/list items
- Mobile: Stack to single column

**Result Cards:**
- Each result: Bordered container with p-6
- File name (font-semibold)
- Matching excerpt with highlighted terms (mark element)
- Metadata row: File type badge, upload date, relevance score
- Action buttons: View details, download (icon buttons)

## Component Library

### Navigation
**Top Header:**
- Fixed header with h-16
- Logo/app name on left
- Navigation links: Upload | Search (horizontal, gap-8)
- Subtle divider line below

### Forms
**Input Fields:**
- Label above input (mb-2)
- Input with border, rounded-lg, h-12, px-4
- Focus ring for accessibility
- Helper text below in muted style
- Error states with border accent and error message

**File Upload Component:**
- Drag-and-drop zone with dashed border-2
- Icon (upload icon from Heroicons)
- Primary text: "Drop files here or click to browse"
- Secondary text: Supported formats and size limits
- Active state when dragging over

**Search Input:**
- Search icon prefix inside input (pl-12)
- Clear button suffix when populated
- h-14 for prominence on search page
- Rounded-xl for friendly feel

### Buttons
**Primary Actions:**
- Solid fill, rounded-lg, px-6 py-3
- Medium font-weight
- Shadow-sm for depth

**Secondary Actions:**
- Outline style, same dimensions
- Visible border

**Icon Buttons:**
- Square (h-10 w-10), rounded-lg
- Icon centered, no text

### Data Display
**File List/Table:**
- Alternating row styling for scannability
- Columns: Filename (flex-1), Size, Type, Date, Actions
- Row height: h-14 with px-4 py-3
- Hover state for interactivity

**Status Badges:**
- Inline-flex, rounded-full, px-3 py-1, text-xs font-medium
- Different styles for: Processing, Complete, Error states

**Search Result Cards:**
- Bordered container, rounded-lg, p-6
- space-y-3 internal spacing
- Hover state: subtle shadow lift

### Feedback Elements
**Loading States:**
- Spinner component for async actions
- Skeleton screens for result loading
- Progress indicator for file uploads (linear bar with percentage)

**Empty States:**
- Centered content (text-center)
- Icon (from Heroicons - document, search)
- Primary message (text-lg font-medium)
- Helper text with actionable suggestion

**Toast Notifications:**
- Fixed positioning (top-right)
- Slide-in animation
- Success/error styling
- Auto-dismiss after 5s

## Icons
**Heroicons (via CDN)** - outline style for interface icons:
- upload, search, document, x-mark, check-circle, exclamation-circle, filter, calendar, clock

## Accessibility
- All form inputs have associated labels with htmlFor
- Focus indicators on all interactive elements (ring-2)
- ARIA labels for icon-only buttons
- Keyboard navigation support throughout
- Error messages linked to form fields via aria-describedby
- Sufficient contrast ratios maintained

## Responsive Behavior
**Breakpoints:**
- Mobile-first approach
- md: (768px) - Two-column layouts activate
- lg: (1024px) - Maximum content width enforced

**Mobile Adaptations:**
- Navigation: Hamburger menu if needed
- Forms: Full-width inputs with h-12
- Results sidebar: Collapsible drawer
- Tables: Stack to card layout
- Buttons: Full-width primary actions

## Images
No hero images needed. This is a utility application focused on functionality. All visual elements are UI components, icons, and data displays.