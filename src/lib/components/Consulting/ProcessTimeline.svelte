<script lang="ts">
	/**
	 * ProcessTimeline Component
	 * Displays a 4-step consulting process with connecting lines
	 * Responsive: Horizontal on desktop, vertical on mobile
	 */
	import type { ProcessStep } from '$lib/types/consulting';

	export let steps: ProcessStep[];
</script>

<div class="process-timeline">
	<ol class="timeline-list">
		{#each steps as step, index}
			<li class="timeline-item">
				<div class="step-indicator">
					<div class="step-number">
						{#if step.icon}
							<span class="step-icon">{step.icon}</span>
						{:else}
							<span class="step-num">{step.number}</span>
						{/if}
					</div>
					{#if index < steps.length - 1}
						<div class="connector-line"></div>
					{/if}
				</div>

				<div class="step-content">
					<h3 class="step-title">{step.title}</h3>
					<p class="step-description">{step.description}</p>
				</div>
			</li>
		{/each}
	</ol>
</div>

<style>
	.process-timeline {
		width: 100%;
	}

	.timeline-list {
		list-style: none;
		padding: 0;
		margin: 0;
		display: flex;
		flex-direction: column;
		gap: var(--space-6);
	}

	.timeline-item {
		display: flex;
		gap: var(--space-4);
		position: relative;
	}

	.step-indicator {
		display: flex;
		flex-direction: column;
		align-items: center;
		flex-shrink: 0;
	}

	.step-number {
		width: 56px;
		height: 56px;
		border-radius: 50%;
		background: var(--color-primary-500);
		color: white;
		display: flex;
		align-items: center;
		justify-content: center;
		font-size: var(--text-xl);
		font-weight: 700;
		position: relative;
		z-index: 2;
		box-shadow: 0 2px 6px rgba(0, 0, 0, 0.16);
		transition: all 0.2s ease;
	}

	.timeline-item:hover .step-number {
		transform: scale(1.05);
		box-shadow: 0 4px 12px rgba(0, 0, 0, 0.18);
	}

	.step-icon {
		font-size: var(--text-2xl);
		line-height: 1;
	}

	.step-num {
		font-size: var(--text-xl);
		line-height: 1;
	}

	.connector-line {
		width: 2px;
		height: calc(100% + var(--space-6));
		background: var(--color-neutral-300);
		position: absolute;
		top: 56px;
		left: 50%;
		transform: translateX(-50%);
	}

	.step-content {
		flex: 1;
		padding-top: 8px;
	}

	.step-title {
		font-size: var(--text-lg);
		font-weight: 600;
		color: var(--text-color);
		margin: 0 0 var(--space-2) 0;
		line-height: var(--leading-tight);
	}

	.step-description {
		font-size: var(--text-base);
		color: var(--text-secondary);
		line-height: var(--leading-relaxed);
		margin: 0;
	}

	/* Desktop: Horizontal layout */
	@media screen and (min-width: 768px) {
		.timeline-list {
			flex-direction: row;
			justify-content: space-between;
			gap: var(--space-4);
		}

		.timeline-item {
			flex-direction: column;
			align-items: center;
			flex: 1;
			text-align: center;
		}

		.step-indicator {
			flex-direction: row;
			width: 100%;
			justify-content: center;
			align-items: center;
		}

		.step-number {
			width: 64px;
			height: 64px;
		}

		.connector-line {
			width: calc(100% - 64px);
			height: 2px;
			top: 50%;
			left: calc(50% + 32px);
			transform: translateY(-50%);
		}

		.step-content {
			padding-top: var(--space-3);
		}

		.step-title {
			font-size: var(--text-xl);
		}
	}

	/* Large desktop: More spacing */
	@media screen and (min-width: 1024px) {
		.timeline-list {
			gap: var(--space-6);
		}

		.step-content {
			max-width: 280px;
		}
	}
</style>
