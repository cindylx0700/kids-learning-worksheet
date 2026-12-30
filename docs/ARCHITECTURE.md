# Architecture
React + Vite + TypeScript strict + SCSS, HTML/SVG, useState/useReducer for local state, LocalStorage for presets and static JSON for bundled data. User-led manual functional and browser print testing initially; Vitest and Playwright can be introduced later. Static deployment GitHub Pages or Cloudflare Pages; no backend. Pin compatible versions after environment check.
## Modules
core/generation (seeded PRNG, validation, registry); generators/<id> (schema, defaults, pure generate, answer); presentation (write, match, cut-paste, choice, color); handwriting (glyph metrics, stroke paths); assets (SVG, vocabulary, licenses); layout (physical page dimensions, measure, paginate); export (print CSS, answer pages); storage (versioned presets); features (catalog, editor, pack, builder).
## Contract sketch
```ts
interface Generator<C, Q> {
  id: string;
  defaults: C;
  validate(config: C): ValidationResult;
  generate(config: C, seed: string): GenerationResult<Q>;
}
```
GenerationResult contains stable item IDs, content, answers, seed, warnings and requested/actual counts. Keep DOM out of generation. Layout receives measured blocks and page settings; no random generation during render. Replacing one question uses derived seed and excludes existing questions when required. Persist config/schema version and optional seed; localStorage initially, IndexedDB only if needed. Import/export presets JSON optional. No child personal data sent to services.
## Printing
Use CSS @page and mm dimensions, SVG vectors, wait for fonts/assets before print. Browser Save as PDF initially; dedicated PDF library only if browser output fails requirements. Paginate at block boundaries; avoid clipping; separate answer pages. Preview must use same renderer as print. Test Chrome desktop and Safari where feasible.
## Resources
Investigate Hanzi Writer / Make Me a Hanzi for stroke data, pinyin-pro for pinyin, OpenMoji or original SVG for themes. Verify exact license of each code/data/font asset, attribution and redistribution. SA handwriting font and stroke dataset are separate requirements; do not fake with dotted outlines. Use locally bundled licensed assets where possible. Maintain asset manifest with source, version, license, attribution, script/region, supported glyphs. No unverified font redistribution.
