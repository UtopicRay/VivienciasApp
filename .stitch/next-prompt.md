---
page: homepage
---
Create the home feed screen for VivenciasApp, displaying a list of user experiences (vivencias) in a scrollable feed format.

**DESIGN SYSTEM (REQUIRED):**

## Color Palette
- Primary Blue: #208AEF
- Primary Blue Light: #E6F4FE
- Background: #F8F9FA
- Surface: #FFFFFF
- Text Primary: #1A1A1A
- Text Secondary: #6B7280
- Border: #E5E7EB

## Typography
- Font: Inter
- H1: 28px
- H2: 24px
- H3: 20px
- Body: 16px
- Caption: 14px

## Spacing
- xs: 4px
- sm: 8px
- md: 16px
- lg: 24px
- xl: 32px

## Border Radius
- Small: 8px
- Medium: 12px
- Large: 16px

## Visual Style
- Clean, modern, minimalist
- Soft shadows for depth
- Blue accent for interactive elements
- Cards with rounded corners

**Page Structure:**

### Header Area
- **Greeting**: "Hola, [Nombre]" in large bold text
- **Subtitle**: "¿Qué vivencias tienes para hoy?" in secondary color
- **Profile Avatar**: Small circular avatar on the right side

### Experience Cards
Each card should contain:
- **Cover Image**: Full-width image with rounded corners
- **Title**: Bold, 18px font
- **Description**: 2-3 lines of text in secondary color
- **Date**: Small caption with calendar icon
- **Location**: Small caption with pin icon
- **Author**: Small circular avatar + name
- **Actions**: Heart (like) and comment icons with counts

### Card Styling
- Background: White (#FFFFFF)
- Border radius: 12px
- Shadow: Level 2 (0 4px 6px rgba(0,0,0,0.15))
- Margin bottom: 16px
- Padding: 12px

### Floating Action Button (FAB)
- Position: Bottom right, above tab bar
- Size: 56px diameter
- Color: Primary blue (#208AEF)
- Icon: Plus sign (+)
- Shadow: Level 3

### Empty State (when no experiences)
- Illustration or icon
- "No hay vivencias aún" title
- "¡Comparte tu primera experiencia!" subtitle
- "Crear" button in primary blue

### Loading State
- Skeleton cards with shimmer effect
- 3 placeholder cards while loading
