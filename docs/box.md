# Box

A styled container with a Lucide icon, text label, and support for standard
div props.

## Usage

```tsx
import { Home } from "lucide-react";
import { Box } from "@ryanctruong/ui";

export function WorkspaceBox() {
  return (
    <Box lucideIcon={Home} label="Workspace">
      <p>View your projects and updates.</p>
    </Box>
  );
}
```

## Props

| Prop | Accepted values | Default |
| --- | --- | --- |
| `lucideIcon` | Lucide icon component | Required |
| `label` | Text label | Required |
| `iconColor` | CSS color string | `"black"` |
| `iconSize` | `"small"`, `"medium"`, `"large"` | `"small"` |
| `iconClassName` | CSS class string, merged with the icon styles | — |
| `className` | CSS class string, merged with the container styles | — |
| `children` | React content | — |

Other standard React HTML div props are forwarded to the underlying `<div>`,
including `id`, `style`, and `aria-*` attributes. The icon is decorative and
hidden from assistive technology; the label is rendered as text, not a heading.

## Icon sizes and colors

With Tailwind's default spacing scale, icon sizes are 1rem for small, 1.5rem for
medium, and 2rem for large. Set `iconColor` to a CSS color value, including a
theme variable.

```tsx
<Box
  lucideIcon={Home}
  label="Workspace"
  iconSize="medium"
  iconColor="var(--color-forest-green)"
>
  <p>View your projects and updates.</p>
</Box>
```

## Customization

`className` and `iconClassName` are merged after their respective default styles
using `tailwind-merge`. Additional utilities extend the design, and conflicting
supported Tailwind utilities override the defaults.

```tsx
<Box
  lucideIcon={Home}
  label="Workspace"
  className="w-full max-w-md bg-pale-sage"
  iconClassName="w-5 h-5"
>
  <p>View your projects and updates.</p>
</Box>
```
