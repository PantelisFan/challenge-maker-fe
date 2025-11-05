# Spacing Guide - 8px Grid System

**Requirement: 20.5**

This application uses an 8-pixel grid system for consistent spacing throughout the UI.

## Base Unit

- **Base spacing unit**: 8px
- All spacing values should be multiples of 8px

## Usage with MUI Theme

The MUI theme is configured with `spacing: 8`, which means:

```typescript
theme.spacing(1) = 8px
theme.spacing(2) = 16px
theme.spacing(3) = 24px
theme.spacing(4) = 32px
// etc.
```

## Common Spacing Values

| Multiplier | Pixels | Use Case |
|------------|--------|----------|
| 0.5 | 4px | Minimal spacing, tight layouts |
| 1 | 8px | Small gaps, compact spacing |
| 2 | 16px | Standard spacing between elements |
| 3 | 24px | Medium spacing, section padding |
| 4 | 32px | Large spacing, major sections |
| 5 | 40px | Extra large spacing |
| 6 | 48px | Page-level spacing |
| 8 | 64px | Maximum spacing |

## Examples

### Using sx prop with MUI components

```typescript
// Padding
<Box sx={{ p: 2 }}>  // 16px padding on all sides
<Box sx={{ px: 3 }}>  // 24px horizontal padding
<Box sx={{ py: 2 }}>  // 16px vertical padding
<Box sx={{ pt: 1, pb: 2 }}>  // 8px top, 16px bottom

// Margin
<Box sx={{ m: 2 }}>  // 16px margin on all sides
<Box sx={{ mx: 'auto' }}>  // Centered horizontally
<Box sx={{ my: 3 }}>  // 24px vertical margin
<Box sx={{ mt: 2, mb: 4 }}>  // 16px top, 32px bottom

// Gap (for flexbox/grid)
<Stack spacing={2}>  // 16px gap between children
<Box sx={{ gap: 3 }}>  // 24px gap
```

### Using the spacing utility function

```typescript
import { spacing } from '@/utils/theme-utils';

const styles = {
  padding: spacing(2), // 16px
  marginBottom: spacing(3), // 24px
};
```

### Common Patterns

#### Card Padding
```typescript
<Card sx={{ p: 3 }}>  // 24px padding
```

#### Section Spacing
```typescript
<Box sx={{ mb: 4 }}>  // 32px bottom margin between sections
```

#### Form Field Spacing
```typescript
<Stack spacing={2}>  // 16px between form fields
```

#### Button Spacing
```typescript
<Stack direction="row" spacing={1}>  // 8px between buttons
```

#### Page Container
```typescript
<Container sx={{ py: 4, px: 3 }}>  // 32px vertical, 24px horizontal
```

## Responsive Spacing

You can use different spacing values for different breakpoints:

```typescript
<Box sx={{
  p: { xs: 2, sm: 3, md: 4 }  // 16px mobile, 24px tablet, 32px desktop
}}>
```

## Best Practices

1. **Always use multiples of 8px** for spacing
2. **Use theme.spacing()** or the `sx` prop with numeric values
3. **Avoid arbitrary pixel values** like `padding: '13px'`
4. **Be consistent** - use the same spacing values for similar elements
5. **Use responsive spacing** when needed for different screen sizes

## Common Spacing Mistakes to Avoid

❌ Don't use arbitrary values:
```typescript
<Box sx={{ padding: '13px' }}>  // Bad
```

✅ Use grid-based values:
```typescript
<Box sx={{ p: 2 }}>  // Good (16px)
```

❌ Don't mix spacing systems:
```typescript
<Box sx={{ padding: '10px', margin: theme.spacing(2) }}>  // Inconsistent
```

✅ Be consistent:
```typescript
<Box sx={{ p: 1, m: 2 }}>  // Good
```

## Spacing Reference

For quick reference, here are the most commonly used spacing values:

- **xs (0.5)**: 4px - Minimal spacing
- **sm (1)**: 8px - Small spacing
- **md (2)**: 16px - Standard spacing
- **lg (3)**: 24px - Large spacing
- **xl (4)**: 32px - Extra large spacing
- **2xl (6)**: 48px - Page-level spacing
