# astro-effect-ui

[Effect UI](https://github.com/Effect-TS/ui) components as Astro islands. Each
island is rendered on the server with `HtmlServer.renderToHtml`, then hydrated
in the browser from the state the server wrote, so it starts exactly where the
server left off.

## Install

Effect UI isn't on npm yet. Install a snapshot from
[pkg.pr.new](https://pkg.pr.new) (see Effect UI's README), then this package:

```sh
pnpm add astro-effect-ui effect https://pkg.pr.new/Effect-TS/ui/@effect/ui@<commit>
```

Effect UI needs `strict` and `exactOptionalPropertyTypes` in `tsconfig.json`.

## Use

Add the integration:

```ts
// astro.config.ts
import { defineConfig } from 'astro/config'
import effectUi from 'astro-effect-ui'

export default defineConfig({
  integrations: [effectUi()],
})
```

Write a component with `Html.component`:

```ts
// src/components/Counter.ts
import { Html } from '@effect/ui/html'
import { Schema } from 'effect'

export const Counter = Html.component({
  name: 'Counter',
  props: Schema.Struct({ start: Schema.Number }),
  model: Schema.Number,
  message: Schema.Literal('ClickedIncrement'),
}).make({
  init: ($) => $.props.start,
  update: ($) => $.model + 1,
  view: (h, count) => h.button.on('click', () => 'ClickedIncrement').children(`Clicked ${count} times`),
})
```

Use it in a page like any other framework's component, with a `client:*`
directive:

```astro
---
import { Counter } from '../components/Counter'
---
<Counter client:load start={3} />
```

`client:only="effect-ui"` skips the server render and mounts fresh in the
browser. The island stops when Astro unmounts it, such as on a view transition.

## Limits

- An island takes no children or named slots. Passing them is an error.
- Anything a component adds to the document head is left out, with a warning.
- An island has to need nothing but the page it renders into. A component that
  still needs services should provide its own Layers with `Component.provide`.

## License

MIT
