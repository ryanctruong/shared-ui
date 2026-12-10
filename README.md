# @ryanctruong/ui

Shared React components and Tailwind theme. Requires React and React DOM 19,
with Tailwind CSS v4 already configured in your project.

## Install

```sh
npm install @ryanctruong/ui
```

## Set up styles

Add these imports and the package source path to your global CSS:

```css
@import "tailwindcss";
@import "@ryanctruong/ui/theme.css";

@source "../node_modules/@ryanctruong/ui/dist";
```

## Use

Import components exported by the package:

```tsx
import { Button } from "@ryanctruong/ui";
```

## Documentation

- [Theme](https://github.com/ryanctruong/shared-ui/blob/main/docs/theme.md) — setup, colors, Work Sans, and theme overrides.
- [Button](https://github.com/ryanctruong/shared-ui/blob/main/docs/button.md) — variants, sizes, props, and customization.
- [Link](https://github.com/ryanctruong/shared-ui/blob/main/docs/link.md) — variants, icon colors, props, and customization.
- [NavLink](https://github.com/ryanctruong/shared-ui/blob/main/docs/nav-link.md) — navigation links, active-state indicator, variants, and props.
- [Box](https://github.com/ryanctruong/shared-ui/blob/main/docs/box.md) — labeled containers, icon sizes and colors, props, and customization.
