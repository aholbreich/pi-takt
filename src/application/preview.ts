import { byPriorityThenId, type ReadyTask } from "../domain/task.js";

/** Undefined means there is no ledger; an empty list means there is no ready work. */
export type ReadReady = (cwd: string) => Promise<readonly ReadyTask[] | undefined>;

export async function preview(readReady: ReadReady, cwd: string): Promise<string[] | undefined> {
	const tasks = await readReady(cwd);
	return tasks?.slice().sort(byPriorityThenId).map(task => task.id);
}
