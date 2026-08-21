<script lang="ts">
	import { onMount } from 'svelte';

	type Props = {
		src: string;
		alt: string;
		placeholder: string;
		class: string;
	};
	let { src, alt, placeholder, class: klass }: Props = $props();

	let actualSrc = $derived(placeholder);
	let img = $state<HTMLImageElement>();

	onMount(() => {
		const fullSize = new Image();

		fullSize.src = src;

		fullSize.onload = () => {
			if (img) {
				actualSrc = src;
			}
		};
	});
</script>

<img
	style:filter={actualSrc === placeholder ? 'blur(20px)' : undefined}
	class={klass}
	src={actualSrc}
	bind:this={img}
	{alt}
/>

<style>
	img {
		transition: filter 0.2s ease-in;
	}
</style>
