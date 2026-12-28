# OpenFA project site

Public project documentation and development journal for OpenFA, an
independent reconstruction of *Fragile Allegiance*.

## Content policy

- Original-game screenshots and decoded research images are clearly labelled
  and used only for identification, commentary and visual comparison.
- The repository does not contain the original game data required to run
  OpenFA.

## Branch naming

Use `docs/update-YYYYMMDD` for GitHub Pages updates. The date is when work on
the update began; later follow-up changes stay on the same branch until merge.

## 3D model gallery

The English and Polish home pages link to the [OpenFA asset catalogue](https://ender-dev-pl.github.io/openfa-assets/index.html#type=buildings), published from openfa-assets. The catalogue includes building studies across seven cultures and refined Terran variants, with editable Blend files, standalone GLB files, views, animations and provenance. These are authored interpretations, not recovered original meshes or gameplay sprites.

## Extension catalogue

Both language versions use the signed Store release projected by the openfa-updates Pages workflow. The site requests `/openfa-updates/catalog.json` on the same origin. If that index is unavailable or older than the bundled snapshot, the snapshot supplies the listings. Old Smuggler has a Store listing as of preview-6.

OpenFA3D and Colony Automation ship with the game. The graphics set is updated in parts. The demo has a package in the signed preview-6 manifest but no public listing. Keep its file URL, size and dependencies in assets/extensions.js in sync with the manifest until it gets a listing. Store entries with matching IDs take precedence.

For a local HTTP test, mount only openfa-docs at /openfa-docs/ and the generated openfa-updates/_site at /openfa-updates/. Opening the HTML directly or losing access to Pages uses the local snapshot. Refresh it from a verified build with the following command from openfa-docs.

    node tools/snapshot.mjs ../openfa-updates/_site/catalog.json

Package names follow the game. Add new Polish descriptions and category names in assets/extensions.js. Add screenshots under assets/images/store/ or reuse existing images. Set the image path, captions and longer descriptions for both languages in assets/package-details.js using the Store ID. New packages without an entry use the Store description and the OpenFA loading screen.
