<script lang="ts">
	/**
	 * ProjectCard Component
	 * Displays a project with cover image, highlights, and tags.
	 */
	import Image from '$lib/components/Image/Image.svelte';
	import type { Highlight } from '$lib/types/projects';

	export let slug: string;
	export let title: string;
	export let description: string;
	export let coverImage: string;
	export let coverImagePlaceholder: string;
	export let tags: string[] = [];
	export let highlights: Highlight[] = [];
</script>

<article class="project-card">
	<a href="/projects/#{slug}" class="card-link">
		<div class="cover-image-wrapper">
			<Image src={coverImage} placeholder={coverImagePlaceholder} alt={title} class="cover-image" />
			<div class="image-overlay">
				<span class="view-label">View Project →</span>
			</div>
		</div>

		<div class="card-content">
			<h3 class="project-title">{title}</h3>
			<p class="project-description">{description}</p>

			{#if tags.length > 0}
				<div class="tags">
					{#each tags as tag}
						<span class="tag">{tag}</span>
					{/each}
				</div>
			{/if}

			{#if highlights.length > 0}
				<div class="highlights">
					{#each highlights.slice(0, 3) as highlight}
						<div class="highlight">
							<span class="highlight-value" class:trend-up={highlight.trend === 'up'}>
								{highlight.value}
							</span>
							<span class="highlight-label">{highlight.label}</span>
						</div>
					{/each}
				</div>
			{/if}
		</div>
	</a>
</article>

<style>
	.project-card {
		background: var(--background-color);
		border: 1px solid var(--color-neutral-300);
		border-radius: 12px;
		overflow: hidden;
		transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
		height: 100%;
		display: flex;
		flex-direction: column;
		box-shadow: 0 1px 2px rgba(0, 0, 0, 0.06);
	}

	.project-card:hover {
		transform: translateY(-2px);
		box-shadow: 0 10px 24px rgba(0, 0, 0, 0.14);
		border-color: var(--color-primary-500);
	}

	.card-link {
		text-decoration: none;
		color: inherit;
		display: flex;
		flex-direction: column;
		height: 100%;
	}

	.cover-image-wrapper {
		position: relative;
		width: 100%;
		padding-top: 56.25%; /* 16:9 aspect ratio */
		overflow: hidden;
		background: var(--color-neutral-100);
	}

	.cover-image-wrapper :global(.cover-image) {
		position: absolute;
		top: 0;
		left: 0;
		width: 100%;
		height: 100%;
		object-fit: cover;
		transition: transform 0.3s ease;
	}

	.project-card:hover .cover-image-wrapper :global(.cover-image) {
		transform: scale(1.05);
	}

	.image-overlay {
		position: absolute;
		top: 0;
		left: 0;
		right: 0;
		bottom: 0;
		background: linear-gradient(to top, rgba(0, 0, 0, 0.6) 0%, transparent 100%);
		display: flex;
		align-items: flex-end;
		justify-content: center;
		opacity: 0;
		transition: opacity 0.3s ease;
		padding: var(--space-3);
	}

	.project-card:hover .image-overlay {
		opacity: 1;
	}

	.view-label {
		color: white;
		font-weight: 600;
		font-size: var(--text-base);
	}

	.card-content {
		padding: var(--space-4);
		display: flex;
		flex-direction: column;
		gap: var(--space-3);
		flex-grow: 1;
	}

	.project-title {
		font-size: var(--text-xl);
		font-weight: 600;
		color: var(--text-color);
		margin: 0;
		line-height: var(--leading-tight);
	}

	.project-description {
		font-size: var(--text-sm);
		color: var(--text-secondary);
		line-height: var(--leading-normal);
		margin: 0;
		flex-grow: 1;
	}

	.tags {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-2);
	}

	.tag {
		font-size: var(--text-xs);
		padding: 4px 12px;
		background: var(--color-neutral-100);
		color: var(--text-secondary);
		border-radius: 16px;
		font-weight: 500;
	}

	.highlights {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(80px, 1fr));
		gap: var(--space-3);
		padding-top: var(--space-3);
		border-top: 1px solid var(--color-neutral-300);
	}

	.highlight {
		display: flex;
		flex-direction: column;
		gap: 4px;
	}

	.highlight-value {
		font-size: var(--text-lg);
		font-weight: 700;
		color: var(--text-color);
		line-height: 1;
	}

	.highlight-value.trend-up {
		color: var(--color-success-600);
	}

	.highlight-label {
		font-size: var(--text-xs);
		color: var(--text-tertiary);
		text-transform: uppercase;
		letter-spacing: var(--tracking-wide);
		line-height: 1.2;
	}

	@media screen and (max-width: 768px) {
		.card-content {
			padding: var(--space-3);
		}

		.project-title {
			font-size: var(--text-lg);
		}

		.highlights {
			grid-template-columns: repeat(3, 1fr);
		}
	}
</style>
