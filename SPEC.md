# Khenas Daycare & Nursery School - Website Specification

## Project Overview
- **Project Name**: Khenas Daycare & Nursery School Website
- **Type**: Multi-section single-page website
- **Core Functionality**: Professional daycare/nursery school website with enrollment information, academics, student life, and contact details
- **Target Users**: Parents looking for quality early childhood education in Tanzania

---

## UI/UX Specification

### Layout Structure

**Page Sections (in order):**
1. Navigation (sticky)
2. Hero Section
3. Key Highlights
4. About Us
5. Academics
6. Admissions
7. Student Life
8. News & Events
9. Gallery
10. Contact
11. Footer

**Responsive Breakpoints:**
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

### Visual Design

**Color Palette:**
- Primary Blue: `#1E5AA8` (trust, professionalism)
- Primary Gold: `#D4A84B` (warmth, premium)
- Light Blue: `#E8F4FC` (backgrounds)
- Dark Blue: `#0D3A6E` (text, headings)
- White: `#FFFFFF`
- Light Gray: `#F5F7FA`
- Text Dark: `#2D3748`
- Text Light: `#718096`

**Typography:**
- Headings: 'Nunito', sans-serif (friendly, rounded)
- Body: 'Open Sans', sans-serif (readable, professional)
- Font Sizes:
  - H1: 48px (mobile: 32px)
  - H2: 36px (mobile: 28px)
  - H3: 24px (mobile: 20px)
  - Body: 16px
  - Small: 14px

**Spacing System:**
- Section padding: 80px vertical (mobile: 60px)
- Container max-width: 1200px
- Grid gap: 30px
- Card padding: 30px

**Visual Effects:**
- Border radius: 12px (cards), 8px (buttons), 50% (icons)
- Box shadows: `0 4px 20px rgba(0,0,0,0.08)`
- Hover transitions: 0.3s ease

### Components

**Navigation:**
- Logo (left)
- Menu items (center on desktop, hamburger on mobile)
- CTA button (right)
- Sticky on scroll with shadow

**Hero Section:**
- Full-width background with gradient overlay
- Centered content
- Two CTA buttons (primary gold, secondary outline)
- Decorative elements (soft shapes)

**Cards:**
- White background
- Rounded corners
- Subtle shadow
- Icon/image at top
- Title and description

**Buttons:**
- Primary: Gold background, dark text
- Secondary: Blue outline
- Hover: Slight scale and shadow increase

**Form Inputs:**
- Rounded borders
- Focus state with blue border
- Clear labels
- Validation states

---

## Functionality Specification

### Core Features

1. **Responsive Navigation**
   - Desktop: Horizontal menu
   - Mobile: Hamburger menu with slide-in panel
   - Smooth scroll to sections

2. **Hero Section**
   - Animated text entrance
   - Interactive CTA buttons

3. **Key Highlights Grid**
   - 4 cards with icons
   - Hover effect

4. **About Section**
   - History, Mission, Vision, Values
   - Principal message
   - Achievements counter

5. **Academics Section**
   - Curriculum overview
   - Subjects grid
   - Daily schedule table
   - Special programs cards

6. **Admissions Section**
   - Requirements list
   - Process steps
   - Documents checklist
   - Fees table (placeholder)
   - Application button

7. **Student Life Section**
   - Activity cards
   - Environment features
   - Non-boarding clarification

8. **News & Events**
   - Blog cards grid
   - Date badges

9. **Gallery**
   - Masonry-style photo grid
   - Lightbox on click

10. **Contact Section**
    - Contact info cards
    - Embedded Google Map
    - Contact form with validation
    - Office hours

11. **Floating WhatsApp Button**
    - Fixed position bottom-right
    - Opens WhatsApp chat

12. **Social Media Optimization (SEO)**
   - Open Graph (OG) tags for Facebook/Instagram sharing
   - Twitter Card tags for professional Twitter sharing
   - Absolute URLs for images and metadata
   - Favicon and Apple Touch Icon support
   - Direct Instagram integration in footer

### User Interactions
- Smooth scrolling between sections
- Mobile menu toggle
- Form validation with error messages
- Gallery lightbox
- Scroll-triggered animations

### Edge Cases
- Form validation for empty fields
- Invalid email format detection
- Mobile menu closes on link click
- Image fallback for broken images

---

## Acceptance Criteria

1. ✅ Page loads without errors
2. ✅ All sections visible and properly styled
3. ✅ Navigation works on mobile and desktop
4. ✅ All links scroll to correct sections
5. ✅ Form validates required fields
6. ✅ Responsive on all breakpoints
7. ✅ Colors match brand (blue/gold)
8. ✅ Typography is readable and consistent
9. ✅ WhatsApp button is visible and functional
10. ✅ Gallery images display properly