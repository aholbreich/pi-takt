# pi-takt

A companion to [pi-tl](https://github.com/aholbreich/pi-tl) for planning work from a Git-native [Task Ledger](https://github.com/aholbreich/tl-spec) in Pi.

**Work in progress — execution and board integration are planned.** The current scaffold is read-only: `/takt` previews ready work without claiming tasks, launching agents, or changing the ledger.

## Try it

From the pi-takt checkout, install the locked dependencies and load the package for one Pi session:

```sh
npm ci
pi -e "$PWD"
```

To try it in another repository, run `pi -e /absolute/path/to/pi-takt` there. Enter `/takt` in Pi. For example:

```text
Takt preview: 5 ready — task-api, task-ui, task-docs +2
```

Takt reads the nearest `.tl/` with `@aholbreich/tl-sdk`. It shows up to three open, dependency-ready task IDs, highest priority first, then by ID. Expired claims are excluded. A missing ledger is reported, never initialized. The preview needs neither the `tl` CLI nor a running pi-tl extension.

## Development

Use Node 24 and npm. Run `npm run verify` for static checks, unit tests, Cucumber scenarios and a packed-extension smoke test. Pi loads TypeScript directly; there is no build step.

- [Development](docs/development.md)
- [Architecture and execution design](docs/architecture.md)
- [Gherkin guidelines](docs/gherkin-guidelines.md)
- [Release workflow](docs/release-workflow.md)

[MIT](LICENSE)
