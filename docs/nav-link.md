# NavLink

A styled navigation link with a Lucide icon, text label, and optional animated
active-state indicator.

## Usage

```tsx
import { Home } from "lucide-react";
import { NavLink } from "@ryanctruong/ui";

export function MainNavigation() {
  return (
    <nav aria-label="Main navigation">
      <NavLink href="/" lucideIcon={Home} label="Home" active />
    </nav>
  );
}
```

## Props

| Prop | Accepted values | Default |
| --- | --- | --- |
| `lucideIcon` | Lucide icon component | Required |
| `label` | Text label | Required |
| `active` | `true`, `false` | `false` |
| `variant` | `"primary"`, `"secondary"` | `"primary"` |
| `iconColor` | `"primary"`, `"secondary"` | — |
| `className` | CSS class string, merged with the component styles | — |

`iconColor` is accepted by the props type but currently does not affect the
icon's color. Other Motion anchor props are forwarded to the underlying
`<motion.a>`, including `href`, `onClick`, and `aria-*` attributes. The active
link sets `aria-current="page"` and renders a shared-layout indicator. The
indicator uses the `foam-green` background for the primary variant and the
`red` background for the secondary variant. Shared-layout movement is disabled
when the user prefers reduced motion.
