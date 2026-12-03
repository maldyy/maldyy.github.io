# Engineering & Design Portfolio — v0.2.0

## Publish
1. Create a public repository named `maldyy.github.io` on GitHub.
2. Extract this ZIP and upload its contents to the repository root (not the enclosing folder). Commit to main.
3. Open Settings > Pages. Under Build and deployment choose Deploy from a branch, main, / (root), Save.
4. Wait for the Pages deployment and open https://maldyy.github.io.

## Add a project
Copy an existing Markdown file in `_projects`, change its filename and front matter (title, category, context, summary, order), and edit the body. The homepage automatically lists the collection. Store approved images under assets/images and reference them using `![Description](/assets/images/filename.jpg)`.

Initial project summaries are drafts; review before public release. Abstract diagrams are decorative, not actual project drawings. Do not upload proprietary employer material or personal contact details without review. Resume and contact pages are intentionally incomplete. English only in this version.

## v0.2.0
The homepage retains optional discipline and context filters (disabled by default), six distinct conceptual SVG thumbnails, structured case studies, metadata, galleries with keyboard-accessible enlargement and ordered project navigation. Copy `_templates/project.md` into `_projects/` to add a project. Categories and contexts are derived automatically; use consistent spelling and unique order values. Set year when verified. Gallery entries use root-relative paths and descriptive alt text. Existing sample galleries deliberately use schematic illustrations, not employer drawings. Replace these with approved assets when available. If using a real thumbnail, update its label in the project layout or set `thumbnail_note` in the project front matter. No new Jekyll plugins or external JavaScript dependencies are required.

## Update existing site
Upload the extracted contents (including the new folders) to the existing repository root, replacing matching files. Do not delete unrelated files you have added since v0.1.0. Commit to main and check the Pages deployment. See TESTING.md for acceptance tests. Roll back by reverting the update commit if necessary.

## Project-first homepage revision
The compact homepage banner uses the supplied woodworking photo with a CSS gradient for readability. The original long introduction and Explore projects button have been removed; the project grid follows directly below the banner without visible filters. Additional introduction text is on the About page.

## Homepage simplification
The photo extends behind the entire homepage content area, with a left-to-right gradient and a bordered intro panel. Filters and the counter are disabled by default; set `project_filters: true` in `_config.yml` to restore them. Project order and metadata are unchanged.
