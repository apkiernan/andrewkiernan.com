<script lang="ts">
	import { page } from '$app/state';

	type Props = {
		title: string;
		description: string;
		/** Site-relative path to a wide preview image. Falls back to the headshot. */
		image?: string;
	};
	let { title, description, image }: Props = $props();

	// Share previews need absolute URLs, and prerender has no real origin to read.
	const SITE = 'https://andrewkiernan.com';
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<meta property="og:site_name" content="Andrew Kiernan" />
	<meta property="og:type" content="website" />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={SITE + page.url.pathname} />
	<meta property="og:image" content={SITE + (image ?? '/Headshot.jpg')} />
	<meta name="twitter:card" content={image ? 'summary_large_image' : 'summary'} />
</svelte:head>
