import type { PageServerLoad } from "./$types";
import { transformImage } from "$lib/transformImage";
import { services } from "$lib/data/services";
import { caseStudies } from "$lib/data/caseStudies";
import { consultingProcess } from "$lib/data/process";

export const load: PageServerLoad = async ({ fetch }) => {
	const data = await getData(fetch);

	// Filter featured case studies
	const featuredCaseStudies = caseStudies.filter((cs) => cs.published && cs.featured).slice(0, 3);

	return {
		headshot: data.headshot,
		services,
		featuredCaseStudies,
		consultingProcess,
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
