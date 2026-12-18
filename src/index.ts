import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";
import { readReady } from "./infrastructure/sdk-adapter.js";
import { registerTakt } from "./pi/command.js";

export default function takt(pi: ExtensionAPI): void {
	registerTakt(pi, readReady);
}
