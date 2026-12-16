import { defineConfig } from "cf/config";

export default defineConfig({
	worker: {
		name: "211-apart",
		compatibilityDate: "2026-11-01",
		domains: [
			"211-apart.org",
			"www.211-apart.org",
		],
	},
});
