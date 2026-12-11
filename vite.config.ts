import adapter from "@sveltejs/adapter-netlify";
import { sveltekit } from "@sveltejs/kit/vite";
import { mdsvex } from "mdsvex";
import { defineConfig } from "vite";

export default defineConfig({
	plugins: [
		mdsvex({ extensions: [".md"], smart_punctuation: true }),
		sveltekit({
			extensions: [".svelte", ".md"],
			adapter: adapter({ edge: false, split: false }),
		}),
	],
});
