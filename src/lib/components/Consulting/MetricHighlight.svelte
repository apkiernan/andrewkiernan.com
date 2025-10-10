<script lang="ts">
	export let value: string;
	export let label: string;
	export let context: string = '';
	export let trend: 'up' | 'neutral' = 'up';
</script>

<div class="metric-highlight">
	<div class="metric-value" class:trend-up={trend === 'up'}>
		{value}
	</div>
	<div class="metric-label">{label}</div>
	{#if context}
		<div class="metric-context">{context}</div>
	{/if}
</div>

<style>
	.metric-highlight {
		text-align: center;
		padding: var(--space-3);
	}

	.metric-value {
		font-size: var(--text-4xl);
		font-weight: 700;
		line-height: 1;
		color: var(--text-color);
		margin-bottom: var(--space-2);
	}

	.metric-value.trend-up {
		color: var(--color-success-600);
	}

	.metric-label {
		font-size: var(--text-sm);
		font-weight: 600;
		text-transform: uppercase;
		letter-spacing: var(--tracking-wide);
		color: var(--text-tertiary);
	}

	.metric-context {
		font-size: var(--text-xs);
		color: var(--text-tertiary);
		margin-top: var(--space-1);
	}

	@media screen and (max-width: 768px) {
		.metric-value {
			font-size: var(--text-3xl);
		}
	}
</style>
