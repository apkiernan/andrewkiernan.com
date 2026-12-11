import type { PageServerLoad } from "./$types";
import { transformImage } from "#lib/transformImage.ts";
import { projects, toCard } from "#lib/projects.ts";

export const load: PageServerLoad = async ({ fetch }) => {
	const data = await getData(fetch);

	const featured = projects
		.filter((p) => p.metadata.featured)
		.slice(0, 3)
		.map((p) => toCard(fetch, p.metadata));

	return {
		headshot: data.headshot,
		featuredProjects: await Promise.all(featured),
	};
};

export type Headshot = {
	width: number;
	height: number;
	url: string;
};

async function getData(relFetch: typeof window.fetch) {
	const res = await relFetch("/Headshot.jpg");
	const buffer = await res.arrayBuffer();
	const { blur } = await transformImage(Buffer.from(buffer));

	return {
		headshot: { url: "/Headshot.jpg", blur },
	};
}
