# Cordis Docs

Source of [cordis.io](https://cordis.io). The site is built with [`@cordisjs/docs-theme`](https://github.com/cordiverse/docs-theme), which also documents the configuration formats.

```sh
yarn
yarn sources link   # point .sources/<id> at local checkouts of the sources
yarn dev
```

`site.yaml` declares the documentation sources with the mounts of their fragments, the top navigation and the sidebars. Pages of the site itself live directly in `docs/`. Each mount appears in `docs/` as a generated symbolic link, which needs an entry in `.gitignore`.

`yarn sources` runs `docs-cli sources`: `link` points `.sources/<id>` at the content directories of local checkouts, `clone` clones the configured branch of every source, and `status` shows where `.sources/<id>` points.

The theme and the CLI are dependencies of this repository (`@cordisjs/docs-theme` and `@cordisjs/docs-cli` in `package.json`), published from [`cordiverse/docs-theme`](https://github.com/cordiverse/docs-theme).
