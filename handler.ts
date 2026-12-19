export type AnimalsApiEnv = {
	SHELTERLUV_API_TOKEN?: string;
};

/**
 * Mountable Shelterluv animals API for a host Worker (e.g. Rescue Tech CMS).
 * Expects env.SHELTERLUV_API_TOKEN (Bearer to new.shelterluv.com).
 *
 * Handles:
 *   GET /api/v1/animals/:id
 * Returns null if the request is not for this API (so the host can fall through).
 */
export async function handleAnimalsApi(
	request: Request,
	env: AnimalsApiEnv,
): Promise<Response | null> {
	const url = new URL(request.url);
	const match = url.pathname.match(/^\/api\/v1\/animals\/([^/]+)\/?$/);
	if (!match) return null;

	if (request.method === "OPTIONS") {
		return new Response(null, { status: 204 });
	}

	if (request.method !== "GET") {
		return new Response("Method not allowed", { status: 405 });
	}

	if (!env.SHELTERLUV_API_TOKEN) {
		return Response.json({ error: "SHELTERLUV_API_TOKEN is not configured" }, { status: 500 });
	}

	const id = decodeURIComponent(match[1]);
	const upstream = await fetch(
		`https://new.shelterluv.com/api/v1/animals/${encodeURIComponent(id)}`,
		{
			headers: {
				Accept: "application/json",
				Authorization: `Bearer ${env.SHELTERLUV_API_TOKEN}`,
			},
		},
	);

	const body = await upstream.text();
	return new Response(body, {
		status: upstream.status,
		headers: { "Content-Type": "application/json" },
	});
}
