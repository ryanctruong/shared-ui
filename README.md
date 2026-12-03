# @ryanctruong/ui

Shared React components and styles. Ships ES modules, TypeScript declarations,
and CSS. Consuming apps must support React 19.

## Development

```sh
npm install
npm run typecheck
npm run build
```

Add components under `src/` and export them from `src/index.ts`:

```ts
export { Button } from "./components/Button.js";
export type { ButtonProps } from "./components/Button.js";
```

Use `.js` extensions for relative TypeScript imports and exports. TypeScript
resolves these to source files and preserves working paths in the compiled output.

Add shared styles to `src/theme.css`. It can import other CSS files under `src/`
using relative paths. The build clears `dist/`, compiles TS/TSX with declarations,
and copies all CSS while preserving paths. Reference your styles through component
class names and import the theme once in the consuming app.

CSS is copied as written; this build does not run Tailwind or Sass. If components
use Tailwind utilities, configure the consuming app to scan this package or add a
CSS compilation step here. Images, fonts, and other non-CSS assets are not copied.

## Install locally

```sh
# In this repo; packing automatically checks types and builds:
npm pack

# In your app, using your checkout's absolute path:
npm install /absolute/path/to/shared-ui/ryanctruong-ui-0.1.0.tgz
```

After adding and exporting your Button component:

```tsx
import { Button } from "@ryanctruong/ui";
import "@ryanctruong/ui/theme.css";
```

Import CSS from the global entry or root layout required by your framework.
Rebuild, pack, and reinstall after changes to test an updated tarball.

## Publish

```sh
npm login
npm publish
```

Public access is configured for the `@ryanctruong` scope. Publishing automatically
checks types and builds. Once published, apps can run `npm install @ryanctruong/ui`.
For later releases, use `npm version patch` (or `minor` / `major`) before publishing;
each published version must be unique.
