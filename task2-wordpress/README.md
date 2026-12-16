# Task 2A – Greenline Projects (WordPress plugin)

A small, dependency-free plugin that lets Greenline Homes manage residential projects in wp-admin and show them anywhere with a shortcode.

```
task2-wordpress/
├── greenline-projects/            ← the plugin (copy into wp-content/plugins/)
│   ├── greenline-projects.php     bootstrap, activation/deactivation hooks
│   ├── uninstall.php              cleans up the plugin's option (keeps content)
│   ├── includes/
│   │   ├── class-glp-fields.php       field keys, allow-lists, sanitisers, ₹ Lakh/Cr formatter
│   │   ├── class-glp-post-type.php    CPT "Projects" + register_post_meta + admin columns
│   │   ├── class-glp-meta-box.php     "Project details" meta box, nonce-protected save
│   │   ├── class-glp-shortcode.php    [greenline_projects] card grid
│   │   ├── class-glp-schema.php       JSON-LD on single project pages
│   │   ├── class-glp-single.php       details box above content on single pages
│   │   └── class-glp-sample-data.php  4 sample projects (with images) on activation
│   ├── templates/project-card.php     card markup (theme-overridable)
│   └── assets/                        CSS + bundled sample images
├── greenline-child/               ← child theme of Twenty Twenty-Five
└── screenshots/                   ← proof it works
```

## Setup (LocalWP, ~5 minutes)

1. Create a site in [LocalWP](https://localwp.com/) (or XAMPP/Docker). Twenty Twenty-Five ships with WordPress.
2. Copy `greenline-child/` to `wp-content/themes/` and `greenline-projects/` to `wp-content/plugins/`.
3. **Appearance → Themes:** activate **Greenline Child**.
4. **Plugins:** activate **Greenline Projects**. Four sample projects with images are created automatically (only once).
5. **Settings → Permalinks → Save** (not strictly needed, the activation hook already flushes rewrite rules), so projects live at `/projects/greenline-aranya/`.
6. Create a page and add a Shortcode block:

```
[greenline_projects status="ongoing"]
[greenline_projects status="completed" limit="3"]
[greenline_projects]                      ← all projects
```

| Attribute | Values | Default |
|---|---|---|
| `status` | `ongoing`, `completed`; anything else shows all | all |
| `limit` | 1–50 | 12 |

## How the requirements are met

| Requirement | Where |
|---|---|
| Custom post type **Projects** | `GLP_Post_Type::register()` (`glp_project`, slug `/projects/`, block editor + REST enabled) |
| Fields: location, configuration, status, starting price | Own meta box (`GLP_Meta_Box`), no ACF dependency. Also registered with `register_post_meta()` so the REST API sanitises them too |
| Shortcode grid filtered by status | `GLP_Shortcode::render()`: `WP_Query` with a `meta_query` on status; responsive CSS grid (1 → 2 → 3 columns) |
| JSON-LD on single project pages | `GLP_Schema`: `RealEstateListing` → `about: ApartmentComplex` + `offers: Offer` in INR (see `screenshots/06-single-project-jsonld.json`) |
| Sanitise input | `sanitize_text_field`, status allow-list (`sanitize_status`), `absint` price, shortcode `limit` clamped 1–50 |
| Escape output | `esc_html`, `esc_attr`, `esc_url` at every echo; JSON-LD with `JSON_HEX_TAG` so `</script>` can't break out |
| Nonces when saving | `wp_nonce_field` / `wp_verify_nonce`, plus autosave/revision skip and `current_user_can( 'edit_post' )` |
| At least 4 sample projects | `GLP_Sample_Data` (Aranya, Riverstone, Meadows, Heritage Court) |
| Child theme | `greenline-child/` (style.css with `Template: twentytwentyfive`, functions.php, theme.json) |

### Tested

Run on WordPress 7.2 (PHP 8.3, SQLite):

- Activation creates the 4 projects with featured images; admin list shows Location / Configuration / Status / Price columns.
- Editing the price in the meta box and clicking **Save** updates the front end (₹85 Lakh → ₹89 Lakh).
- Save handler called with **no nonce**, a **wrong nonce**, or a **logged-out user** → nothing changes.
- Malicious input is cleaned: `<script>…</script>Wakad` → `Wakad`, status `sold-out` → rejected, price `52,00,000abc` → `5200000`.
- A project title containing `<img onerror>` is printed escaped in the grid.
- `status="<b>x</b>"` falls back to all projects; `status="ongoing"` shows 2, `limit="1"` shows 1.

### Design decisions worth mentioning

- **Own meta box instead of ACF**: no plugin dependency for the client to keep updated; ~100 lines.
- **Meta keys start with `_`** (`_glp_location`…) so they don't appear in the generic "Custom Fields" box and can't be edited there by accident.
- **CSS loads only where needed**: registered on every page, enqueued only when the shortcode runs or on a single project.
- **Theme override**: copy `templates/project-card.php` to `{theme}/greenline-projects/project-card.php` to change the card markup without touching the plugin.
- **Uninstall keeps the projects**: they're the client's content; only the internal option is deleted.
- Prices are stored as whole rupees and displayed the Indian way (₹85 Lakh, ₹2.15 Cr).
