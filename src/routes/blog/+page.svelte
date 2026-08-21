<script lang="ts">
	import type { PageData } from './$types';
	import Image from '$lib/components/Image/Image.svelte';

	export let data: PageData;
</script>

<svelte:head>
	<title>Blog | Andrew Kiernan</title>
	<meta
		name="description"
		content="Technical articles on React, TypeScript, functional programming, and modern web development by Andrew Kiernan."
	/>
</svelte:head>

{#each data.posts as post}
	<div class="grid">
		<Image
			alt="blog-post-header"
			class="img"
			src={post.cover_photo.url}
			placeholder={post.cover_photo.blur}
		/>
		<div>
			<a href={`/blog/${post.slug}`}>
				<p>{post.title}{#if !post.published}<span class="draft-badge">Draft</span>{/if}</p>
			</a>
		</div>
	</div>
{/each}

<style>
	@media screen and (min-width: 700px) {
		.grid {
			display: grid;
			grid-template-columns: 35% 65%;
			grid-gap: 2rem;
		}

		.grid :global(.img) {
			max-height: unset;
		}
	}

	.grid {
		margin-bottom: var(--space-6);
	}

	.grid:last-child {
		margin-bottom: 0;
	}

	.grid :global(.img) {
		height: auto;
		max-height: 25vh;
		width: 100%;
	}

	.draft-badge {
		margin-left: var(--space-2);
		padding: 0.1em 0.5em;
		border: 1px solid var(--primary-color);
		border-radius: 4px;
		color: var(--primary-color);
		font-size: 0.7rem;
		font-weight: 600;
		text-transform: uppercase;
		letter-spacing: 0.05em;
		vertical-align: middle;
	}
</style>
