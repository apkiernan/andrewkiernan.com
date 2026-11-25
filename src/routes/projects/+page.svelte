<script lang="ts">
	import ProjectCard from '$lib/components/ProjectCard/ProjectCard.svelte';
	import type { PageData } from './$types';

	export let data: PageData;
</script>

<svelte:head>
	<title>Projects | Andrew Kiernan</title>
	<meta
		name="description"
		content="Software projects built by Andrew Kiernan, including a Magic: The Gathering collection tracker, a movie-bracket web app, and a self-hosted comic reader."
	/>
</svelte:head>

<section class="projects-page">
	<header class="page-header">
		<h1>Projects</h1>
		<p class="lead">
			Things I've built end to end, most of them because I wanted to use them myself.
		</p>
	</header>

	<div class="project-grid">
		{#each data.projects as project}
			<ProjectCard
				slug={project.slug}
				title={project.title}
				description={project.description}
				coverImage={project.cover.url}
				coverImagePlaceholder={project.cover.blur}
				tags={project.tags}
			/>
		{/each}
	</div>
</section>

<style>
	.projects-page {
		padding: var(--space-6) 0;
		display: flex;
		flex-direction: column;
		gap: var(--space-8);
	}

	.page-header h1 {
		margin-bottom: var(--space-2);
	}

	.page-header .lead {
		margin: 0;
		max-width: 640px;
	}

	.project-grid {
		display: grid;
		gap: var(--space-6);
		grid-template-columns: 1fr;
	}

	@media screen and (min-width: 768px) {
		.project-grid {
			grid-template-columns: repeat(2, 1fr);
		}
	}
</style>
