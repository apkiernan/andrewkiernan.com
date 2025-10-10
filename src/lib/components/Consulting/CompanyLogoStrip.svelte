<script lang="ts">
	export let companies: Array<{ name: string; logo?: string }> = [];
</script>

<div class="logo-strip-container">
	<p class="logo-strip-label">Trusted by:</p>
	<div class="logo-strip">
		{#each companies as company}
			<div class="logo-item">
				{#if company.logo}
					<img src={company.logo} alt={company.name} class="company-logo" />
				{:else}
					<span class="company-name">{company.name}</span>
				{/if}
			</div>
		{/each}
	</div>
</div>

<style>
	.logo-strip-container {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: var(--space-3);
		padding: var(--space-4) 0;
	}

	.logo-strip-label {
		font-size: var(--text-sm);
		font-weight: 600;
		text-transform: uppercase;
		letter-spacing: var(--tracking-wide);
		color: var(--text-tertiary);
		margin: 0;
	}

	.logo-strip {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		align-items: center;
		gap: var(--space-4);
		max-width: 800px;
	}

	.logo-item {
		display: flex;
		align-items: center;
		justify-content: center;
		min-width: 120px;
	}

	.company-logo {
		max-height: 40px;
		max-width: 140px;
		opacity: 0.6;
		filter: grayscale(100%);
		transition: all 0.3s ease;
	}

	.company-logo:hover {
		opacity: 1;
		filter: grayscale(0%);
	}

	.company-name {
		font-size: var(--text-base);
		font-weight: 600;
		color: var(--text-tertiary);
		transition: color 0.3s ease;
	}

	.logo-item:hover .company-name {
		color: var(--text-secondary);
	}

	@media screen and (max-width: 768px) {
		.logo-strip-container {
			flex-direction: column;
			gap: var(--space-2);
		}

		.logo-strip {
			gap: var(--space-3);
		}

		.logo-item {
			min-width: 100px;
		}

		.company-logo {
			max-height: 32px;
			max-width: 120px;
		}
	}
</style>
