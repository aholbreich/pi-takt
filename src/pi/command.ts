import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";
import { preview, type ReadReady } from "../application/preview.js";

function summary(ids: string[] | undefined): string {
	if (!ids) return "Takt: No task ledger found in this directory or its parents.";
	if (!ids.length) return "Takt preview: No ready tasks.";
	const visible = ids.slice(0, 3);
	const more = ids.length - visible.length;
	const suffix = more ? ` +${more}` : "";
	return `Takt preview: ${ids.length} ready — ${visible.join(", ")}${suffix}`;
}

export function registerTakt(pi: ExtensionAPI, readReady: ReadReady): void {
	pi.registerCommand("takt", {
		description: "Preview ready Task Ledger work without claiming or starting tasks",
		handler: async (_args, ctx) => {
			try {
				ctx.ui.notify(summary(await preview(readReady, ctx.cwd)), "info");
			} catch (error) {
				ctx.ui.notify(`Takt could not read the task ledger: ${error instanceof Error ? error.message : String(error)}`, "error");
			}
		},
	});
}
