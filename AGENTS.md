<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- The look comes from `src/agrixpert.css`, the stylesheet ported from the imported AGRIXPERT site; pages use its class names (`.panel`, `.tool-card`, `.card-grid`, `.data-table`) rather than Tailwind utilities. Why: keeps the imported design identical.
- All copy, tool lists and translations live in `src/lib/agrixpert-data.ts`. Why: one place to edit content in three languages.
- Each screen is its own route under `src/routes`; the shared sidebar/top bar is `src/components/agrixpert/app-shell.tsx`, mounted in `__root.tsx`. Why: replaces the original single-page switcher.
- AI calls go through `src/lib/ai.server.ts` (Lovable AI Gateway, streamed and read to the end on the server), exposed by `src/lib/ai.functions.ts`. Why: replaces the original Python backend; keys never reach the browser.
- Reports and assistant questions are read and written with the browser Cloud client under per-user row rules (tables `reports`, `questions`); signed-out visitors keep reports in `localStorage` (key `agrixpertReports`), which move into the account at sign-in. Sign-in state is tracked once, in `AppProvider`. Why: the app stays usable without an account, and data follows the farmer when they have one.
- Weather comes from `getWeather` in `src/lib/weather.functions.ts` (a keyless public forecast service), shared through `src/lib/weather-query.ts`; on any failure it returns sample mode and pages label the numbers as samples. Why: the user chose live weather without an account, and the page must never break when the service is down.
- Visual refinements go in the "Refined look" block at the end of `src/agrixpert.css`, which overrides the ported rules above it; mobile overrides must be restated after it. Why: the ported rules are minified and later rules win.
- Interface icons are lucide line icons; tool icons come from `FeatureIcon` in `src/components/agrixpert/icons.tsx` (by tool key, then tag), not the glyphs in the data file. Why: one consistent, professional icon style.
