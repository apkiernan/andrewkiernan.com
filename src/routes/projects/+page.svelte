<script lang="ts">
	import Image from '$lib/components/Image/Image.svelte';
	import type { PageData } from './$types';

	export let data: PageData;

	// Normalize a project slug into a stable, URL-safe anchor id.
	const anchorId = (slug: string) =>
		slug
			.toLowerCase()
			.replace(/[^a-z0-9]+/g, '-')
			.replace(/(^-|-$)/g, '');
</script>

<svelte:head>
	<title>Projects | Andrew Kiernan</title>
	<meta
		name="description"
		content="Software engineering projects and case studies by Andrew Kiernan, featuring React Native apps, web applications, and open-source contributions."
	/>
</svelte:head>

<div class="projects-page">
	{#each data.projects as project}
		<article class="project">
			<div class="project-header">
				<h1 class="project-title" id={anchorId(project.slug)}>{project.title}</h1>

				{#if project.tags.length > 0}
					<div class="tags">
						{#each project.tags as tag}
							<span class="tag">{tag}</span>
						{/each}
					</div>
				{/if}
			</div>

			<div
				class="bento"
				data-count={project.photos.length}
				style="--side-count: {Math.max(1, project.photos.length - 1)}"
			>
				<div class="bento-tile bento-hero">
					<Image
						class="bento-img"
						src={project.photos[0].url}
						placeholder={project.photos[0].blur}
						alt={`${project.title} screenshot 1`}
					/>
				</div>
				{#each project.photos.slice(1) as photo, i}
					<div class="bento-tile">
						<Image
							class="bento-img"
							src={photo.url}
							placeholder={photo.blur}
							alt={`${project.title} screenshot ${i + 2}`}
						/>
					</div>
				{/each}
			</div>

			<div class="project-content">
				{@html project.content}
			</div>

			{#if project.links.length > 0}
				<div class="project-links">
					{#each project.links as link}
						<a href={link.url} target="_blank" rel="noopener noreferrer" class="project-link">
							<span class="link-label">{link.label}</span>
							<span class="link-arrow">&#8599;</span>
						</a>
					{/each}
				</div>
			{/if}
		</article>
	{/each}
</div>

<style>
	.projects-page {
		display: flex;
		flex-direction: column;
		gap: var(--space-12);
		padding: var(--space-6) 0;
	}

	.project {
		display: flex;
		flex-direction: column;
		gap: var(--space-4);
	}

	.project-header {
		display: flex;
		flex-direction: column;
		gap: var(--space-2);
	}

	.project-title {
		margin-bottom: 0;
		scroll-margin-top: var(--space-6);
	}

	/* Tech badges */
	.tags {
		display: flex;
		flex-wrap: wrap;
		gap: 8px;
	}

	.tag {
		font-size: var(--text-xs);
		font-weight: 500;
		padding: 4px 12px;
		background: var(--color-primary-100);
		color: var(--color-primary-700);
		border-radius: 16px;
		letter-spacing: var(--tracking-wide);
	}

	/* Bento mosaic */
	.bento {
		display: grid;
		grid-template-columns: 1fr;
		gap: var(--space-3);
	}

	.bento-tile {
		overflow: hidden;
		border-radius: 12px;
		border: 1px solid var(--color-neutral-300);
		background: var(--color-neutral-100);
		aspect-ratio: 16 / 10;
	}

	.bento-tile :global(.bento-img) {
		width: 100%;
		height: 100%;
		object-fit: cover;
		display: block;
	}

	@media screen and (min-width: 768px) {
		.bento {
			grid-template-columns: 2fr 1fr;
			grid-template-rows: repeat(var(--side-count, 1), 1fr);
			aspect-ratio: 16 / 9;
		}

		.bento[data-count="1"] {
			grid-template-columns: 1fr;
			grid-template-rows: 1fr;
			aspect-ratio: 16 / 10;
		}

		.bento-tile {
			aspect-ratio: auto;
		}

		.bento-hero {
			grid-row: 1 / -1;
		}
	}

	/* Markdown content */
	.project-content {
		max-width: 100%;
	}

	.project-content :global(h2) {
		font-size: var(--text-xl);
		margin-top: var(--space-4);
		margin-bottom: var(--space-2);
	}

	.project-content :global(p) {
		margin-bottom: var(--space-2);
	}

	.project-content :global(ul) {
		padding-left: var(--space-3);
		display: flex;
		flex-direction: column;
		gap: var(--space-1);
		margin-bottom: var(--space-3);
	}

	.project-content :global(li) {
		line-height: var(--leading-relaxed);
		color: var(--text-secondary);
	}

	.project-content :global(a) {
		color: var(--link-color);
	}

	/* Styled link buttons */
	.project-links {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-2);
		padding-top: var(--space-2);
	}

	.project-link {
		display: inline-flex;
		align-items: center;
		gap: 8px;
		padding: 10px 20px;
		background: var(--background-secondary);
		border: 1px solid var(--color-neutral-300);
		border-radius: 8px;
		color: var(--text-color);
		text-decoration: none;
		font-weight: 500;
		font-size: var(--text-sm);
		transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
	}

	.project-link:hover {
		border-color: var(--color-primary-500);
		background: var(--color-primary-100);
		color: var(--color-primary-700);
		transform: translateY(-1px);
		box-shadow: 0 6px 16px rgba(0, 0, 0, 0.12);
	}

	.link-arrow {
		font-size: var(--text-base);
		line-height: 1;
	}

	/* Separator between projects */
	.project + .project {
		padding-top: var(--space-12);
		border-top: 1px solid var(--color-neutral-300);
	}

	@media screen and (min-width: 768px) {
		.project-header {
			flex-direction: row;
			align-items: baseline;
			gap: var(--space-3);
			flex-wrap: wrap;
		}
	}
</style>
