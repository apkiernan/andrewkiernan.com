import { error } from "@sveltejs/kit";
import { render } from "svelte/server";
import type { EntryGenerator, PageServerLoad } from "./$types";
import { getProject, projects, toPhoto } from "#lib/projects.ts";

// Prerender a page per project rather than relying on the index being crawled.
export const entries: EntryGenerator = () => projects.map((p) => ({ slug: p.metadata.slug }));

export const load: PageServerLoad = async ({ params, fetch }) => {
	const project = getProject(params.slug);

	if (!project) {
		error(404, `No project found for "${params.slug}"`);
	}

	const { metadata } = project;

	return {
		title: metadata.title,
		description: metadata.description,
		tags: metadata.tags ?? [],
		links: metadata.links ?? [],
		photos: await Promise.all(metadata.screenshots.map((src) => toPhoto(fetch, src))),
		content: render(project.default).body,
	};
};
