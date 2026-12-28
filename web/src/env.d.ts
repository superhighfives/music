/// <reference types="@clerk/astro/env" />

// Astro components, imported from TypeScript (production/mdx/index.ts). `astro check` types them in full.
declare module '*.astro' {
  // Astro's component factory type, so a component can be handed to the container API (production/email/render.ts).
  const Component: Parameters<import('astro/container').experimental_AstroContainer['renderToString']>[0]
  export default Component
}
