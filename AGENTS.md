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
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

- Site chrome (Navbar, Footer) lives in src/components/site and renders in __root.tsx; nav uses <Link hash> to / anchors (top, gallery, contact) so it works from any page.
- Brand colors are tokens in src/styles.css (olive, chartreuse, blush, cream, pale...); never hard-code hex in components.
- Shared motion uses the motion utility, MaskedHeading, Reveal and CurtainImage under root MotionConfig; consistent timing and reduced-motion support apply across both pages.
- SmoothScrolling owns one effect-created Lenis instance at the root, synchronizes route anchors, and pauses for body-locked dialogs; this avoids duplicate animation loops and scroll leaks.
- Site images, logo and Migra font live under public/images and public/fonts; components resolve them through publicAsset so root previews and subfolder deployments share the same files.
- GitHub Pages builds set GITHUB_PAGES=true for the /arsific-designs/ Vite base and prerender Home and Services into dist/client; Lovable builds retain the root base.
- Home's ScrollStory owns one sticky image and wrapper-scoped scroll transforms; its trailing space is covered by the following About band so the canvas stays pinned during the paper reveal, without affecting Services.
- The contact section is the shared Contact component in src/components/site, rendered at the end of both Home and Services, so the mailto/Gmail inquiry flow stays identical on both pages.
