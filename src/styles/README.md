# Styles Documentation

This directory contains the theme configuration and styling utilities for the Challenge Maker frontend application.

## Files

### `theme.ts`
Main MUI theme configuration with:
- Color palette (primary, secondary, success, error, warning, info)
- Typography settings
- Spacing configuration (8px grid system)
- Shape configuration (8px border radius)
- Component style overrides

**Requirements**: 20.1, 20.2, 20.3, 20.4, 20.5

### `global.css`
Global CSS styles including:
- CSS reset
- Scrollbar styling
- Focus indicators
- Smooth transitions
- Consistent border radius

**Requirements**: 20.3, 20.4, 20.5

### `visual-consistency-audit.md`
Comprehensive audit document covering:
- Theme configuration verification
- Status badge implementation
- Border radius consistency
- Hover transition implementation
- Spacing grid system
- Component-by-component audit

**Requirements**: 20.1, 20.2, 20.3, 20.4, 20.5

## Usage

### Importing the Theme

```typescript
import { theme } from '@/styles/theme';
import { ThemeProvider } from '@mui/material/styles';

function App() {
  return (
    <ThemeProvider theme={theme}>
      {/* Your app */}
    </ThemeProvider>
  );
}
```

### Using Theme Values

```typescript
import { useTheme } from '@mui/material/styles';

function MyComponent() {
  const theme = useTheme();
  
  return (
    <Box sx={{
      color: theme.palette.primary.main,
      padding: theme.spacing(2),
      borderRadius: theme.shape.borderRadius,
    }}>
      Content
    </Box>
  );
}
```

### Using the sx Prop

```typescript
<Box sx={{
  p: 2,              // padding: 16px (2 * 8px)
  m: 3,              // margin: 24px (3 * 8px)
  borderRadius: 1,   // borderRadius: 8px
  bgcolor: 'primary.main',
  color: 'text.primary',
}}>
  Content
</Box>
```

## Color Palette

### Primary Colors
- **Primary**: `#1976d2` (Blue) - Main brand color
- **Secondary**: `#9c27b0` (Purple) - Accent color

### Status Colors (Requirement 20.2)
- **Success**: `#4caf50` (Green) - Completed, successful states
- **Error**: `#f44336` (Red) - Failed, cancelled states
- **Warning**: `#ff9800` (Yellow/Orange) - Pending, in-progress states
- **Info**: `#2196f3` (Blue) - Information, open states

### Background Colors
- **Default**: `#f5f5f5` (Light gray)
- **Paper**: `#ffffff` (White)

### Text Colors
- **Primary**: `rgba(0, 0, 0, 0.87)` (Dark gray)
- **Secondary**: `rgba(0, 0, 0, 0.6)` (Medium gray)
- **Disabled**: `rgba(0, 0, 0, 0.38)` (Light gray)

## Typography

### Font Family
System font stack with fallbacks:
```
-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif
```

### Heading Sizes
- **h1**: 2.5rem (40px)
- **h2**: 2rem (32px)
- **h3**: 1.75rem (28px)
- **h4**: 1.5rem (24px)
- **h5**: 1.25rem (20px)
- **h6**: 1rem (16px)

### Body Text
- **body1**: 1rem (16px)
- **body2**: 0.875rem (14px)

## Spacing (Requirement 20.5)

### 8px Grid System
All spacing values are multiples of 8px:

```typescript
theme.spacing(1) = 8px
theme.spacing(2) = 16px
theme.spacing(3) = 24px
theme.spacing(4) = 32px
```

### Common Spacing Values
- **0.5**: 4px - Minimal spacing
- **1**: 8px - Small spacing
- **2**: 16px - Standard spacing
- **3**: 24px - Medium spacing
- **4**: 32px - Large spacing
- **6**: 48px - Page-level spacing

See `../utils/spacing-guide.md` for detailed usage examples.

## Border Radius (Requirement 20.3)

### Default Radius
All components use **8px** border radius for consistency:
- Cards
- Buttons
- Chips/Badges
- Text fields
- Dialogs
- Papers

## Transitions (Requirement 20.4)

### Standard Transition
All interactive elements use **200ms ease-in-out** transitions:
- Buttons
- Cards
- Icon buttons
- Links
- List items

### Hover Effects
- **Lift**: Moves element up slightly
- **Scale**: Enlarges element
- **Shadow**: Increases shadow depth
- **Fade**: Reduces opacity

See `../utils/animation-utils.ts` for hover effect utilities.

## Component Overrides

The theme includes style overrides for common MUI components:

### MuiButton
- 8px border radius
- 8px/16px padding
- 200ms transition
- Lift effect on hover

### MuiCard
- 8px border radius
- 200ms transition
- Shadow increase on hover

### MuiChip
- 8px border radius
- 500 font weight

### MuiTextField
- 8px border radius on input

### MuiPaper
- 8px border radius

### MuiDialog
- 8px border radius

### MuiIconButton
- 200ms transition
- Scale effect on hover

### MuiListItemButton
- 200ms transition
- 8px border radius

## Utilities

### Theme Utilities (`../utils/theme-utils.ts`)
- Border radius constant
- Spacing helper function
- Elevation levels
- Shadow definitions
- Common style objects

### Animation Utilities (`../utils/animation-utils.ts`)
- Transition constants
- Hover effect objects
- Focus effect objects
- Loading animations
- Fade/slide animations

## Best Practices

1. **Always use theme values** instead of hardcoded values
2. **Use the sx prop** for component-specific styles
3. **Follow the 8px grid** for all spacing
4. **Use status colors consistently** (green=success, red=error, etc.)
5. **Apply 8px border radius** to all containers
6. **Use 200ms transitions** for all interactive elements
7. **Test responsive behavior** at all breakpoints

## Responsive Design

### Breakpoints
- **xs**: 0px (mobile)
- **sm**: 600px (tablet)
- **md**: 900px (small desktop)
- **lg**: 1200px (desktop)
- **xl**: 1536px (large desktop)

### Responsive Spacing Example
```typescript
<Box sx={{
  p: { xs: 2, sm: 3, md: 4 }  // 16px mobile, 24px tablet, 32px desktop
}}>
```

## Accessibility

### Color Contrast
All text colors meet WCAG 2.1 AA standards (4.5:1 contrast ratio).

### Focus Indicators
All interactive elements have visible focus outlines:
- Color: Primary blue
- Width: 2px
- Offset: 2px

### Touch Targets
All interactive elements meet minimum touch target size (44x44px).

## Testing

Run tests for theme-related components:
```bash
npm test src/components/common/status-badge.test.tsx
```

## Related Documentation

- [Spacing Guide](../utils/spacing-guide.md)
- [Visual Consistency Audit](./visual-consistency-audit.md)
- [Theme Utilities](../utils/theme-utils.ts)
- [Animation Utilities](../utils/animation-utils.ts)
