<script lang="ts">
	/**
	 * CaseStudyCard Component
	 * Displays a case study/project card with cover image, metrics, and tags
	 */
	import Image from '$lib/components/Image/Image.svelte';
	import type { Metric } from '$lib/types/consulting';

	export let slug: string;
	export let title: string;
	export let client: string;
	export let description: string;
	export let coverImage: string;
	export let coverImagePlaceholder: string;
	export let tags: string[] = [];
	export let metrics: Metric[] = [];
	export let readTime: string = '5 min read';
</script>

<article class="case-study-card">
	<a href="/projects/" class="card-link" data-case-study={slug}>
		<div class="cover-image-wrapper">
			<Image
				src={coverImage}
				placeholder={coverImagePlaceholder}
				alt={`${title} - ${client}`}
				class="cover-image"
			/>
			<div class="image-overlay">
				<span class="read-more">View Case Study →</span>
			</div>
		</div>

		<div class="card-content">
			<div class="card-header">
				<span class="client-label">{client}</span>
				<span class="read-time">{readTime}</span>
			</div>

			<h3 class="case-study-title">{title}</h3>
			<p class="case-study-description">{description}</p>

			{#if tags.length > 0}
				<div class="tags">
					{#each tags as tag}
						<span class="tag">{tag}</span>
					{/each}
				</div>
			{/if}

			{#if metrics.length > 0}
				<div class="metrics-preview">
					{#each metrics.slice(0, 3) as metric}
						<div class="metric-compact">
							<span class="metric-value" class:trend-up={metric.trend === 'up'}>
								{metric.value}
							</span>
							<span class="metric-label">{metric.label}</span>
						</div>
					{/each}
				</div>
			{/if}
		</div>
	</a>
</article>

<style>
	.case-study-card {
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

	.case-study-card:hover {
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

	.case-study-card:hover .cover-image-wrapper :global(.cover-image) {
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

	.case-study-card:hover .image-overlay {
		opacity: 1;
	}

	.read-more {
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

	.card-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: var(--space-2);
	}

	.client-label {
		font-size: var(--text-xs);
		font-weight: 600;
		text-transform: uppercase;
		letter-spacing: var(--tracking-wide);
		color: var(--color-accent-500);
	}

	.read-time {
		font-size: var(--text-xs);
		color: var(--text-tertiary);
	}

	.case-study-title {
		font-size: var(--text-xl);
		font-weight: 600;
		color: var(--text-color);
		margin: 0;
		line-height: var(--leading-tight);
	}

	.case-study-description {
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

	.metrics-preview {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(80px, 1fr));
		gap: var(--space-3);
		padding-top: var(--space-3);
		border-top: 1px solid var(--color-neutral-300);
	}

	.metric-compact {
		display: flex;
		flex-direction: column;
		gap: 4px;
	}

	.metric-value {
		font-size: var(--text-lg);
		font-weight: 700;
		color: var(--text-color);
		line-height: 1;
	}

	.metric-value.trend-up {
		color: var(--color-success-600);
	}

	.metric-label {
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

		.case-study-title {
			font-size: var(--text-lg);
		}

		.metrics-preview {
			grid-template-columns: repeat(3, 1fr);
		}
	}
</style>
