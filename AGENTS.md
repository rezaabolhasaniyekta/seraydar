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

- Shared header and footer live in `src/routes/__root.tsx`; site-wide pieces go in `src/components/site/`. Why: every page keeps one consistent frame.
- Business details (name, phone, WhatsApp, address, districts) are read from `src/lib/site.ts` only. Why: one place to change them.
- Packages and prices are read from the `packages` table through `src/lib/packages.functions.ts`, never hard-coded. Why: the owner edits them without a code change.
- Form submissions are validated with the schemas in `src/lib/forms.schema.ts` on both client and server, and stored via server functions with insert-only access for visitors. Why: leads must be stored and never publicly readable.
- Blog articles are plain data in `src/lib/articles.ts` until an admin panel exists. Why: keeps the shape ready to move to the database.
