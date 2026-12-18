# Developing pi-takt

Use Node 24 (the CI version), npm and Bash. `npm ci` installs the locked development dependencies. Pi supplies the coding-agent peer at runtime. Use `pi -e /absolute/path/to/pi-takt` for a temporary local session and `/reload` after source changes.

```sh
npm run check         # TypeScript, ESLint, dependency-cruiser and Knip
npm test              # node:test with tsx
npm run test:bdd      # Cucumber features and TypeScript steps
npm run test:all      # unit tests and scenarios
npm run test:package  # load the packed extension with Pi's resource loader
npm run verify        # full CI gate
```

Write observable examples in `features/` before implementing new behavior. Use isolated temporary repositories, not a real developer ledger. The package smoke test needs npm registry access: it installs a local tarball and the locked Pi peer in a temporary project. No live model, API key, sibling checkout or `tl` binary is required.

See [architecture](architecture.md) for import boundaries and [release workflow](release-workflow.md) for versioning. GitHub Actions runs verification on pushes and pull requests, with separate CodeQL and Dependabot configuration.
