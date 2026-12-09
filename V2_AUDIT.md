# V2 pre-change audit

## Repository state

- Public repository: `salah-eddine-program/bt-salahdine.com`.
- Default branch at clone: `main`, HEAD `6e41702` (`Add files via upload`).
- Working tree was clean after clone. Work continues on local branch `v2-development`.
- No branch was pushed and no deployment settings were changed.

## Inventory

The original repository tree contains 40 tracked files: six HTML pages (Arabic/English home pages and two project pages in each language), two JavaScript files, two CSS files, two CV PDFs, eight images under `images/`, and 17 project image/diagram files. The remaining three files are `README.md`, `.gitignore`, and `netlify.toml`. The initial tree had no Astro project, package manifest, lockfile, GitHub Actions workflow, or content schema.

The portfolio documents a master's degree in embedded-systems electronics at Kasdi Merbah University Ouargla (2019–2024), a 2019 baccalaureate, two short dated field/practical experiences, two award-winning water-pump projects, tools/skills, contact links, and religious studies. The current live page also claims contact telephone numbers and location; the implementation will retain only what is already intentionally published and avoid adding private facts.

## Existing paths and assets

Legacy entry points include `/`, `/en/`, `/en/index.html`, `/project/control-pump.html`, `/project/solar-pump.html`, `/en/project/control-pump.html`, `/en/project/solar-pump.html`, and both CV paths. Old pages reference local profile, project, tool-icon, and circuit-diagram assets. Several project image files have unusual names or mismatched file extensions; the original files remain unmodified.

## Risks and corrections for V2

- No French version exists in the repository.
- The solar-project page and README state environmental/energy percentages (including 85% and 70%) without supporting measurements in the repository. V2 will not repeat those figures as verified results.
- The live project pages contain interactive demo interfaces that are illustrative, not evidence of measured field performance; V2 labels the demonstrations as illustrative.
- The README has malformed/mixed links and claims that exceed the actual repository evidence. It will be replaced with implementation-specific instructions.
- Deployment is currently GitHub Pages; the requested Astro project must use the project base `/bt-salahdine.com` and a main-only workflow. Astro's official Pages guide confirms `site`, `base`, and GitHub Actions deployment requirements: https://docs.astro.build/en/guides/deploy/github/.

## Migration approach

Keep the original HTML project pages and media as historical source. Copy required media/documents to `public/` for static deployment, preserve the old project URL shapes as generated compatibility routes, create French and English routes, and leave unknown life-journey details as explicit future-content tasks rather than inventing them.
