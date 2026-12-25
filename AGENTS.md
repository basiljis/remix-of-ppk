- New public guides: add an entry to src/data/extraGuides.ts (rendered by /guides/:slug) and to scripts/generate-sitemap.ts — keeps guides data-driven and listed in the blog.
- Keep contact submissions behind the validated submit_contact_request RPC; only administrators read contact_requests, so public visitors cannot read other messages.
- Manual signup organizations are created unpublished through create_registration_organization and always use pending access requests; typing a name must not grant organization access.
- Auth entry selection uses /register?tab=login and preserves tab/mode in URL parameters; selecting a cabinet never assigns a permission or role.
- Docker production builds prerender the shared public React pages without a browser; fail incomplete releases and cap pages so public content and metadata stay consistent.
- Self-hosted production uses the environment-configured API proxy; preserve the single client and preview session broker.
- Build-time prerender and sitemap reads use SUPABASE_BUILD_URL, never the browser API proxy; prerender emits the production sitemap only after every page succeeds.
- Docker prerender builds use Node.js 22 or newer because the installed Supabase Realtime client requires native WebSocket during module initialization.

- Prerender public catalogs and profiles using anonymous publication-filtered data at each deployment; serve missing profiles as HTTP 404 so private records never become searchable.
