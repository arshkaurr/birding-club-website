# Contributing

## Workflow

1. Pull the latest `main`, then branch per page: `page/home`, `page/events`, `page/highlights`,
   `page/team`, `page/join`, `page/contact`. Shared-component or data-layer changes go on their own
   branch (`shared/<what>`, e.g. `shared/highlight-card`).
2. Open a PR into `main`. **At least one review is required** before merging.
3. Vercel posts a **preview link** on every PR. Reviewers check the preview, including on a phone
   (or the browser's mobile view).
4. Before pushing, make sure these pass:

   ```bash
   npm run lint && npm run test && npm run build
   ```

Keep PRs small. A section per PR is fine.

## Building your page

- Your page lives in `src/pages/<page>/`. The file starts with an `// OWNER:` comment and a TODO
  list. Check items off as you go, and delete each `<PlaceholderBlock>` as you replace it.
- Put page-only components in your page folder. If a second page needs it, move it to
  `src/components/` in a separate PR.
- Use the data hooks from `src/data/hooks.ts`. The Home stats section (`StatsSection` in
  `src/pages/home/HomePage.tsx`) is the reference example: **loading → `LoadingState`, error or
  empty → `EmptyState`, otherwise render.**
- Don't render `CtaBand`, `Header` or `Footer`. `Layout` already does.
- Each page has exactly one `<h1>` (usually in `PageHero`). Sections use `SectionHeader` (`h2`).
- Images need `alt` text (use `alt=""` for decorative photos).

## Shared components and tokens

**Use the shared components and design tokens; don't restyle them locally. Propose changes in a PR.**

- Colours, fonts, spacing and radius are named tokens in `tailwind.config.ts`
  (`bg-brand`, `text-ink-muted`, `bg-mist`, `font-display`, `rounded-card`, `py-section`…).
  Don't write hex values or arbitrary colours (`text-[#b31b1b]`) in components.
- Don't override a shared component's look with extra classes on one page (for example,
  `className` that changes a `Button`'s colour). If the design needs a new variant, add it to the
  component in a `shared/` PR so every page gets it.
- `className` on shared components is for **layout** only (margins, grid placement, width).

| Component                                | Use for                                                                                                                                 |
| ---------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| `Button`                                 | `primary` / `secondary` / `link`, plus `inverse` and `ghost` for dark or red backgrounds. `to` = internal route, `href` = external link |
| `Section`, `SectionHeader`, `Container`  | Page sections with standard spacing; `tone="mist"` for the pale blue band                                                               |
| `PageHero`                               | Dark hero with the page `h1`, optional photo and buttons                                                                                |
| `Card`, `Label`                          | Bordered card; small uppercase label with the red square                                                                                |
| `EventCard`, `HighlightCard`, `StatTile` | Data from the sheet                                                                                                                     |
| `EmptyState`, `LoadingState`             | No data / sheet error; loading skeleton                                                                                                 |

## Content

- Sheet-driven content (events, highlights, stats, sightings): officers edit the sheet; don't
  hardcode it.
- Rarely-changing content (team, FAQ, contact info, links): edit `src/content/*.ts` in a PR.
- New dependencies: ask in the PR description first and explain why.
