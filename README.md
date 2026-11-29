# Matthias Matthee | Design archive

The portfolio, studio-supplied photo archive, material library and process archive for the Matthias Matthee atelier.

The photo archive includes 29 distinct supplied photographs across bags, fashion, objects and furniture. Embedded marks and watermarks are kept in the original image. Check individual permission and credit requirements before reusing an image off-site.

## Develop

Use Node 24 and npm.

```sh
npm ci
npm run dev
```

Build and verify before publishing.

```sh
npm run build
npm test
```

The production address is https://design.matthiasmatthee.com/. Merging to `main` builds and publishes through GitHub Pages; workflow dispatch is available for a deliberate rerun. Review builds use PUBLIC_REVIEW=true. The full private review mounts www at the root, brand under /brand and design under /design.

## Content and assets

Edit the page records in src/data and the interactive routes in src/pages. The image provenance and rights notes are in ASSETS.md. The code licence is in LICENSE. Historical project credits link to the original publishers.

## Brand dependency

The bundled archive vendor/atelier-ui-1.1.0.tgz is the version 1.1.0 release from matthias-matthee/brand, packages/atelier-ui. The SHA-256 is `0b2f6e20c7020d13855304108c07ce6d002cdec17b5be8cd4cdb0ec9edaa3a65`. npm ci verifies the npm lockfile integrity before installing it.

## Deployment

The verify workflow builds, tests and uploads the static artifact for pull requests. For production, configure the Pages source as GitHub Actions, claim the site’s custom domain and enforce HTTPS. Merge to `main` to publish; dispatch `publish-pages` for an explicit rerun. To roll back, revert the source change and redeploy the previous known-good build.
