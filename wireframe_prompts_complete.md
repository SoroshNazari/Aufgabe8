# Wireframe Prompts für Conference Management System (CoMaSys)

## System Übersicht

**Rollen:**
- ADMIN: Volle Kontrolle über Konferenzen, Talks, Räume
- ORGANIZER: Organisiert Konferenzen
- SPEAKER: Erstellt und verwaltet eigene Talks, lädt Slides hoch
- ATTENDEE: Nimmt teil, bewertet Talks, gibt Feedback
- STAFF: Unterstützendes Personal

**Hauptentitäten:**
- Conference (Konferenz mit Start-/Enddatum, Branding)
- Talk (Vortrag mit Titel, Beschreibung, Status, Zeit, Raum)
- Room (Raum mit Name, Kapazität, Location)
- Rating (Bewertung mit Score 1-5 und Kommentar)
- User (Benutzer mit Email, Name, Rolle)

---

## 1. Login Page

**Prompt:**
```
Create a modern, premium login page wireframe for a conference management system called "CoMaSys".

Layout & Structure:
- Full-screen split layout (50/50 on desktop):
  - LEFT SIDE: Gradient background (#2563EB to #1E40AF) with:
    - Large CoMaSys logo (white)
    - Tagline: "Professional Conference Management"
    - Animated illustration of conference/presentation scene
    - Subtle geometric pattern overlay
  - RIGHT SIDE: White background with centered login card

Login Card (max-width 400px, centered):
- Soft shadow: 0 10px 40px rgba(0,0,0,0.08)
- Border radius: 16px
- Padding: 48px 40px
- Background: Pure white (#FFFFFF)

Header Section:
- "Welcome Back" heading (32px, bold, #1F2937)
- "Sign in to continue" subtext (14px, #6B7280)
- 24px spacing below

Form Elements:
1. Email Input:
   - Label: "Email Address" (14px, medium, #374151)
   - Input field with envelope icon (left, #9CA3AF)
   - Border: 1px solid #E5E7EB, rounded 8px
   - Focus state: Border #2563EB, blue glow shadow
   - Padding: 12px 16px 12px 44px
   - Placeholder: "you@example.com"
   
2. Password Input:
   - Label: "Password" (14px, medium, #374151)
   - Input field with lock icon (left, #9CA3AF)
   - Eye icon (right) to toggle visibility
   - Same styling as email
   - Placeholder: "Enter your password"

3. Remember Me & Forgot Password Row:
   - Checkbox with "Remember me" (14px, #6B7280)
   - "Forgot password?" link (14px, #2563EB, hover: #1D4ED8)
   - Flexbox: space-between alignment

4. Login Button:
   - Full width, 48px height
   - Background: Gradient (#2563EB to #1E40AF)
   - Text: "Sign In" (16px, bold, white)
   - Border radius: 8px
   - Hover: Slight lift (transform: translateY(-2px)), deeper shadow
   - Active: Slight press effect
   - Loading state: Spinner animation

5. Divider:
   - "OR" text centered with horizontal lines
   - Color: #E5E7EB

6. Social Login (Optional):
   - Google button (white bg, border, Google logo)
   - Microsoft button (white bg, border, Microsoft logo)
   - 40px height, rounded 8px

7. Register Link:
   - "Don't have an account? Sign up" (14px)
   - "Sign up" in blue (#2563EB)
   - Centered, 24px top margin

Validation States:
- Error: Red border (#EF4444), red text below field
- Success: Green border (#10B981), checkmark icon
- Shake animation on failed login

Design Details:
- Typography: Inter or SF Pro font family
- Smooth transitions: all 200ms ease
- Input focus: Smooth border color transition
- Micro-interactions: Button hover lift, input focus glow
- Accessibility: High contrast, keyboard navigation visible
- Mobile: Stack layout (no split), full-width card, 16px margins

Color Palette:
- Primary Blue: #2563EB
- Dark Blue: #1E40AF
- Text Dark: #1F2937
- Text Medium: #6B7280
- Border: #E5E7EB
- Error: #EF4444
- Success: #10B981

Spacing System (8px grid):
- Between elements: 16px
- Section spacing: 24px
- Card padding: 48px
- Input padding: 12px

Visual Enhancements:
- Subtle gradient on left side with animated particles
- Glassmorphism effect on login card (optional)
- Smooth fade-in animation on page load
- Professional, trustworthy aesthetic
- Modern, clean, premium feel
```

---

## 2. Dashboard / Home Page

**Prompt:**
```
Create a modern, comprehensive dashboard wireframe for a conference management system with premium design.

Top Navigation Bar (sticky, height 64px):
- Background: White with subtle shadow (0 2px 8px rgba(0,0,0,0.04))
- LEFT: CoMaSys logo (40px height, clickable)
- CENTER: Main navigation tabs:
  - Dashboard | Conferences | Talks | Rooms | Profile
  - Active tab: Blue underline (3px, #2563EB), bold text
  - Hover: Light blue background (#EFF6FF)
  - Font: 15px, medium weight
  - Spacing: 32px between items
- RIGHT: 
  - Search icon button (hover: light gray bg)
  - Notifications bell icon (with red badge if unread)
  - User avatar (40px, circular) with dropdown arrow
  - Role badge next to name (pill shape, colored by role)

Main Content Container:
- Max-width: 1400px, centered
- Padding: 32px
- Background: Light gray (#F9FAFB)

Page Header:
- "Welcome back, [Name]!" (28px, bold, #1F2937)
- Current date and time (14px, #6B7280)
- 32px spacing below

Dashboard Grid (CSS Grid, gap: 24px):

ROW 1 - Quick Stats (4 cards, equal width):

Each Stat Card:
- Background: White
- Border radius: 12px
- Padding: 24px
- Shadow: 0 1px 3px rgba(0,0,0,0.08)
- Hover: Lift effect (translateY(-4px)), deeper shadow
- Transition: all 200ms ease

Card Structure:
- Icon (top-left, 48px, in colored circle background):
  - Conferences: Calendar icon, blue circle (#DBEAFE)
  - Talks: Microphone icon, purple circle (#E9D5FF)
  - Rooms: Door icon, green circle (#D1FAE5)
  - Ratings: Star icon, yellow circle (#FEF3C7)
- Number (large, 36px, bold, #1F2937)
- Label (14px, #6B7280)
- Trend indicator (small, with arrow):
  - Up arrow + green text: "+12% from last month"
  - Down arrow + red text: "-5% from last month"

ROW 2 - Main Content (2 columns, 2:1 ratio):

LEFT COLUMN (66%) - Upcoming Events:

Card Header:
- "Upcoming Talks" (20px, bold, #1F2937)
- "View All" link (14px, #2563EB, right-aligned)
- 16px spacing below

Timeline List (5 items):
Each timeline item:
- Left border accent (4px, color-coded by status)
- Padding: 16px
- Hover: Light gray background (#F3F4F6)
- Cursor: pointer

Item Structure:
- Time badge (top-left, small pill):
  - Background: #EFF6FF
  - Text: "Today, 2:00 PM" (12px, #2563EB)
- Talk title (16px, bold, #1F2937)
- Speaker name with avatar (14px, #6B7280)
- Room + capacity (14px, #9CA3AF, with location icon)
- Status badge (right-aligned):
  - ACCEPTED: Green (#10B981)
  - PROPOSED: Blue (#3B82F6)
  - DRAFT: Gray (#6B7280)
  - Rounded pill, 8px padding

"View Full Schedule" button (bottom):
- Secondary style (border, no fill)
- Full width
- 40px height

RIGHT COLUMN (33%) - Quick Actions & Activity:

Quick Actions Card:
- "Quick Actions" heading (18px, bold)
- 16px spacing

Role-based action buttons (stacked):
- Each button: Full width, 44px height
- Icon + text layout
- Primary actions: Filled blue gradient
- Secondary actions: White with border
- 12px spacing between buttons

ADMIN buttons:
1. "+ Create Conference" (gradient, white text)
2. "Manage Rooms" (white, blue text)
3. "Send Notification" (white, blue text)

SPEAKER buttons:
1. "+ Submit Talk" (gradient, white text)
2. "My Talks" (white, blue text)
3. "Upload Slides" (white, blue text)

ATTENDEE buttons:
1. "Browse Talks" (gradient, white text)
2. "My Schedule" (white, blue text)

Recent Activity Card (below Quick Actions):
- "Recent Activity" heading (18px, bold)
- 16px spacing
- List of 5 recent activities:
  - Small icon (left, colored circle)
  - Activity text (14px, #374151)
  - Timestamp (12px, #9CA3AF, "2h ago")
  - 12px spacing between items

Activity types:
- Talk created: Blue icon
- Talk accepted: Green icon
- Feedback received: Yellow icon
- Schedule changed: Orange icon

ROW 3 - Additional Insights (full width):

Statistics Card:
- "Conference Statistics" heading
- Chart/graph placeholder (bar chart or line chart)
- Color-coded by conference
- Interactive tooltips on hover

Design System:

Colors:
- Background: #F9FAFB
- Card background: #FFFFFF
- Primary: #2563EB
- Text primary: #1F2937
- Text secondary: #6B7280
- Text tertiary: #9CA3AF
- Border: #E5E7EB
- Success: #10B981
- Warning: #F59E0B
- Error: #EF4444

Typography:
- Font family: Inter, -apple-system, sans-serif
- Headings: Bold weight
- Body: Regular (400) and Medium (500)
- Line height: 1.5

Spacing (8px grid):
- Card padding: 24px
- Grid gap: 24px
- Element spacing: 16px
- Small spacing: 8px

Shadows:
- Card: 0 1px 3px rgba(0,0,0,0.08)
- Card hover: 0 10px 25px rgba(0,0,0,0.12)
- Dropdown: 0 10px 40px rgba(0,0,0,0.15)

Interactions:
- Smooth transitions: 200ms ease
- Hover states on all clickable elements
- Card lift on hover
- Button press effect
- Loading skeletons for async data

Responsive:
- Desktop (>1200px): 4-column stats, 2-column main
- Tablet (768-1200px): 2-column stats, stacked main
- Mobile (<768px): Single column, stacked layout
- Touch-friendly button sizes (min 44px)

Accessibility:
- High contrast text
- Focus indicators (blue outline)
- Keyboard navigation
- Screen reader labels
- ARIA attributes
```

---

## 3. Conference List Page

**Prompt:**
```
Create a modern conference list page wireframe with premium card design.

Page Header (sticky):
- "Conferences" title (32px, bold, #1F2937)
- Breadcrumb: Dashboard > Conferences (14px, #6B7280)
- 24px spacing below

Toolbar Section:
- LEFT: Search bar (400px width):
  - Search icon (left, #9CA3AF)
  - Placeholder: "Search conferences..."
  - Border: 1px solid #E5E7EB, rounded 8px
  - Focus: Blue border, subtle glow
  - Height: 44px
- CENTER: Filter pills (toggle buttons):
  - All | Upcoming | In Progress | Past
  - Active: Blue background (#2563EB), white text
  - Inactive: White background, gray text, border
  - Rounded pill shape, 36px height
  - 8px spacing between pills
- RIGHT: "+ Create Conference" button (ADMIN only):
  - Blue gradient background
  - White text, 44px height
  - Rounded 8px
  - Icon + text
  - Hover: Lift effect

Main Content Grid:
- CSS Grid: 3 columns on desktop, 2 on tablet, 1 on mobile
- Gap: 24px
- Padding: 32px

Conference Card Design:

Card Container:
- Background: White
- Border radius: 16px
- Shadow: 0 2px 8px rgba(0,0,0,0.08)
- Hover: Lift (translateY(-8px)), deeper shadow (0 12px 32px rgba(0,0,0,0.12))
- Transition: all 300ms ease
- Cursor: pointer
- Overflow: hidden

Card Structure:

1. Header Section:
   - Gradient banner (120px height):
     - Use conference primary color if available
     - Fallback: Blue gradient (#2563EB to #1E40AF)
   - Conference logo overlay:
     - 80px circle, white background
     - Centered, positioned -40px from banner bottom
     - Shadow: 0 4px 12px rgba(0,0,0,0.1)
     - If no logo: Conference initials (2 letters, bold, blue)

2. Content Section (padding: 24px):
   - Conference name (20px, bold, #1F2937)
     - Truncate if too long (max 2 lines)
   - 12px spacing
   - Date range row:
     - Calendar icon (16px, #6B7280)
     - "Mar 15 - Mar 18, 2025" (14px, #6B7280)
   - 16px spacing
   - Stats row (flexbox, space-between):
     - Talks count:
       - Microphone icon (14px, #9CA3AF)
       - "24 Talks" (14px, #6B7280)
     - Rooms count:
       - Door icon (14px, #9CA3AF)
       - "5 Rooms" (14px, #6B7280)
   - 16px spacing
   - Status badge:
     - Pill shape, 8px padding horizontal, 4px vertical
     - Upcoming: Blue background (#DBEAFE), blue text (#1E40AF)
     - In Progress: Green background (#D1FAE5), green text (#065F46)
     - Completed: Gray background (#F3F4F6), gray text (#4B5563)
     - Past: Orange background (#FED7AA), orange text (#9A3412)

3. Footer Section (padding: 16px 24px):
   - Border top: 1px solid #F3F4F6
   - "View Details" button:
     - Full width, 40px height
     - Secondary style (border, no fill)
     - Blue text (#2563EB)
     - Hover: Light blue background (#EFF6FF)
   - ADMIN only actions (top-right corner, absolute position):
     - Edit icon button (hover: blue background, opens Edit Page)
     - Delete icon button (hover: red background, opens Delete Confirmation Modal)
     - 32px size, circular

4. Accent Bar:
   - 4px colored bar on left edge of card
   - Uses conference primary color
   - Full height

Empty State:
- Centered content (max-width 400px)
- Large calendar icon (96px, #E5E7EB)
- "No conferences yet" heading (24px, bold, #1F2937)
- "Get started by creating your first conference" (16px, #6B7280)
- 24px spacing
- "+ Create Conference" button (primary, gradient)

Pagination (bottom):
- Centered
- Page numbers (36px size, rounded)
- Active page: Blue background, white text
- Inactive: White background, gray text
- Previous/Next buttons with arrows
- Hover effects
- 8px spacing between items

Loading State:
- Skeleton cards (shimmer animation)
- Same layout as real cards
- Gray gradient animation

Design Details:
- Card hover: Scale(1.02) + shadow increase
- Smooth transitions: 300ms ease
- Color-coded status indicators
- Responsive grid (auto-fit)
- Touch-friendly (min 44px tap targets)

Colors:
- Background: #F9FAFB
- Card: #FFFFFF
- Primary: #2563EB
- Text: #1F2937, #6B7280, #9CA3AF
- Border: #E5E7EB
- Status colors: Blue, Green, Orange, Gray

Spacing:
- Card padding: 24px
- Grid gap: 24px
- Element spacing: 16px
- Small spacing: 8px
```

---

## 4. Create/Edit Conference Page

**Prompt:**
```
Create a modern, clean form wireframe for creating or editing a conference with premium UI.

Page Header:
- "Create New Conference" or "Edit Conference" (28px, bold, #1F2937)
- Breadcrumb: Dashboard > Conferences > [Create/Edit]
- 32px spacing below

Layout:
- Centered container (max-width 800px)
- Back button (top-left): Arrow icon + "Back to List" (14px, #6B7280, hover: #2563EB)

Form Structure (Single column):
- Background: White
- Border radius: 16px
- Padding: 40px
- Shadow: 0 4px 20px rgba(0,0,0,0.05)
- Divider lines between sections (#F3F4F6)

Section 1: Basic Information
- Heading: "Basic Details" (18px, bold, #1F2937)
- Conference Name Input:
  - Label: "Conference Name*" (14px, medium)
  - Full width
  - Icon: Tag/Label
  - Placeholder: "e.g. Javaland 2025"
- Date Range Row (Flexbox 50/50):
  - Start Date Picker (Icon: Calendar)
  - End Date Picker (Icon: Calendar)
- Description:
  - Label: "Brief Description"
  - Rich Text Area (Bold, Italic, List icons)
  - Min-height: 120px

Section 2: Branding & Identity
- Heading: "Branding" (18px, bold)
- Logo Upload Area:
  - Drag-and-drop zone with dashed border (#D1D5DB)
  - Icon: Cloud Upload (blue)
  - "Click to upload or drag and drop logo"
  - Preview thumbnail (if uploaded)
- Primary Color Picker:
  - Label: "Primary Branding Color"
  - Small color square button + Hex input field (#2563EB)
  - Preview circle showing how UI elements will look

Section 3: Settings
- Heading: "Conference Settings" (18px, bold)
- Max Talks per Day (Number Input)
- Public Registration Toggle:
  - Modern switch UI (Blue when active)
  - Label: "Allow public attendee registration"

Form Actions (Sticky Footer or Bottom):
- Right-aligned buttons:
  - "Cancel" (Secondary, white/border, 12px right margin)
  - "Save as Draft" (Secondary, white/border)
  - "Create Conference" (Primary, Blue Gradient)
- Height: 48px
- Rounded 8px

- Validation: Red border + helper text for required fields or invalid dates

4. Footer Actions (Context-specific):
- IF CREATING: "Create Conference" (Primary button)
- IF EDITING: "Save Changes" (Primary button)
- "Cancel" button (always present)
```

---

## 5. Conference Detail Page

**Prompt:**
```
Create a premium conference detail dashboard wireframe with a tabbed interface.

High-Impact Header (Full-width):
- Height: 200px
- Background: Dynamic gradient based on branding color
- Large Conference Name (white, 36px, bold)
- Date range + Location pill
- ADMIN Actions (top-right overlay): "Edit", "Send Notification", "Delete"

Navigation Tabs (Below header):
- Background: White, border bottom #E5E7EB
- Overview | Schedule | Talks | Rooms | Statistics
- Active tab: Blue text, 3px bottom border
- Height: 56px

Content Area (Padding 32px, max-width 1200px):

Tab 1: Overview
- Split View (2 columns):
  - Left (66%):
    - Description card with Typography spacing
    - Key Milestones / Timeline
  - Right (33%):
    - Quick Stats Card (Talks, Speakers, Attendees)
    - Organizer contact card

Tab 2: Schedule (Calendar Grid)
- Vertical time axis (left), Horizontal Room axis (top)
- Colorful Talk Blocks (status-coded)
- Clicking a block opens a mini-detail popover

Tab 3: Talks Management
- Filter Bar (Search, Status: Draft/Proposed/Accepted)
- Data Table:
  - Columns: Title, Speaker (w/ Avatar), Time/Slot, Status (Pill)
  - Rows: Selection checkboxes, hover higlight

Tab 4: Rooms
- Card Grid for Rooms
- Each Card: Name, Capacity Bar (Progress bar style), Current/Next Talk

Tab 5: Analytics
- Dashboard view:
  - Chart 1: Registration trend (Line)
  - Chart 2: Talk ratings (Bar)
  - Chart 3: Attendance by room (Pie)

Style:
- Cards: White w/ subtle 1px gray border, 12px radius
- Typography: Inter, consistent sizing
- Interactions: Tab switching with fade transition
```

---

## 6. Talk List Page

**Prompt:**
```
Create a modern, feature-rich Talk List wireframe with a premium table/card toggle.

Header Area:
- Title "Talks Catalog" (28px, bold)
- Utility Bar (Flexbox):
  - Search Input (width: 300px, icon left)
  - Filter Hub (Dropdown Selection): Conference, Status, Track
  - View Toggle: Icon buttons for List View vs. Grid View

Main Content (List View - Default):
- Refined Data Table:
  - Header: #F9FAFB background, bold text
  - Title Column: Large text, clickable
  - Speaker Column: Avatar + Name
  - Status Column: Premium pills (Draft: Gray, Proposed: Blue, Accepted: Green, Rejected: Red)
  - Rating Column: Stars (Gold)
  - Actions Column: Dropdown (View, Edit, More)
- Hover effect per row (light blue background)

Main Content (Grid View):
- Modern Cards (3 per row):
  - Header: Status badge + Bookmarked icon
  - Body: Large Title, Speaker name w/ avatar
  - Footer: Conference name, Date/Time, Rating

Side Filters (Optional Sidebar):
- Checkbox groups for Tags, Difficulty Level (Entry, Intermediate, Pro)

Pagination Footer:
- Rows per page dropdown
- Centered page navigation (1, 2, 3...)
- Prev/Next arrow icons

Design System:
- Colors: Main text #1F2937, Muted text #6B7280, Brand Blue #2563EB
- Spacing: 16px table padding, 24px grid gap
- Interaction: Smooth view switching animation
```

---

## 7. Talk Detail Page

**Prompt:**
```
Create a detailed, modern talk view wireframe with premium design.

Page Header (full-width, gradient background):
- Gradient: Conference primary color or default (#2563EB to #1E40AF)
- Height: 280px
- Padding: 48px 0
- Content (max-width 1200px, centered):
  - Breadcrumb (white, 14px): Dashboard > Talks > [Talk Title]
  - 16px spacing
  - Talk title (48px, bold, white)
    - Max 2 lines, truncate with ellipsis
  - 16px spacing
  - Meta row (flexbox, white text):
    - Status badge (left):
      - ACCEPTED: Green bg, white text
      - PROPOSED: Blue bg, white text
      - DRAFT: Gray bg, white text
      - Rounded pill, 10px padding
    - Conference name (clickable, underline on hover)
    - Separator dot
    - Date & time with clock icon
    - Separator dot
    - Duration badge
  - 24px spacing
  - Speaker row:
    - Speaker avatar (48px, circular, white border)
    - Speaker name (18px, medium, white)
    - Role badge ("Speaker", small pill)

Action Bar (sticky, below header):
- Background: White
- Shadow: 0 2px 8px rgba(0,0,0,0.08)
- Height: 64px
- Content (max-width 1200px, centered):
  - LEFT: Room info:
    - Location icon + "Room A, Building 1"
    - Capacity icon + "120 seats"
  - RIGHT: Action buttons (role-based):
    - SPEAKER/ADMIN:
      - "Edit Talk" (secondary button)
      - "Upload Slides" (secondary button)
      - "Delete" (danger button, red)
    - ATTENDEE:
      - Thumbs up/down voting (icon buttons with counts)
      - "Give Feedback" (primary button)
    - ALL:
      - "Add to Schedule" (bookmark icon button)
      - "Share" (share icon button)

Main Content (2-column layout, max-width 1200px):

LEFT COLUMN (70%, padding-right: 32px):

Section 1 - Description Card:
- White background, rounded 12px
- Padding: 32px
- Shadow: 0 1px 3px rgba(0,0,0,0.08)
- "About this talk" heading (24px, bold, #1F2937)
- 16px spacing
- Description text (16px, line-height 1.6, #374151)
- 24px spacing
- Tags row:
  - Small pills (blue background #EFF6FF, blue text #1E40AF)
  - "Clean Architecture", "Spring Boot", "Advanced"
  - 8px spacing between tags

Section 2 - Slides Card (24px spacing below):
- Same card styling
- "Presentation Slides" heading (20px, bold)
- 16px spacing
- IF UPLOADED:
  - PDF viewer embed (600px height)
  - Download button (icon + "Download PDF", secondary)
- IF NOT UPLOADED:
  - Empty state:
    - Document icon (64px, #E5E7EB)
    - "Slides not yet available" (16px, #6B7280)
    - "Check back closer to the presentation" (14px, #9CA3AF)
  - SPEAKER/ADMIN only:
    - "Upload Slides" button (primary, gradient)
    - File picker (PDF only, max 10MB)
    - Drag-and-drop zone

Section 3 - Schedule Card (24px spacing below):
- Same card styling
- "Schedule Information" heading (20px, bold)
- 16px spacing
- Info rows (icon + text, 16px spacing between):
  - Calendar icon + "March 15, 2025"
  - Clock icon + "2:00 PM - 2:45 PM (45 minutes)"
  - Location icon + "Room A, Building 1 (Capacity: 120)"
- ADMIN only:
  - "Reschedule" button (secondary, 16px spacing above)

Section 4 - Feedback & Ratings Card (24px spacing below):
- Same card styling
- "Ratings & Feedback" heading (20px, bold)
- 16px spacing

Rating Summary:
- Large star display (left):
  - Average rating number (64px, bold, #1F2937): "4.8"
  - 5 stars (filled based on average, 32px size, gold #F59E0B)
  - Total count below: "Based on 47 ratings" (14px, #6B7280)
- Rating distribution (right):
  - Horizontal bars for each star level (5 to 1)
  - Bar: Gray background, blue fill, percentage label
  - "5 stars: 78% (37)"
  - "4 stars: 15% (7)"
  - etc.

24px spacing

"Give Feedback" button (ATTENDEE only):
- Primary gradient button
- Opens modal

32px spacing

Feedback List:
- "All Feedback" subheading (18px, bold)
- 16px spacing
- Feedback cards (stacked, 16px spacing):
  - Each card:
    - Light background (#F9FAFB)
    - Rounded 8px
    - Padding: 20px
    - User row:
      - Avatar (40px, circular)
      - Name (16px, bold, #1F2937)
      - Timestamp (14px, #9CA3AF, "2 days ago")
    - Star rating (16px size, gold)
    - Comment text (15px, #374151, line-height 1.5)
    - Helpful button: "Was this helpful?" + thumbs up count

RIGHT COLUMN (30%):

Speaker Info Card:
- White background, rounded 12px
- Padding: 24px
- Shadow: 0 1px 3px rgba(0,0,0,0.08)
- Sticky (top: 80px)
- Speaker photo (120px, circular, centered)
- 16px spacing
- Speaker name (20px, bold, centered, #1F2937)
- Role badge (centered, blue pill)
- 16px spacing
- Bio (14px, #6B7280, line-height 1.5)
- 20px spacing
- Contact button (secondary, full width, email icon)
- 20px spacing
- "Other talks by [Name]" subheading (16px, bold)
- 12px spacing
- Talk links (stacked, 12px spacing):
  - Talk title (14px, #2563EB, hover underline)
  - Date (12px, #9CA3AF)

24px spacing below

Related Talks Card:
- Same card styling
- "Related Talks" heading (18px, bold)
- 16px spacing
- List of 3 related talks:
  - Small card (hover: light background)
  - Talk title (14px, bold, #1F2937)
  - Speaker name (12px, #6B7280)
  - Time + room (12px, #9CA3AF)
  - 12px spacing between items

24px spacing below

Quick Stats Card:
- Same card styling
- "Statistics" heading (18px, bold)
- 16px spacing
- Stat rows (icon + label + number):
  - Eye icon + "Views" + "342"
  - Users icon + "Interested" + "89"
  - Star icon + "Avg Rating" + "4.8"
  - Thumbs up icon + "Upvotes" + "67"
  - 16px spacing between rows

Design System:

Colors:
- Header gradient: #2563EB to #1E40AF
- Background: #F9FAFB
- Card: #FFFFFF
- Text primary: #1F2937
- Text secondary: #6B7280
- Text tertiary: #9CA3AF
- Border: #E5E7EB
- Stars: #F59E0B
- Success: #10B981
- Danger: #EF4444

Typography:
- Title: 48px, bold
- Section heading: 24px, bold
- Subheading: 20px, bold
- Body: 16px, regular
- Small: 14px
- Line height: 1.5-1.6

Spacing:
- Section spacing: 24px
- Card padding: 32px (large), 24px (medium)
- Element spacing: 16px
- Small spacing: 8px

Shadows:
- Card: 0 1px 3px rgba(0,0,0,0.08)
- Hover: 0 4px 12px rgba(0,0,0,0.12)

Interactions:
- Smooth transitions: 200ms ease
- Button hover: Lift effect
- Card hover: Light background
- Sticky action bar on scroll
- Loading states for async actions

Responsive:
- Desktop (>1024px): 70/30 split
- Tablet (768-1024px): 60/40 split
- Mobile (<768px): Single column, stacked
```

---

## 8. Create/Edit Talk Page

**Prompt:**
```
Create a modern, streamlined form wireframe for talk submission with premium UI components.

Page Header:
- "Submit a Talk" / "Edit Proposal" (28px, bold, #1F2937)
- Subtext: "Share your knowledge with the community."
- Breadcrumb: Dashboard > Talks > New

Form Container:
- Centered layout (max-width 850px)
- Multi-step progress indicator (top):
  - Step 1: Info (Active: Blue circle, bold text)
  - Step 2: Media
  - Step 3: Review
  - Connected by thin gray lines

Section 1: Talk Details
- Talk Title Input:
  - Floating label style
  - Right-aligned character counter (e.g., 24/100)
- Description / Abstract:
  - Markdown-enabled text editor
  - Toolbar for Bold, Code, Link
  - Word count indicator
- Talk Track/Topic (Multi-select dropdown):
  - Chips/Tags generated on selection

Section 2: Authorship
- Primary Speaker (Profile card style):
  - User's name and bio preview
  - "+ Add Co-speaker" button (secondary)

Section 3: Multimedia & Resources
- Slide Upload Component:
  - Drag-and-drop zone with PDF icon
  - Progress bar for uploads
- External Links (URL inputs for GitHub, Website)

Footer Actions:
- "Back" (secondary, only from step 2)
- "Save Draft" (link button style)
- "Next / Submit" (Primary Blue Gradient)

Design Details:
- 16px border-radius on cards
- Shadow: 0 4px 12px rgba(0,0,0,0.05)
- Animation: Smooth transition between form steps
```

---

## 9. Schedule / Calendar Page

**Prompt:**
```
Create a premium, interactive conference schedule/calendar wireframe.

Functional Toolbar (Top):
- Date Navigation: [<] Today [>] (Pill buttons)
- Current View Indicator: "Mon, Mar 15 - Wed, Mar 17"
- Filter Dropdown: By Room, By Track
- View Toggle: Day | Week | List (Active: Blue rounded button)
- "Sync to Calendar" button (Secondary)

Calendar View (Grid):
- Horizontal axis: Days or Rooms
- Vertical axis: Time blocks (8:00 AM to 6:00 PM)
- Grid Background: Subtle gray lines (#F3F4F6)

Talk Blocks (within cells):
- Style: Solid background, rounded 8px, 2px left-border accent
- Content:
  - Time Range (Bold, 12px)
  - Title (Semi-bold, 14px)
  - Speaker Name (12px, #6B7280)
- Colors: Coded by Track (e.g., Tech: Blue, Biz: Green, Soft Skills: Purple)
- Interaction:
  - Hover: Opacity change + tooltip
  - Drag-and-drop (ADMIN only): Smooth shadow on move

Mobile View:
- Vertical timeline of talks
- Collapsible "Day" selector at top

Design System:
- Typography: Concise labels, uppercase time headers
- Spacing: Minimal gutters between blocks
```

---

## 10. Room Management Page

**Prompt:**
```
Create a modern room management wireframe for admins with a focus on data clarity.

Header Section:
- Title: "Facility Management" (28px, bold)
- Stats Row: Total Rooms (12), Active (10), Setup (2)
- "+ Add Room" Button (Right-aligned, Blue Gradient)

Room List Table:
- Modern table layout w/ 1px border cards
- Columns:
  - Room Name: Strong text w/ Location icon mapping
  - Capacity: Pill with number (e.g. "50 seats")
  - Amenities: Row of icons (Projector, Mic, Wi-Fi, Coffee)
  - Current Status: Toggle Switch (Active/Inactive)
  - Actions: Edit, Delete, View Schedule (Icons)

Interactive Room Capacity Bars:
- Percentage width indicators for current occupancy

Edit Room Modal:
- Slide-over or Modal view
- Fields: Name, Floor, Capacity, Equipment List (Checkboxes)
- Layout: Clean 2-column form

Design System:
- Colors: Active green #10B981, Inactive gray #9CA3AF
- Icons: Lucide/Feather icon style (thin lines)
```

---

## 11. User Profile Page

**Prompt:**
```
Create a premium user profile and settings wireframe.

Profile Cover Area:
- Background: Subtle geometric pattern or light blue gradient
- Height: 180px
- Avatar: Large circle (120px) with white border, overlapping the cover
- Content (Next to Avatar):
  - User Name (24px, bold)
  - Role Badge (e.g. "Speaker" in Purple pill)
  - Join Date (14px, muted)

Navigation Tabs:
- Personal Info | My Talks/Activity | Security | Notifications

Content Area 1: Personal Info
- 2-Column Grid:
  - LEFT: Bio / About Me (Rich text)
  - RIGHT: Details (Email, Organization, Social Links w/ icons)

Content Area 2: My Talks (Speaker view)
- Horizontal scroll of talk cards or a clean list
- Status indicators for current submissions

Security Sidebar:
- Password update fields
- Two-factor authentication toggle

Design System:
- Radius: 12px on all cards
- Colors: Profile accent #4F46E5
```

---

## 12. Notifications Page

**Prompt:**
```
Create a clean, focused Notification Center wireframe.

Page Header:
- Title "Inbox" (24px, bold)
- "Mark all as read" button (Secondary link style)

Notification List:
- Individual Items (Stacked):
  - Background: White (Read) vs. Very light blue (Unread)
  - Left Icon: Coded by type (Talk status, Schedule change, New Feedback)
  - Content: 
     - Bold Title (15px)
     - Short summary (14px, #374151)
     - Relative time (e.g. "15m ago")
  - Action row: "View Details", "Archive" (Visible on hover)

Empty State:
- Illustration of a paper airplane or quiet bell
- "All caught up!" text

Design Details:
- 1px border between items (#E5E7EB)
- Interaction: Swipe to delete (on mobile view)
```

---

## 13. Send Notification Page (ADMIN)

**Prompt:**
```
Create a professional admin tool for broadcasting notifications.

Form Container:
- Max-width 700px, centered
- Header: "Broadcast Announcement"

Recipient Selector:
- Type-ahead search for user groups (e.g. "All Speakers", "Attendee List")
- Visual counter: "1,240 recipients selected"

Message Composer:
- Input: Subject Line
- Textarea: Message Body (Markdown enabled)
- Preview pane (Live update) showing how it looks on mobile/desktop

Delivery Options:
- Checkbox: Send as In-app Notification
- Checkbox: Send as Email
- Schedule field: Date/Time picker (Optional)

Execution:
- Large "Send Broadcast" button (Danger/Important color like Intense Blue or Red)
- Confirmation Modal: "Are you sure? This action cannot be undone."
```

---

## 14. Voting & Feedback Interface

**Prompt:**
```
Create a modern, high-conversion feedback modal wireframe.

Layout:
- Centered Modal (width: 500px)
- Header: "How was the talk?" w/ Close button (X)

Interactive Elements:
- Overall Sentiment: Large Thumbs Up / Thumbs Down icons (Outlined, fills with Blue/Red on click)
- Star Rating: 5-star sequence (Gold, large format)
- Quick Tags: "Informative", "Inspiring", "Technical", "Entertaining" (Clickable pills)

Written Feedback:
- Textarea with "Write a short comment..." (14px)
- Checkbox: "Post anonymously"

Action:
- "Submit Feedback" (Primary gradient button)

Design System:
- Radius: 20px (Soft corners)
- Animation: Subtle scale-up when modal opens

---

## 14.1. Delete Confirmation Modal (Conference/Talk/Room)

**Prompt:**
```
Create a modern, clear confirmation modal for deleting high-importance items like a Conference.

Layout:
- Centered Modal (width: 450px)
- Padding: 32px
- Border radius: 16px

Content:
- Warning Icon (top-center): Red triangle w/ exclamation mark (64px, background: #FEF2F2, icon: #EF4444)
- Heading: "Delete Conference?" (20px, bold, #1F2937, centered)
- Subtext: "This action cannot be undone. All talks, rooms, and schedule data associated with this conference will be permanently removed." (14px, #6B7280, centered)

Inputs (Confirmation Step):
- Label: "To confirm, type the conference name below:"
- Input field: (Full width, placeholder: "Enter name to confirm")

Actions (Bottom):
- Flexbox: 2 columns, gap 12px
- "Cancel" (Secondary button, full width, 44px height)
- "Delete Permanently" (Danger button, red #DC2626, full width, 44px height)

Style:
- Stark white background
- Backdrop blur (blur-sm)
```
```

---

## 15. Search Results Page

**Prompt:**
```
Create a modern global search wireframe with categorized results.

Header Section:
- Search Input (Full width, clear button, active focus effect)
- Context: "Showing 42 results for 'Architecture'"

Layout:
- Left Sidebar: Filters (Type: Talk, User, Room; Date: Past/Future)
- Right Main Area: Result List

Result Items (By Category):
- Talks: Card w/ Title, speaker, and snippet of description highlighting the match
- Users: Avatar circle w/ name and title
- Rooms: Icon w/ capacity info

Design System:
- Highlight matching text in bold/blue
- Card radius: 8px
```

---

## 16. Error Pages (404, 500)

**Prompt:**
```
Create a clean, friendly error page wireframe.

Central Element:
- Large Illustration (e.g. 404 in 3D blocks or a broken circuit)
- Title: "Lost in transit?" (404) or "Something went wrong" (500)
- Subtext: "The page you are looking for has been moved or doesn't exist."

Navigation Options:
- Button: "Back to Home" (Primary Blue)
- Link: "Report this issue" (Muted text)

Style:
- Spacious layout, centered typography
```

---

## 17. Mobile Navigation

**Prompt:**
```
Create a sleek mobile-first navigation wireframe.

Top Bar:
- CoMaSys Logo (centered)
- Hamburger icon (left)
- Profile Icon (right)

Drawer (Expanded):
- Background: White w/ subtle blur overlay on main content
- Vertical Nav Items: Dashboard, Conferences, Talks, Rooms
- Active Item: Colored text + bold
- Bottom Section: "Logout" button with divider

Bottom Navigation (App-style alternative):
- 4-tab bar: Home, Schedule, Alerts, Profile
- Floating Action Button (FAB) in center for "+ New Talk"
```

---

## Design System Notes

**Color Palette:**
- Primary: Professional blue (#2563EB)
- Secondary: Accent teal (#14B8A6)
- Success: Green (#10B981)
- Warning: Yellow (#F59E0B)
- Error: Red (#EF4444)
- Neutral: Grays (#F3F4F6, #6B7280, #1F2937)

**Status Colors:**
- DRAFT: Gray
- PROPOSED: Blue
- ACCEPTED: Green
- REJECTED: Red
- CANCELED: Orange

**Typography:**
- Headings: Bold, clear hierarchy
- Body: Readable, 16px minimum
- Labels: 14px, medium weight

**Components:**
- Buttons: Rounded corners, clear states (hover, active, disabled)
- Cards: Subtle shadows, rounded corners
- Forms: Clear labels, inline validation
- Tables: Sortable headers, alternating rows
- Modals: Overlay with backdrop, centered
- Badges: Rounded, color-coded
- Icons: Consistent style (outline or solid)

**Spacing:**
- Consistent padding/margin (8px grid)
- Ample white space
- Clear visual grouping

**Accessibility:**
- High contrast text
- Keyboard navigation
- Screen reader friendly
- Focus indicators
- Alt text for images
