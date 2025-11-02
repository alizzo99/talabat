# Design Guidelines: Personal Sales & Orders Management System

## Design Approach

**Selected Framework**: Material Design with RTL Arabic adaptation
**Justification**: Information-dense productivity application requiring clear data presentation, established form patterns, and robust table components. Material Design provides excellent structure for data-heavy dashboards while maintaining visual clarity.

## Core Design Elements

### A. Typography

**Font Family**: 
- Primary: 'Cairo' or 'Tajawal' (Google Fonts) - optimized for Arabic RTL
- Fallback: system-ui, sans-serif

**Hierarchy**:
- Page Titles: text-2xl to text-3xl, font-bold
- Section Headers: text-xl, font-semibold
- Card Titles: text-lg, font-medium
- Body Text: text-base, font-normal
- Labels/Captions: text-sm, font-medium
- Table Data: text-sm, font-normal

**Direction**: All text and layouts must be RTL (dir="rtl")

### B. Layout System

**Spacing Scale**: Use Tailwind units of 2, 4, 6, 8, 12, 16, 20, 24
- Component padding: p-4, p-6, p-8
- Section margins: mb-6, mb-8, mb-12
- Card spacing: gap-4, gap-6
- Form field spacing: space-y-4

**Grid Structure**:
- Dashboard stats cards: grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6
- Tables: Full-width with responsive horizontal scroll on mobile
- Forms: Single column with max-w-2xl
- Sidebar: Fixed width 256px (w-64) on desktop, collapsible drawer on mobile

### C. Component Library

**Navigation**:
- Right-aligned sidebar (RTL) with icon + label navigation items
- Collapsible hamburger menu on mobile
- Active state with subtle background highlight
- Logo placement at top-right of sidebar

**Dashboard Cards (Stats)**:
- White background with subtle shadow (shadow-sm)
- Rounded corners (rounded-lg)
- Icon at top-right corner with background circle
- Large number display (text-3xl, font-bold)
- Label below (text-sm, text-gray-600)
- Color-coded icons: Blue (orders), Green (sales), Orange (expenses), Purple (profit)

**Data Tables**:
- Alternating row backgrounds (even:bg-gray-50)
- Sticky header with bold labels
- Hover state on rows (hover:bg-gray-100)
- Action buttons (edit/delete) in rightmost column
- Status badges with rounded-full pills
- Responsive: Stack cells vertically on mobile or horizontal scroll

**Forms**:
- Floating labels or top-aligned labels
- Input fields with border and focus state (focus:ring-2 focus:ring-primary)
- Rounded inputs (rounded-md)
- Clear validation states (red border for errors)
- Submit button: Primary blue, full-width on mobile
- Form sections separated by subtle dividers

**Charts**:
- Use Recharts library
- Bar chart for 7-day sales overview
- Clean grid lines, labeled axes
- Tooltip on hover
- Primary blue for bars

**Status Badges**:
- Order statuses: جديد (blue), قيد التجهيز (orange), تم التوصيل (green), ملغى (red)
- Rounded-full, px-3 py-1, text-xs
- Light background with darker text

**Buttons**:
- Primary: Blue background, white text, rounded-md, px-4 py-2
- Secondary: Gray border, gray text, white background
- Danger: Red background for delete actions
- Icon buttons: Square with icon centered, hover state

**Modal/Dialogs**:
- Centered overlay with backdrop (bg-black/50)
- White content box with rounded-lg and shadow-xl
- Close button at top-left (RTL)
- Actions at bottom (cancel left, confirm right in RTL)

### D. Specific Page Layouts

**Dashboard Page**:
- 4-column stats grid at top (stacks to single column on mobile)
- Sales chart below stats (full-width card)
- Recent orders table at bottom (last 5 entries)

**Orders Page**:
- "Add Order" button at top-right (RTL)
- Filters row (status dropdown, search input)
- Full orders table with pagination
- Order form in modal/drawer

**Expenses Page**:
- Similar layout to Orders
- Category filter dropdown
- Monthly total summary card at top

**Reports Page**:
- Month selector at top
- Summary cards showing: Total Sales, Total Costs, Total Expenses, Net Profit
- Best/worst products section (2-column cards)
- Export buttons (Excel and PDF) at bottom-right

### E. Visual Treatment

**Colors (User-Specified)**:
- Primary: #3b82f6 (Blue)
- Primary Dark: #2563eb
- Success: #10b981 (Green)
- Danger: #ef4444 (Red)
- Warning: #f59e0b (Orange)
- Gray: #6b7280
- Gray Light: #f3f4f6
- White: #ffffff
- Background: #f9fafb

**Elevation**:
- Cards: shadow-sm
- Modals: shadow-xl
- Dropdowns: shadow-md
- Sidebar: shadow-lg (desktop only)

**Interactive States**:
- Buttons: Slight darkening on hover, scale-95 on active
- Table rows: Background change on hover
- Form inputs: Ring on focus
- No animations except for modal/drawer slide-in (duration-200)

## Critical Implementation Notes

1. **RTL Support**: All margins, paddings, text alignment must respect RTL direction
2. **Mobile Responsiveness**: Sidebar becomes bottom drawer, stats cards stack, tables scroll horizontally
3. **Data Display Priority**: Clarity over decoration - numbers must be immediately readable
4. **Form Validation**: Clear inline error messages in Arabic
5. **Empty States**: Show helpful messages when no data exists
6. **Loading States**: Simple spinner or skeleton screens for data fetching
7. **Authentication**: Minimal login page with centered form, no marketing content needed

## Images

No hero images required. This is a utility application focused on data management. All visual elements should be functional (charts, icons, data visualizations).