export type ReadyTask = { id: string; priority: "high" | "medium" | "low" };

const rank = { high: 0, medium: 1, low: 2 };

export function byPriorityThenId(a: ReadyTask, b: ReadyTask): number {
	const priority = rank[a.priority] - rank[b.priority];
	if (priority !== 0 || a.id === b.id) return priority;
	return a.id < b.id ? -1 : 1;
}
