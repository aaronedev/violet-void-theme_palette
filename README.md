# @aaronedev/violet-void-palette

Shared color palette for the Violet Void theme ecosystem.

## Install

```bash
npm install @aaronedev/violet-void-palette
```

## Usage

### JavaScript/TypeScript

```ts
import { colors } from '@aaronedev/violet-void-palette';

console.log(colors.bg);    // #050505
console.log(colors.fg);    // #f0f0f5
console.log(colors.purple); // #7c60d1
```

### CSS

```css
@import '@aaronedev/violet-void-palette/css';

body {
  background: var(--vv-bg);
  color: var(--vv-fg);
}

a {
  color: var(--vv-blue);
}
```

### SCSS

```scss
@import '@aaronedev/violet-void-palette/scss';

body {
  background: $vv-bg;
  color: $vv-fg;
}
```

### JSON

```js
import palette from '@aaronedev/violet-void-palette/json';
```

## Colors

| Name | Hex | Usage |
|------|-----|-------|
| `bg` | `#050505` | Main background |
| `fg` | `#f0f0f5` | Main foreground |
| `red` | `#ff1a67` | Errors, deletions |
| `green` | `#42ff97` | Success, additions |
| `blue` | `#29adff` | Links, info |
| `purple` | `#7c60d1` | Keywords (violet) |
| `cyan` | `#00a8a4` | Strings |
| `magenta` | `#fd007f` | Special |

## Related

Part of the [Violet Void ecosystem](https://github.com/aaronedev/violet-void-theme).

## License

MIT
