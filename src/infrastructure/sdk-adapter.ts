import { openLedger } from "@aholbreich/tl-sdk";
import type { ReadReady } from "../application/preview.js";

export const readReady: ReadReady = async cwd => {
	try {
		const ledger = await openLedger(cwd);
		// The SDK also returns expired claims. Match pi-tl's Ready section, not Stale claims.
		return (await ledger.ready()).filter(task => task.status === "open").map(({ id, priority }) => ({ id, priority }));
	} catch (error) {
		if (error instanceof Error && "code" in error && error.code === "LEDGER_NOT_FOUND") return undefined;
		throw error;
	}
};
