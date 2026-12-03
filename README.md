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

Import components exported by the package. For example, once a `Button`
component is available:

```tsx
import { Button } from "@ryanctruong/ui";
```