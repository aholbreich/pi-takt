#!/usr/bin/env bash
# Load the published layout, with no sibling checkout or Pi user settings.
set -euo pipefail
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
archive=$(npm pack --silent --pack-destination "$work")
version=$(node -p 'require("./package-lock.json").packages["node_modules/@earendil-works/pi-coding-agent"].version')
cd "$work"
printf '{"name":"pi-takt-smoke","private":true,"type":"module"}\n' > package.json
npm install --ignore-scripts --no-audit --no-fund "./$archive" "@earendil-works/pi-coding-agent@$version"
PI_CODING_AGENT_DIR="$work/agent" node --input-type=module <<'JS'
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { DefaultResourceLoader } from '@earendil-works/pi-coding-agent';
const loader = new DefaultResourceLoader({
  cwd: process.cwd(), agentDir: process.env.PI_CODING_AGENT_DIR,
  additionalExtensionPaths: [resolve('node_modules/@aholbreich/pi-takt')],
  noContextFiles: true, noSkills: true, noThemes: true, noPromptTemplates: true,
});
await loader.reload();
const { extensions, errors } = loader.getExtensions();
assert.deepEqual(errors, []);
const command = extensions.find(extension => extension.commands.has('takt'))?.commands.get('takt');
assert.ok(command, 'Expected /takt in the packed extension');
process.env.PATH = '';
const notices = [];
await command.handler('', { cwd: process.cwd(), ui: { notify: text => notices.push(text) } });
assert.match(notices[0], /No task ledger found/);
assert.equal(existsSync('.tl'), false);
console.log('Packed pi-takt loaded /takt without creating a ledger or invoking the CLI');
JS
