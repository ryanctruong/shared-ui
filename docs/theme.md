# Theme

The shared theme provides Tailwind CSS v4 color tokens and the Work Sans Variable
font. Your app must have Tailwind v4 configured to generate utility styles.

## Colors

| Token | Value | Example utility |
| --- | --- | --- |
| `--color-foam-green` | `#9DBEB7` | `bg-foam-green` |
| `--color-forest-green` | `#36796F` | `text-forest-green` |
| `--color-red` | `#E8412C` | `bg-red` |
| `--color-dark-red` | `#A92E20` | `hover:bg-dark-red` |
| `--color-pale-cream` | `#F7F5EF` | `bg-pale-cream` |
| `--color-pale-sage` | `#EEF0E9` | `border-pale-sage` |

Each color is available to Tailwind color utilities such as `bg-*`, `text-*`, and
`border-*`, including variants such as `hover:`. These tokens extend Tailwind's
palette; they do not remove the built-in colors.

```tsx
<section className="bg-pale-cream text-forest-green">
  Welcome
</section>
```

In custom CSS, reference a token with `var(--color-forest-green)`.

## Font

The theme imports `@fontsource-variable/work-sans`, which is installed
automatically as a package dependency.

The `--font-work-sans` token creates the `font-work-sans` utility:

```tsx
<p className="font-work-sans font-medium">Work Sans Variable</p>
```

## Overrides

After the imports in your app's global CSS, add an `@theme` block to override a
token or add your own. Keep all CSS imports above other rules.

```css
@import "tailwindcss";
@import "@ryanctruong/ui/theme.css";

@source "../node_modules/@ryanctruong/ui/dist";

@theme {
  --color-foam-green: #80B5A8;
  --color-brand: #245C52;
}
```

