# LU5DX Four Square Array Designer

Guía de antenas verticales y arrays 4 Square (español e inglés) con la herramienta de diseño incluida.
A guide to vertical antennas and 4 Square arrays (Spanish and English) with the design tool included.

## Estructura / Layout

- `docs/` — la guía en Markdown (`*.es.md`, `*.en.md`), figuras en `docs/assets/`, y el Designer en `docs/designer/index.html`
- `designer-src/` — fuentes del Designer; `node build.js` regenera `docs/designer/index.html`
- `tools/` — `make_figures.py` regenera las figuras
- `mkdocs.yml` — configuración del sitio (Material for MkDocs)

## Ver en la PC / Local preview

    pip install -r requirements.txt
    mkdocs serve

## Publicar / Publish

Cada push a `main` publica el sitio en GitHub Pages (rama `gh-pages`) mediante `.github/workflows/docs.yml`.

## Licencias / Licences

- Designer (`designer-src/`, `docs/designer/`): GNU GPL v3
- Guía (`docs/`, salvo el Designer): CC BY-SA 4.0
