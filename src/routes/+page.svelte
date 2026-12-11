<script lang="ts">
	import Seo from '#lib/components/Seo/Seo.svelte';
	import type { PageData } from './$types';
	import Image from '#lib/components/Image/Image.svelte';
	import ProjectCard from '#lib/components/ProjectCard/ProjectCard.svelte';

	export let data: PageData;

	const experience: { company: string; role: string; years: string; href?: string }[] = [
		{ company: 'Medely', role: 'Staff Front End Software Engineer', years: '2026–present' },
		{ company: 'Alopex', role: 'Principal Software Engineer', years: '2025–2026' },
		{
			company: 'bindl',
			role: 'Lead Developer (contract)',
			years: '2024–2025',
			href: '/projects/bindl/',
		},
		{ company: 'Klaviyo', role: 'Senior Software Engineer', years: '2024–2025' },
		{ company: 'ConnectRN', role: 'Senior Software Engineer', years: '2022–2024' },
		{ company: 'Swell', role: 'Full Stack Software Engineer', years: '2021' },
		{ company: 'Salsify', role: 'Software Engineer II', years: '2019–2021' },
	];
</script>

<Seo
	title="Andrew Kiernan - Staff Software Engineer"
	description="Andrew Kiernan is a staff software engineer who builds for the web with React, TypeScript, and Go."
/>

<!-- Hero Section -->
<section class="hero-section">
	<div class="hero-content">
		<span class="overline">Staff Software Engineer</span>
		<h1 class="hero-headline">I build things for the web.</h1>
		<p class="hero-subhead lead">
			I like shipping products people use and keeping the systems behind it maintainable. Most of my
			work is in React, React Native, TypeScript, and Go.
		</p>

		<div class="cta-group">
			<a href="/projects/" class="btn btn-primary"> View Projects </a>
			<a href="/contact/" class="btn btn-secondary"> Get in Touch </a>
		</div>
	</div>

	<div class="hero-visual">
		<div class="headshot-wrapper">
			<Image
				alt="Headshot of Andrew Kiernan"
				class="headshot-professional"
				src={data.headshot.url}
				placeholder={data.headshot.blur}
			/>
		</div>
	</div>
</section>

<!-- About Preview -->
<section class="about-preview">
	<h2 class="section-title">A product engineer at heart</h2>
	<p class="lead" style="max-width: 800px; margin: 0 auto;">
		I've spent more than 11 years building production applications at startups and established
		companies. I like messy problems, and I like mentoring the engineers I work with.
	</p>
	<ul class="experience">
		{#each experience as job}
			<li>
				<span class="exp-company">
					{#if job.href}<a href={job.href}>{job.company}</a>{:else}{job.company}{/if}
				</span>
				<span class="exp-role">{job.role}</span>
				<span class="exp-years">{job.years}</span>
			</li>
		{/each}
	</ul>
	<div class="cta-group" style="margin-top: var(--space-4); justify-content: center;">
		<a
			href="https://linkedin.com/in/apkiernan"
			target="_blank"
			rel="noopener noreferrer"
			class="btn btn-ghost"
		>
			More on LinkedIn →
		</a>
	</div>
</section>

<!-- Selected Work -->
<section class="work-section">
	<h2 class="section-title">Selected work</h2>
	<p class="section-subtitle lead">A few things I've built end to end on my own time.</p>
	<div class="work-grid">
		{#each data.featuredProjects as project}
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
	<div class="cta-group" style="margin-top: var(--space-6); justify-content: center;">
		<a href="/projects/" class="btn btn-secondary">View All Projects</a>
	</div>
</section>

<!-- Final CTA -->
<section class="final-cta">
	<div class="cta-card">
		<h2 style="margin-bottom: var(--space-3);">Want to connect?</h2>
		<p class="lead" style="margin-bottom: var(--space-4);">
			If you're building something interesting or just want to talk shop, I'd love to hear from you.
		</p>
		<a href="/contact/" class="btn btn-primary"> Say Hello </a>
	</div>
</section>

<style>
	/* Hero Section */
	.hero-section {
		display: grid;
		grid-template-columns: 1fr;
		gap: var(--space-6);
		padding: var(--space-8) 0;
		align-items: center;
	}

	.hero-content {
		order: 2;
	}

	.hero-visual {
		order: 1;
		display: flex;
		justify-content: center;
	}

	.hero-headline {
		font-size: var(--text-3xl);
		font-weight: 700;
		line-height: var(--leading-tight);
		letter-spacing: var(--tracking-tight);
		color: var(--text-color);
		margin-bottom: var(--space-3);
	}

	.hero-subhead {
		margin-bottom: var(--space-5);
		max-width: 600px;
	}

	.headshot-wrapper {
		width: 200px;
		height: 200px;
		border-radius: 50%;
		overflow: hidden;
		border: 2px solid var(--color-primary-300);
		box-shadow: 0 0 0 1px var(--color-neutral-300);
	}

	.headshot-wrapper :global(.headshot-professional) {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	.cta-group {
		display: flex;
		flex-direction: column;
		gap: var(--space-3);
		align-items: flex-start;
	}

	/* Section Titles */
	.section-title {
		text-align: center;
		margin-bottom: var(--space-3);
		color: var(--text-color);
	}

	.section-subtitle {
		text-align: center;
		margin: 0 auto var(--space-6);
		max-width: 700px;
		color: var(--text-secondary);
	}

	/* About Preview */
	.about-preview {
		padding: var(--space-12) 0;
		text-align: center;
		background: var(--background-secondary);
		margin-left: calc(-1 * var(--space-4));
		margin-right: calc(-1 * var(--space-4));
		padding-left: var(--space-4);
		padding-right: var(--space-4);
	}

	.experience {
		list-style: none;
		max-width: 560px;
		margin: var(--space-6) auto 0;
		padding: 0;
		text-align: left;
	}

	.experience li {
		display: grid;
		grid-template-columns: 1fr auto;
		column-gap: var(--space-3);
		padding: var(--space-2) 0;
		border-bottom: 1px solid var(--color-neutral-300);
	}

	.exp-company {
		font-weight: 600;
		color: var(--text-color);
	}

	.exp-company a {
		color: var(--link-color);
	}

	.exp-role,
	.exp-years {
		font-size: var(--text-sm);
		color: var(--text-secondary);
	}

	.exp-role {
		grid-column: 1;
	}

	.exp-years {
		grid-column: 2;
		grid-row: 1 / span 2;
		align-self: center;
		font-variant-numeric: tabular-nums;
	}

	/* Selected Work Section */
	.work-section {
		padding: var(--space-12) 0;
	}

	.work-grid {
		display: grid;
		gap: var(--space-6);
		grid-template-columns: 1fr;
	}

	/* Final CTA */
	.final-cta {
		padding: var(--space-12) 0;
	}

	.cta-card {
		background: var(--background-secondary);
		border: 1px solid var(--color-neutral-300);
		border-radius: 12px;
		padding: var(--space-8);
		text-align: center;
		box-shadow: 0 6px 18px rgba(0, 0, 0, 0.08);
	}

	/* Desktop Layout */
	@media screen and (min-width: 768px) {
		.hero-section {
			grid-template-columns: 1fr 300px;
			gap: var(--space-8);
		}

		.hero-content {
			order: 1;
		}

		.hero-visual {
			order: 2;
		}

		.hero-headline {
			font-size: var(--text-4xl);
		}

		.headshot-wrapper {
			width: 280px;
			height: 280px;
		}

		.cta-group {
			flex-direction: row;
		}

		.about-preview {
			margin-left: calc(-1 * var(--space-8));
			margin-right: calc(-1 * var(--space-8));
			padding-left: var(--space-8);
			padding-right: var(--space-8);
		}

		.work-grid {
			grid-template-columns: repeat(2, 1fr);
		}
	}

	@media screen and (min-width: 1024px) {
		.about-preview {
			margin-left: -10vw;
			margin-right: -10vw;
		}
	}
</style>
