import { error } from "@sveltejs/kit";
import { dev } from "$app/environment";
import type { PageServerLoad } from "./$types";
import { transformImage } from "$lib/transformImage";
import { render } from "svelte/server";

export const load: PageServerLoad = async ({ params, fetch }) => {
	try {
		const { slug } = params;

		const post = await import(`../../../posts/${slug}.md`);

		// Drafts are viewable by direct URL during `pnpm dev`, but 404 in production so a
		// stray link can never get one prerendered into the static build.
		if (!post.metadata.published && !dev) {
			error(404, "Post not found");
		}

		const imgRes = await fetch(post.metadata.cover_photo);
		const imgBuffer = await imgRes.arrayBuffer();

		const { blur } = await transformImage(Buffer.from(imgBuffer));
		const content = render(post.default).body;
		return {
			post: {
				title: post.metadata.title,
				description: post.metadata.description,
				date_posted: post.metadata.date_posted,
				slug: post.metadata.slug,
				content,
				coverPhoto: { url: post.metadata.cover_photo, blur },
			},
		};
	} catch {
		error(404, "Post not found");
	}
};
