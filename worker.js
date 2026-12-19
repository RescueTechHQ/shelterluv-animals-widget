import { handleAnimalsApi } from "./handler.ts";

export default {
	async fetch(request, env) {
		const api = await handleAnimalsApi(request, env);
		if (api) return api;
		return Response.json({ error: "Not found" }, { status: 404 });
	},
};
