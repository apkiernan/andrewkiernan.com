import type { PageServerLoad } from "./$types";
import { projects, toCard } from "#lib/projects.ts";

export const load: PageServerLoad = async ({ fetch }) => {
	return {
		projects: await Promise.all(projects.map((p) => toCard(fetch, p.metadata))),
	};
};
