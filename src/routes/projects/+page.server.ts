import type { PageServerLoad } from "./$types";
import { transformImage } from "$lib/transformImage";
import type { Component } from "svelte";
import { render } from "svelte/server";

type ProjectLink = {
	label: string;
	url: string;
};

type ProjectGlobResult = {
	default: Component;
	metadata: {
		title: string;
		slug: string;
		cover_photo: string;
		order?: number;
		tags?: string[];
		links?: ProjectLink[];
	};
};

export const load: PageServerLoad = async ({ fetch }) => {
	const paths = import.meta.glob("/src/projects/*.md", { eager: true }) as Record<
		string,
		ProjectGlobResult
	>;

	const projects = [];

	for (const path in paths) {
		const proj = paths[path];

		const imgResponse = await fetch(proj.metadata.cover_photo);
		const buffer = await imgResponse.arrayBuffer();
		const { blur } = await transformImage(Buffer.from(buffer));
		const content = render(proj.default).body;
		projects.push({
			content,
			photos: [{ url: proj.metadata.cover_photo, blur }],
			title: proj.metadata.title,
			slug: proj.metadata.slug,
			order: proj.metadata.order || 999,
			tags: proj.metadata.tags || [],
			links: proj.metadata.links || [],
		});
	}

	// Sort projects by order field
	projects.sort((a, b) => a.order - b.order);

	return {
		projects,
	};
};
