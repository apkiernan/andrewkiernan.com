import type { PageServerLoad } from "./$types";
import { transformImage } from "$lib/transformImage";
import { featuredProjects } from "$lib/data/featuredProjects";

export const load: PageServerLoad = async ({ fetch }) => {
	const data = await getData(fetch);

	const projects = featuredProjects.filter((p) => p.published && p.featured).slice(0, 3);

	return {
		headshot: data.headshot,
		featuredProjects: projects,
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
