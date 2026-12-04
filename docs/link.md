# Link

A styled link with two underline variants, an arrow icon, and support for Motion
anchor props. Links open in a new tab by default.

## Usage

```tsx
import { Link } from "@ryanctruong/ui";

export function ProjectLink() {
  return (
    <Link href="https://example.com">
      View project
    </Link>
  );
}
```

## Props

| Prop | Accepted values | Default |
| --- | --- | --- |
| `variant` | `"primary"`, `"secondary"` | `"primary"` |
| `iconColor` | `"primary"`, `"secondary"` | `"primary"` |
| `target` | HTML link target | `"_blank"` |
| `rel` | HTML link relationship | `"noopener noreferrer"` |
| `className` | CSS class string | — |
| `children` | React content | — |

Other Motion anchor props are forwarded to the underlying `<motion.a>`, including
`href`, `onClick`, and `aria-*` attributes.

## Variants and icon colors

`primary` uses a foam green underline that turns red on hover. `secondary` uses
a red underline that turns foam green on hover. Both use dark text.

The arrow color is independent: `iconColor="primary"` uses red, and
`iconColor="secondary"` uses foam green.

```tsx
<Link href="https://example.com" variant="primary">View project</Link>
<Link href="https://example.com" variant="secondary" iconColor="secondary">
  Read more
</Link>
```

## Link behavior

Set `target="_self"` to open a link in the current tab.

```tsx
<Link href="/about" target="_self">About us</Link>
```

The arrow moves up and right on hover or focus. This movement is disabled when
the user prefers reduced motion.

## Customization

`className` is merged after the default styles using `tailwind-merge`. Additional
utilities extend the design, and conflicting supported Tailwind utilities
override the defaults.

```tsx
<Link href="/contact" target="_self" className="mt-0 text-base">
  Contact us
</Link>
```
