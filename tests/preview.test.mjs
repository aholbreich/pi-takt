import assert from "node:assert/strict";
import { test } from "node:test";
import { preview } from "../src/application/preview.js";

test("order by priority then task ID without reordering the source snapshot", async () => {
	const tasks = [
		{ id: "task-a", priority: "low" },
		{ id: "task-c", priority: "high" },
		{ id: "task-b", priority: "high" },
	];
	assert.deepEqual(await preview(async () => tasks, "/project"), ["task-b", "task-c", "task-a"]);
	assert.equal(tasks[0].id, "task-a");
});

test("an empty ready list is different from a missing ledger", async () => {
	assert.deepEqual(await preview(async () => [], "/project"), []);
	assert.equal(await preview(async () => undefined, "/project"), undefined);
});
