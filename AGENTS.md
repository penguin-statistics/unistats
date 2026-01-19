# Design

## 1. Overview & Core Philosophy
The UI design language is characterized by a futuristic, tactical, and clean aesthetic, often seen in high-end sci-fi strategy or RPG games. It balances utilitarian data display with stylized technological ornamentation.

**Key Principles:**
*   **Clarity & Hierarchy:** Data is presented clearly with dramatic size contrasts for emphasis.
*   **Geometric Brutalism:** The use of repeating geometric shapes, sharp angles, and technical wireframes.
*   **Tech-Deco:** The layout is heavily accented with non-functional technical decorations (barcodes, alphanumeric strings, crosshairs, dashed lines) to enhance the futuristic feel.
*   **High Contrast Accents:** A largely monochrome base is sharply contrasted with a vibrant electric yellow for active states and primary actions.

---

## 2. Color System

The palette is strictly controlled, relying on shades of gray with specific functional accent colors.

| Role | Color Name | Hex Code / Description | Usage |
| :--- | :--- | :--- | :--- |
| **Backgrounds** | Tech Gray Light | ~`#EBEBEB` or `#F0F0F0` | Main canvas background, card backgrounds. |
| | Tech Gray Dark | ~`#222222` or `#333333` | Modals, navigation bars, overlays. |
| **Text & Icons** | Primary Ink | ~`#2A2A2A` or `#333333` | Main headers, body text, data values on light backgrounds. |
| | Secondary Label | ~`#888888` or `#999999` | Sub-labels, descriptive text, inactive states. |
| | Inverse Ink | `#FFFFFF` (White) | Text and icons sitting on dark or yellow backgrounds. |
| **Accents** | **Electric Yellow** | ~`#F7E929` | **Primary Action Color.** Active buttons, highlights, selected tabs, important confirmations. |
| | Growth Green | ~`#A8E03F` or `#BFFF00` | Positive stat changes, level increases (e.g., the "+0"). |
| **Utility** | Separator Gray | ~`#CCCCCC` | Thin dividing lines, inactive slider tracks, button outlines. |

---

## 3. Typography & Hierarchy

The typeface is a clean, modern, neo-grotesque sans-serif. It must be highly legible in both English and CJK characters.

*   **Weights:** Primarily uses Bold/Heavy for values and headers, and Regular/Medium for labels.
*   **Styling:** Text is almost always flat color. No gradients or heavy shadows on text.

**Hierarchy Scale (Estimated):**

1.  **Hero Data (XXL):** Used for critical numbers (e.g., Level "80", Brain "40"). *Approx. 72pt+.*
2.  **Primary Header (XL):** Section titles (e.g., "熔铸火焰"). Bold weight. *Approx. 36-48pt.*
3.  **Secondary Header (L):** Sub-sections (e.g., "等级提升"). Bold weight. *Approx. 24-30pt.*
4.  **Standard Value (M):** Data points (e.g., "490" Attack). Bold weight. *Approx. 20-24pt.*
5.  **Body/Label (S):** Standard labels (e.g., "EXP", "基础攻击力"). Regular/Medium weight. *Approx. 16-18pt.*
6.  **Tech-Deco Microtext (XS):** Decorative strings (e.g., "REF:32-C-801", "//----"). Uppercase, often slightly tracked out. *Approx. 10-12pt.*

---

## 4. Iconography & Graphic Elements

Icons and graphics are flat, geometric, and 2D.

**Functional Icons:**
*   **Style:** Solid shapes without internal detail outlines (silhouettes).
*   **Examples:** Sword (crossed), Checkmark (thick, inside a circle), Navigation icons (monitor, speaker, sliders).
*   **State:** Icons are usually dark gray on light backgrounds, or white when on dark/active backgrounds.

**Decorative Graphics (Tech-Deco):**
*   *Crucial for replication.* These elements must be sprinkled throughout the layout.
*   **Wireframes:** Geometric representations (e.g., the brain in Image 5).
*   **Brutalist Shapes:** Repeating abstract geometric patterns (e.g., the triangles in Image 0).
*   **Data Noise:** Barcodes, crosshairs (+), small chevrons (>>), dashed lines, and meaningless technical reference numbers.
*   **Textures:** Backgrounds rarely have flat fills. They feature subtle textures like:
    *   Faint topographical contour lines (Images 2, 3, 4).
    *   Diagonal striping (Image 6 navigation bar).
    *   Subtle digital noise/grain.

---

## 5. Components & UI Elements

### 5.1 Buttons & Toggles

**Stadium/Lozenge Buttons (Primary Actions):**
*   **Shape:** Fully rounded ends (stadium shape).
*   **Inactive State:** Light gray fill (~`#EBEBEB`), thin darker gray outline (~`#CCCCCC`), dark gray text.
*   **Active/Primary State:** Electric Yellow fill. Dark gray text.
    *   *Crucial Detail:* Active yellow buttons often feature a **double border effect**—the solid yellow button features a slightly lighter yellow internal stroke, or a very thin external yellow ring, giving it a "glowing" edge impression.
*   **Iconography:** Often contain a circular icon on the right side (e.g., checkmark, refresh symbol).

**Secondary Buttons:**
*   **Shape:** Rounded rectangles (smaller corner radius than stadium buttons).
*   **Style:** Light gray fill, dark text (e.g., "一键填充" in Image 2).

**Sliders (Image 3):**
*   **Track:** Extremely thin gray line (~1px).
*   **Handle:** A small, solid circle at the end of the active progress line. Minimalist.

### 5.2 Cards & Containers

**Selection Cards (Image 2):**
*   **Shape:** Square with slightly rounded corners.
*   **Background:** Light gray with subtle topographical texture.
*   **Content:** Central large crosshair (+) icon. Top left small decorative elements.

**Navigation Bar (Image 6):**
*   **Background:** Dark gray with strong diagonal stripe texture.
*   **Active Tab Highlights:** The active tab is indicated by a bright yellow shape that physically **breaks the upper boundary** of the navigation bar, creating a unique silhouette.

### 5.3 Modals (Image 7)

*   **Overlay:** Dark, semi-transparent backdrop.
*   **Container:** Solid dark gray rectangular container.
*   **Header:** Clear title top-left ("// 信物兑换"). Close 'X' top-right.
*   **Structure:** Content is divided by thin vertical or horizontal lines. Flow is indicated by large, thick chevrons (»).
*   **Footer:** Action buttons are bottom-right aligned.

---

## 6. Tailwind CSS Usage

This project uses **Tailwind CSS v4** for styling. Custom theme colors are defined in `apps/frontend/src/index.css`.

### Custom Colors

Use these Tailwind color utilities for the design system:

| Tailwind Class | CSS Variable | Usage |
| :--- | :--- | :--- |
| `bg-tech-gray-light` | `--color-tech-gray-light` | Main canvas, card backgrounds |
| `bg-tech-gray-dark` | `--color-tech-gray-dark` | Modals, navigation, overlays |
| `text-primary-ink` | `--color-primary-ink` | Main text on light backgrounds |
| `text-secondary-label` | `--color-secondary-label` | Sub-labels, inactive states |
| `text-inverse-ink` | `--color-inverse-ink` | Text on dark/yellow backgrounds |
| `bg-electric-yellow` | `--color-electric-yellow` | Primary action buttons, highlights |
| `hover:bg-electric-yellow-hover` | `--color-electric-yellow-hover` | Button hover states |
| `bg-growth-green` | `--color-growth-green` | Success states, positive changes |
| `border-separator-gray` | `--color-separator-gray` | Dividers, borders |
| `text-error` | `--color-error` | Error messages |

### Styling Guidelines

1. **Prefer Tailwind classes over inline styles** - Use utility classes for all styling
2. **Use custom colors** - Always use the design system colors via Tailwind utilities
3. **Mantine + Tailwind** - Use Mantine for complex components (Modal, Menu, Tabs), apply Tailwind for layout and simple styling
4. **Common patterns:**
   ```tsx
   // Stadium button shape
   className="rounded-full"

   // Tech-deco reference codes
   className="text-xs text-secondary-label uppercase tracking-wider"

   // Yellow accent bar
   className="w-1 h-8 bg-electric-yellow"

   // Card with separator border
   className="bg-tech-gray-light border border-separator-gray"
   ```

5. **Responsive design** - Use Tailwind breakpoint prefixes: `sm:`, `md:`, `lg:`

---

## 7. Layout & Spacing

*   **Grid:** The design relies on a strict grid structure (likely 8pt base).
*   **Alignment:**
    *   Labels and headers are predominantly **Left-Aligned**.
    *   Buttons and their internal text are **Center-Aligned**.
*   **Separators:** Sections are frequently divided by very thin, solid horizontal gray lines that span the width of the container (e.g., Image 0, Image 1).
*   **Padding:** Spacing is "airy" but controlled. Data blocks (Label + Value) are kept grouped tightly, with larger spacing between distinct groups.
