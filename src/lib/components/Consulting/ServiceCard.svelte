<script lang="ts">
	/**
	 * ServiceCard Component
	 * Displays a consulting service offering with icon, title, description, and outcomes
	 */
	export let icon: string = '⚙️';
	export let title: string;
	export let description: string;
	export let outcomes: string[] = [];
	export let ctaText: string = 'Learn More';
	export let ctaHref: string = '/contact/';
	export let featured: boolean = false;
</script>

<article class="service-card" class:featured>
	<div class="service-icon">
		<span class="icon-content">{icon}</span>
	</div>

	<h3 class="service-title">{title}</h3>
	<p class="service-description">{description}</p>

	{#if outcomes.length > 0}
		<ul class="service-outcomes">
			{#each outcomes as outcome}
				<li class="outcome-item">
					<svg class="check-icon" width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
						<path
							d="M13.5 3L6 10.5L2.5 7"
							stroke="currentColor"
							stroke-width="2"
							fill="none"
							stroke-linecap="round"
							stroke-linejoin="round"
						/>
					</svg>
					<span>{outcome}</span>
				</li>
			{/each}
		</ul>
	{/if}

	<a href={ctaHref} class="service-cta">
		{ctaText}
		<svg class="arrow-icon" width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
			<path
				d="M6 3L11 8L6 13"
				stroke="currentColor"
				stroke-width="2"
				fill="none"
				stroke-linecap="round"
				stroke-linejoin="round"
			/>
		</svg>
	</a>
</article>

<style>
	.service-card {
		background: var(--background-color);
		border: 1px solid var(--color-neutral-300);
		border-radius: 12px;
		padding: var(--space-6);
		transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
		display: flex;
		flex-direction: column;
		gap: var(--space-3);
		height: 100%;
		box-shadow: 0 1px 2px rgba(0, 0, 0, 0.06);
	}

	.service-card:hover {
		transform: translateY(-2px);
		box-shadow: 0 8px 20px rgba(0, 0, 0, 0.12);
		border-color: var(--color-primary-500);
	}

	.service-card.featured {
		border: 1px solid var(--color-primary-500);
		background: linear-gradient(135deg, var(--background-color) 0%, var(--color-primary-100) 100%);
	}

	.service-icon {
		width: 56px;
		height: 56px;
		display: flex;
		align-items: center;
		justify-content: center;
		background: var(--color-primary-500);
		border-radius: 12px;
		flex-shrink: 0;
	}

	.icon-content {
		font-size: var(--text-2xl);
		line-height: 1;
	}

	.service-title {
		font-size: var(--text-xl);
		font-weight: 600;
		color: var(--text-color);
		margin: 0;
		line-height: var(--leading-tight);
	}

	.service-description {
		color: var(--text-secondary);
		line-height: var(--leading-normal);
		margin: 0;
		flex-grow: 1;
	}

	.service-outcomes {
		list-style: none;
		padding: 0;
		margin: var(--space-2) 0 0 0;
		display: flex;
		flex-direction: column;
		gap: var(--space-2);
	}

	.outcome-item {
		display: flex;
		align-items: flex-start;
		gap: var(--space-2);
		font-size: var(--text-sm);
		color: var(--text-secondary);
		line-height: var(--leading-normal);
	}

	.check-icon {
		flex-shrink: 0;
		margin-top: 2px;
		color: var(--color-success-600);
	}

	.service-cta {
		display: inline-flex;
		align-items: center;
		gap: var(--space-1);
		margin-top: var(--space-2);
		padding: var(--space-2) 0;
		font-size: var(--text-sm);
		font-weight: 600;
		color: var(--color-primary-500);
		text-decoration: none;
		transition: all 0.2s ease;
		align-self: flex-start;
	}

	.service-cta:hover {
		color: var(--color-primary-700);
		gap: var(--space-2);
	}

	.arrow-icon {
		transition: transform 0.2s ease;
	}

	.service-cta:hover .arrow-icon {
		transform: translateX(2px);
	}

	@media screen and (max-width: 768px) {
		.service-card {
			padding: var(--space-5);
		}

		.service-icon {
			width: 48px;
			height: 48px;
		}

		.icon-content {
			font-size: var(--text-xl);
		}

		.service-title {
			font-size: var(--text-lg);
		}
	}
</style>
