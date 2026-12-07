# Engineering & Design Portfolio — v0.4.2

Bilingual Jekyll portfolio for GitHub Pages. English remains at the existing URLs; Canadian French lives under `/fr/`. The two languages share layouts, assets and the Electric Yellow (#FFE500) accent. Project filters remain disabled.

## Deploy
Extract the ZIP and upload its contents (including underscore-prefixed directories) to the root of the existing GitHub repository. Replace matching files. Keep the existing GitHub Pages branch settings. Check Actions, then complete TESTING.md. No external translation service or plugin is required.

## Content maintenance
- `_projects/`: English project Markdown; `_projects_fr/`: French counterparts, with matching filenames and order values.
- `index.html` and `fr/index.html` use `_includes/homepage.html`.
- English About, Resume and Contact are at the repository root; French versions are in `fr/`.
- `_data/ui.yml` contains shared translated interface labels.
- `assets/` contains shared icons, photos, CSS and JavaScript.
- Add a project by copying `_templates/project.md` into each collection; use the same slug and unique order, set `lang` and reciprocal `alternate_url` (English `/fr/projects/slug/`, French `/projects/slug/`). Translate text, metadata and gallery captions, but reuse asset paths. Keep `visual_project` and `hide_summary` settings consistent across languages.

## Language behavior
EN/FR links open the equivalent page without JavaScript. Navigation remains in the active language. An explicit selection is remembered in local storage when available; a subsequent direct visit to the bare root can reopen French if selected. Explicit deep links, anchors and browser history are not redirected. If storage is unavailable, language URLs still work. Embedded screenshots are unchanged and may contain English.

## v0.4.2 release notes
- Removed homepage background gradients outside the banner; banner gradient and other page backgrounds unchanged.
- Four cards use existing project imagery without overlay or dimming; opaque dark blue circular number and icon badges preserve contrast.
- Set optional `card_photo` and `card_photo_position` in both project collections to enable additional photo cards. Without `card_photo`, the original icon-only card remains.

## v0.4.0 release notes
- Ten French case studies and four French top-level pages.
- Localized metadata, navigation, gallery captions and controls.
- Yellow accent on shared CSS and SVG assets; white text and dark blue backgrounds retained.
- Existing English project URLs, order, personal visual layouts and gallery images preserved.
- Downloadable resumes and SEO audit remain deferred.

Static checks completed; GitHub Pages production build and browser checks are pending. French copy should be reviewed by the portfolio owner before final approval.


Version 0.4.2: cache-safe stylesheet filename; explicit full-bleed thumbnail positioning and unfaded homepage background. Verify a fresh deployment in both languages.
