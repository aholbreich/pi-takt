import assert from "node:assert/strict";
import { mkdtemp, readdir, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { After, Before, Given, Then, When } from "@cucumber/cucumber";
import { initLedger, openLedger } from "@aholbreich/tl-sdk";
import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";
import takt from "../../src/index.js";

type Preview = { cwd: string; migration: string; message: string };

Before(async function (this: Preview) {
	this.cwd = await mkdtemp(join(tmpdir(), "pi-takt-"));
});

After(async function (this: Preview) {
	if (this.cwd) await rm(this.cwd, { recursive: true, force: true });
});

Given("the deployment depends on the database migration", async function (this: Preview) {
	const ledger = await initLedger(this.cwd);
	const actor = "human";
	this.migration = (await ledger.create({ actor, title: "Migrate database", priority: "low" })).id;
	const deploy = await ledger.create({ actor, title: "Deploy service", priority: "high" });
	await ledger.addDependency(deploy.id, this.migration, { actor });
});

async function noLedger(this: Preview) {
	assert.ok(!(await readdir(this.cwd)).includes(".tl"));
}
Given("the repository has no task ledger", noLedger);
Then("the repository still has no task ledger", noLedger);

When("the developer runs {string}", async function (this: Preview, command: string) {
	const commands = new Map<string, Parameters<ExtensionAPI["registerCommand"]>[1]>();
	const pi: Pick<ExtensionAPI, "registerCommand"> = { registerCommand: (name, options) => commands.set(`/${name}`, options) };
	takt(pi as ExtensionAPI);
	const registered = commands.get(command);
	assert.ok(registered);
	await registered.handler("", {
		cwd: this.cwd,
		ui: { notify: (message: string) => { this.message = message; } },
	} as Parameters<typeof registered.handler>[1]);
});

Then("the preview lists only the database migration", function (this: Preview) {
	assert.equal(this.message, `Takt preview: 1 ready — ${this.migration}`);
});

Then("both tasks remain open", async function (this: Preview) {
	const tasks = await (await openLedger(this.cwd)).list();
	assert.deepEqual(tasks.map(task => task.status), ["open", "open"]);
});

Then("Takt reports that no task ledger was found", function (this: Preview) {
	assert.match(this.message, /No task ledger found/);
});
