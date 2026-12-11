<script lang="ts">
	import '../app.css';
	import Navbar from '#lib/components/Navbar/Navbar.svelte';
	import Footer from '#lib/components/Footer/Footer.svelte';
	import { onDestroy, onMount, type Snippet } from 'svelte';
	import type { PageData } from './$types';
	import { theme } from '#lib/theme/themeStore.ts';
	import type { Unsubscriber } from 'svelte/store';

	let { data, children }: { data: PageData; children: Snippet } = $props();

	let unsub: Unsubscriber;

	onMount(() => {
		if (data.theme) {
			theme.set(data.theme === 'dark' ? 'dark' : 'light');
		} else {
			theme.initFromSystem();
		}

		// Apply initial class
		const initialTheme =
			data.theme === 'dark'
				? 'dark'
				: data.theme === 'light'
					? 'light'
					: window.matchMedia?.('(prefers-color-scheme: dark)').matches
						? 'dark'
						: 'light';
		document.body.classList.add(initialTheme === 'dark' ? 'theme-dark' : 'theme-light');

		unsub = theme.subscribe((t) => {
			if (t === 'light') {
				document.body.classList.remove('theme-dark');
				document.body.classList.add('theme-light');
			} else {
				document.body.classList.remove('theme-light');
				document.body.classList.add('theme-dark');
			}
		});
	});

	onDestroy(() => {
		unsub?.();
	});
</script>

<main>
	<Navbar />
	<div class="content">
		{@render children?.()}
	</div>
	<Footer />
</main>

<style>
	main {
		display: flex;
		flex-direction: column;
		min-height: 100vh;
	}

	.content {
		flex: 1;
		margin: 0 auto;
		width: 100%;
		max-width: 1000px;
		padding: 2rem;
	}
</style>
