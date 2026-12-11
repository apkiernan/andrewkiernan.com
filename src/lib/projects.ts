import type { Component } from "svelte";
import { transformImage } from "#lib/transformImage.ts";

export type ProjectLink = {
	label: string;
	url: string;
};

export type ProjectMeta = {
	title: string;
	slug: string;
	/** One-paragraph summary used on project cards. */
	description: string;
	screenshots: string[];
	order?: number;
	/** Whether this project appears in the homepage "Selected Work" section. */
	featured?: boolean;
	tags?: string[];
	links?: ProjectLink[];
};

export type ProjectModule = {
	default: Component;
	metadata: ProjectMeta;
};

const modules = import.meta.glob<ProjectModule>("/src/projects/*.md", { eager: true });

/** All projects, ordered by their `order` frontmatter field. */
export const projects: ProjectModule[] = Object.values(modules).sort(
	(a, b) => (a.metadata.order ?? 999) - (b.metadata.order ?? 999),
);

export function getProject(slug: string): ProjectModule | undefined {
	return projects.find((p) => p.metadata.slug === slug);
}

export type Photo = { url: string; blur: string };

/** Generate a blur placeholder for an image, mirroring the blog's cover handling. */
export async function toPhoto(fetch: typeof globalThis.fetch, src: string): Promise<Photo> {
	const res = await fetch(src);
	const buffer = await res.arrayBuffer();
	const { blur } = await transformImage(Buffer.from(buffer));
	return { url: src, blur };
}

/** Project metadata plus a blurred cover photo, for card grids. */
export async function toCard(fetch: typeof globalThis.fetch, meta: ProjectMeta) {
	return {
		slug: meta.slug,
		title: meta.title,
		description: meta.description,
		tags: meta.tags ?? [],
		cover: await toPhoto(fetch, meta.screenshots[0]),
	};
}
