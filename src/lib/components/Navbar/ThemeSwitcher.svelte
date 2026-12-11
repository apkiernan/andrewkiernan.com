<script lang="ts">
	import { fly } from 'svelte/transition';
	import { browser } from '$app/env';
	import LightIcon from '#lib/components/Icons/LightModeIcon.svelte';
	import DarkIcon from '#lib/components/Icons/DarkModeIcon.svelte';
	import { theme } from '#lib/theme/themeStore.ts';

	let icon: typeof DarkIcon | typeof LightIcon;
	$: icon = $theme === 'light' ? LightIcon : DarkIcon;

	const DISTANCE = 16;
	$: duration =
		browser && window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 220;
</script>

<label for="site-theme">
	<div class="switch-container">
		{#key $theme}
			<span
				class="icon-wrapper"
				in:fly={{ x: -DISTANCE, duration }}
				out:fly={{ x: DISTANCE, duration }}
			>
				<svelte:component this={icon} />
			</span>
		{/key}
	</div>
	<input
		id="site-theme"
		type="checkbox"
		hidden
		checked={$theme === 'dark'}
		on:change={() => {
			theme.update($theme === 'light' ? 'dark' : 'light');
		}}
	/>
</label>

<style>
	.switch-container {
		align-items: center;
		display: flex;
		height: 3rem;
		overflow: hidden;
		position: relative;
		width: 3rem;
	}

	.icon-wrapper {
		align-items: center;
		display: flex;
		inset: 0;
		justify-content: center;
		position: absolute;
	}

	/* The container stays 3rem as the tap target; the glyph is smaller than the logo. */
	.switch-container :global(svg) {
		height: 1.5rem;
		width: 1.5rem;
		fill: var(--text-color);
	}
</style>
