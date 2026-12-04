# Button

A styled HTML button with two variants, three sizes, and support for standard
button props.

## Usage

```tsx
import { Button } from "@ryanctruong/ui";

export function SaveButton() {
  return (
    <Button onClick={() => alert("Saved!")}>
      Save
    </Button>
  );
}
```

## Props

| Prop | Accepted values | Default |
| --- | --- | --- |
| `variant` | `"primary"`, `"secondary"` | `"primary"` |
| `size` | `"small"`, `"medium"`, `"large"` | `"medium"` |
| `type` | `"button"`, `"submit"`, `"reset"` | `"button"` |
| `className` | CSS class string | — |
| `children` | React content | — |

All other standard React HTML button props are forwarded to the underlying
`<button>`, including `onClick`, `disabled`, `name`, `value`, and `aria-*` attributes.

## Variants

`primary` uses foam green with a forest green hover state. `secondary` uses red
with a dark red hover state. Both use white text.

```tsx
<Button variant="primary">Save</Button>
<Button variant="secondary">Cancel</Button>
```

## Sizes

Sizes adjust text size and padding. Small and medium buttons retain a minimum
height of 2.75rem; large buttons have a minimum height of 3rem.

```tsx
<Button size="small">Small</Button>
<Button size="medium">Medium</Button>
<Button size="large">Large</Button>
```

## Forms and disabled buttons

The default `type="button"` prevents accidental form submission. Set
`type="submit"` when the button should submit its form.

```tsx
<Button type="submit">Submit</Button>
<Button disabled>Saving…</Button>
```

Disabled buttons use reduced opacity and a wait cursor. The component does not
manage loading state; the consuming app supplies the label and `disabled` value.

## Customization

`className` is merged after the default styles using `tailwind-merge`. Additional
utilities extend the design, and conflicting supported Tailwind utilities
override the defaults.

```tsx
<Button className="w-full font-work-sans">Continue</Button>
<Button className="px-8">Extra horizontal padding</Button>
```