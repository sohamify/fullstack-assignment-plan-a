# Task 2A – Greenline Projects (WordPress plugin)

A WordPress plugin for Greenline Homes, a fictional real estate developer. It lets them add and manage residential projects from wp-admin and show them anywhere on the site with a shortcode. It doesn't depend on any other plugin.

## What's in this folder

```
task2-wordpress/
├── greenline-projects/            the plugin (goes in wp-content/plugins/)
│   ├── greenline-projects.php     main plugin file, runs on activation and deactivation
│   ├── uninstall.php              cleanup when the plugin is deleted
│   ├── includes/
│   │   ├── class-glp-fields.php       field names, allowed values, input cleaning, price formatting
│   │   ├── class-glp-post-type.php    the "Projects" post type and its admin list columns
│   │   ├── class-glp-meta-box.php     the "Project details" box on the edit screen
│   │   ├── class-glp-shortcode.php    the [greenline_projects] shortcode
│   │   ├── class-glp-schema.php       JSON-LD structured data on single project pages
│   │   ├── class-glp-single.php       project details shown on single project pages
│   │   └── class-glp-sample-data.php  creates 4 sample projects on activation
│   ├── templates/project-card.php     HTML for one project card
│   └── assets/                        stylesheet and sample project images
├── greenline-child/               child theme of Twenty Twenty-Five
└── screenshots/                   screenshots of the plugin working
```

## Setup

I set this up locally with [LocalWP](https://localwp.com/). XAMPP or Docker work too.

1. Create a new WordPress site. Twenty Twenty-Five, the parent theme, comes with WordPress.
2. Copy `greenline-child/` into `wp-content/themes/` and `greenline-projects/` into `wp-content/plugins/`. Or zip each folder and upload it from wp-admin.
3. Go to **Appearance → Themes** and activate **Greenline Child**.
4. Go to **Plugins** and activate **Greenline Projects**. Four sample projects, with images, are created automatically the first time.
5. Go to **Settings → Permalinks**, select **Post name** and save. Project pages then have clean URLs like `/projects/greenline-aranya/`.
6. Create a page and add the shortcode in a Shortcode block:

```
[greenline_projects status="ongoing"]
[greenline_projects status="completed"]
[greenline_projects]
```

| Attribute | What it does | Default |
|---|---|---|
| `status` | `ongoing` or `completed`. Anything else, or leaving it out, shows all projects. | all projects |
| `limit` | Maximum number of projects to show (1–50) | 12 |

## How the requirements are covered

| Requirement | How |
|---|---|
| Custom post type called Projects | Registered in `class-glp-post-type.php`. It uses the block editor, and project pages live under `/projects/`. |
| Fields for location, configuration, status and starting price | A "Project details" box on the project edit screen (`class-glp-meta-box.php`). I built it myself instead of using ACF, so the site doesn't need another plugin. |
| Shortcode showing projects as a card grid, filtered by status | `[greenline_projects status="ongoing"]`. The grid is 1 column on phones, 2 on tablets and 3 on desktop. |
| JSON-LD schema on single project pages | `class-glp-schema.php` outputs a `RealEstateListing` with the project's name, location, configuration and starting price in INR. Sample output is in `screenshots/`. |
| Sanitised input | Text fields are cleaned with `sanitize_text_field`. Status only accepts `ongoing` or `completed`. The price only keeps digits. The shortcode's `limit` is kept between 1 and 50. |
| Escaped output | Everything printed goes through `esc_html`, `esc_attr` or `esc_url`. The JSON-LD is encoded so a value containing `</script>` can't break the page. |
| Nonces when saving | The meta box includes a nonce, and the save code checks it. It also skips autosaves and checks the user is allowed to edit the project. |
| At least 4 sample projects | Created on activation: Greenline Aranya, Riverstone, Meadows and Heritage Court. |
| Child theme | `greenline-child/`, based on Twenty Twenty-Five, with its own `style.css`, `functions.php` and `theme.json`. |

## Testing

I tested the plugin on a local WordPress site:

- Activating the plugin creates the 4 projects with their images. The Projects list in wp-admin shows Location, Configuration, Status and Price columns.
- Changing a price in the Project details box and saving updates the page straight away (for example, ₹85 Lakh to ₹89 Lakh).
- Saving with a missing or wrong nonce, or as a logged-out user, changes nothing.
- Unsafe input is cleaned before saving: `<script>…</script>Wakad` is saved as `Wakad`, a status of `sold-out` is rejected, and a price of `52,00,000abc` becomes `5200000`.
- A project title containing HTML is shown as plain text on the page, not run as code.
- `status="ongoing"` shows the 2 ongoing projects, `limit="1"` shows 1, and an unknown status shows all projects.

## A few decisions I made

- **No ACF.** The meta box is about 100 lines of code, and the client doesn't have to keep another plugin updated.
- **Field names start with an underscore** (`_glp_location` and so on). This hides them from WordPress's generic "Custom Fields" box, so they can't be edited there by mistake.
- **The stylesheet only loads where it's needed**: on pages that use the shortcode and on single project pages.
- **The card layout can be changed from a theme.** Copy `templates/project-card.php` to `your-theme/greenline-projects/project-card.php` and edit it there, without touching the plugin.
- **Deleting the plugin keeps the projects.** They're the client's content; only the plugin's internal setting is removed.
- **Prices are stored in rupees and shown the Indian way**, for example ₹85 Lakh or ₹2.15 Cr.
