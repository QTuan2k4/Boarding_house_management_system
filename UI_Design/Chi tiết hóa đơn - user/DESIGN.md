---
name: Kinetic Ledger
colors:
  surface: '#f9f9ff'
  surface-dim: '#cfdaf2'
  surface-bright: '#f9f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f0f3ff'
  surface-container: '#e7eeff'
  surface-container-high: '#dee8ff'
  surface-container-highest: '#d8e3fb'
  on-surface: '#111c2d'
  on-surface-variant: '#464555'
  inverse-surface: '#263143'
  inverse-on-surface: '#ecf1ff'
  outline: '#777587'
  outline-variant: '#c7c4d8'
  surface-tint: '#4d44e3'
  primary: '#3525cd'
  on-primary: '#ffffff'
  primary-container: '#4f46e5'
  on-primary-container: '#dad7ff'
  inverse-primary: '#c3c0ff'
  secondary: '#006591'
  on-secondary: '#ffffff'
  secondary-container: '#39b8fd'
  on-secondary-container: '#004666'
  tertiary: '#3130c0'
  on-tertiary: '#ffffff'
  tertiary-container: '#4b4dd8'
  on-tertiary-container: '#d9d8ff'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e2dfff'
  primary-fixed-dim: '#c3c0ff'
  on-primary-fixed: '#0f0069'
  on-primary-fixed-variant: '#3323cc'
  secondary-fixed: '#c9e6ff'
  secondary-fixed-dim: '#89ceff'
  on-secondary-fixed: '#001e2f'
  on-secondary-fixed-variant: '#004c6e'
  tertiary-fixed: '#e1e0ff'
  tertiary-fixed-dim: '#c0c1ff'
  on-tertiary-fixed: '#07006c'
  on-tertiary-fixed-variant: '#2f2ebe'
  background: '#f9f9ff'
  on-background: '#111c2d'
  surface-variant: '#d8e3fb'
typography:
  display-lg:
    fontFamily: Inter
    fontSize: 36px
    fontWeight: '700'
    lineHeight: 44px
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Inter
    fontSize: 28px
    fontWeight: '700'
    lineHeight: 34px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 4px
  xs: 0.5rem
  sm: 0.75rem
  md: 1rem
  lg: 1.5rem
  xl: 2.5rem
  container-max: 1280px
  gutter: 24px
  margin-mobile: 16px
---

## Brand & Style

The design system is engineered for a modern SaaS environment focusing on property management and financial oversight. The brand personality is **reliable, precise, and effortless**, designed to instill confidence in landlords and property managers who handle significant financial data.

The design style follows **Modern Minimalism with a functional focus**. It prioritizes high legibility and a reduced cognitive load through generous whitespace, a structured systematic layout, and subtle depth. The aesthetic response should be one of "controlled efficiency"—where the interface recedes to let the user's data and financial metrics take center stage. Every element serves a functional purpose, avoiding decorative clutter in favor of crisp execution.

## Colors

The palette is anchored by **Indigo (#4F46E5)** as the primary action color, providing a sense of established authority and professional trust. **Secondary Blue (#0EA5E9)** is utilized for informational highlights and accentuating financial growth metrics.

**Neutral Logic:**
- **Surface:** The primary background is pure white to maximize contrast. Section backgrounds use a cool-toned gray (`#F8FAFC`) to differentiate content blocks without adding visual weight.
- **Typography:** Text is set in a deep Slate (`#1E293B`) to ensure high readability and a softer feel than pure black.
- **Semantic Status:** High-contrast badges use distinct color logic:
    - **Available/Paid:** Emerald/Green for positive flow.
    - **Occupied:** Blue for active state.
    - **Overdue:** Rose/Red for urgent attention.

## Typography

The typography system relies exclusively on **Inter**, a typeface designed for screens and high-density data. It provides the necessary clarity for financial spreadsheets and property lists.

- **Weight Strategy:** Use `SemiBold (600)` for section headers and `Bold (700)` for primary financial totals. Standard body text remains at `Regular (400)` to maintain a clean, airy feel.
- **Data Clarity:** For tables and numerical lists, ensure `font-variant-numeric: tabular-nums` is applied to keep columns of currency aligned perfectly.
- **Scale:** On mobile, large display fonts scale down to prevent awkward wrapping, while body text remains consistent at 16px to ensure accessibility.

## Layout & Spacing

This design system utilizes a **8px grid system** for consistent spatial relationships. The layout philosophy is a **fluid-to-fixed hybrid**:
- **Desktop:** A 12-column grid with a maximum container width of 1280px. Sidebar navigation is fixed (280px), while the content area expands.
- **Tablet:** 8-column grid with reduced margins (32px).
- **Mobile:** Single column with 16px margins. Elements like charts should become horizontally scrollable cards or stack vertically.

Margins and gutters are generous (`24px` default) to prevent the dashboard from feeling cramped, which is critical for complex data management.

## Elevation & Depth

Visual hierarchy is established through **Tonal Layers** and **Ambient Shadows**.

- **Surfaces:** The base layer is `#F8FAFC`. White cards (`#FFFFFF`) sit on top of this layer to signify interactive or data-holding modules.
- **Shadows:** We use a "Soft-Focus" shadow technique. Instead of harsh black shadows, use a diffused Indigo-tinted shadow: `0 4px 6px -1px rgba(79, 70, 229, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03)`. 
- **Z-Axis:**
    - **Level 0 (Base):** Background.
    - **Level 1 (Cards):** Property cards, data tables.
    - **Level 2 (Popovers):** Tooltips, dropdown menus.
    - **Level 3 (Modals):** Form entries, room management overlays.

## Shapes

The design system adopts a **Rounded (0.5rem / 8px base)** corner language, adjusted to **12px (`rounded-lg`)** for primary UI containers like cards and input fields.

- **Primary Containers:** 12px corners provide a friendly yet professional appearance.
- **Interactive Elements:** Buttons and Input fields also utilize the 12px radius to maintain consistency across the form-heavy interface.
- **Status Badges:** Use a fully rounded pill-shape (`rounded-full`) to distinguish them from structural elements and buttons.

## Components

### Buttons
- **Primary:** Solid `#4F46E5` with white text. 12px corner radius. Heavyweight padding (12px 24px).
- **Secondary:** Ghost style with an Indigo border and transparent background.
- **Icon Buttons:** Square 12px radius with centered icons for actions like "Edit" or "Delete" in table rows.

### Data Tables
Tables are the core of the management system. Rows should have a subtle hover state (`#F1F5F9`) and a minimum height of 56px. Use horizontal dividers only; remove vertical lines to maintain the minimalist aesthetic.

### Status Badges
High-contrast badges are essential for financial transparency:
- **Paid / Available:** Emerald background, Dark Green text.
- **Overdue / Alert:** Rose background, Dark Red text.
- **Occupied:** Blue background, Dark Blue text.
All badges use `font-weight: 600` and small-caps or uppercase for immediate recognition.

### Input Fields
Inputs use a 1px border (`#E2E8F0`). On focus, the border transitions to Primary Indigo with a soft 3px outer glow. Labels always sit above the field for maximum clarity.

### Financial Charts
Charts should use a simplified line or bar style. The primary trend line uses `#4F46E5` with a subtle gradient fill underneath to signify volume and growth.