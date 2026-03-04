<script lang="ts">
	import type { PageData } from './$types';
	import Image from '$lib/components/Image/Image.svelte';
	import ServiceCard from '$lib/components/Consulting/ServiceCard.svelte';
	import CaseStudyCard from '$lib/components/Consulting/CaseStudyCard.svelte';
	import ProcessTimeline from '$lib/components/Consulting/ProcessTimeline.svelte';

	export let data: PageData;
</script>

<svelte:head>
	<title>Andrew Kiernan - Staff Software Engineer</title>
	<meta
		name="description"
		content="Staff Software Engineer focused on React, TypeScript, and product-minded engineering. I build reliable web experiences and share what I learn along the way."
	/>
</svelte:head>

<!-- Hero Section -->
<section class="hero-section">
	<div class="hero-content">
		<span class="overline">Staff Software Engineer</span>
		<h1 class="hero-headline">I Build Product-Focused Web Applications for Teams That Move Fast</h1>
		<p class="hero-subhead lead">
			I specialize in React, TypeScript, and pragmatic architecture. I care about shipping useful
			features, keeping systems maintainable, and helping teams work better together.
		</p>

		<div class="cta-group">
			<a href="/projects" class="btn btn-primary"> View Projects </a>
			<a href="/contact" class="btn btn-secondary"> Get in Touch </a>
		</div>
	</div>

	<div class="hero-visual">
		<div class="headshot-wrapper">
			<Image
				alt="Andrew Kiernan - Professional Headshot"
				class="headshot-professional"
				src={data.headshot.url}
				placeholder={data.headshot.blur}
			/>
		</div>
	</div>
</section>

<!-- Services Overview -->
<section class="services-section">
	<h2 class="section-title">What I Focus On</h2>
	<p class="section-subtitle lead">
		Core areas where I spend most of my time: building product features, improving performance, and
		helping teams raise the quality bar.
	</p>
	<div class="services-grid">
		{#each data.services as service}
			<ServiceCard {...service} />
		{/each}
	</div>
</section>

<!-- About Preview -->
<section class="about-preview">
	<h2 class="section-title">A Product Engineer at Heart</h2>
	<p class="lead" style="max-width: 800px; margin: 0 auto;">
		Over 11+ years, I've built production applications across startups and established companies. I
		like solving messy problems, balancing speed with quality, and mentoring teams toward strong
		engineering habits.
	</p>
	<div class="cta-group" style="margin-top: var(--space-4); justify-content: center;">
		<a href="/resume" class="btn btn-ghost"> View Experience → </a>
	</div>
</section>

<!-- Featured Case Studies -->
<section class="case-studies-section">
	<h2 class="section-title">Recent Projects</h2>
	<p class="section-subtitle lead">
		A few things I've built, from production product work to side projects that sharpen my craft.
	</p>
	<div class="case-studies-grid">
		{#each data.featuredCaseStudies as caseStudy}
			<CaseStudyCard {...caseStudy} />
		{/each}
	</div>
	<div class="cta-group" style="margin-top: var(--space-6); justify-content: center;">
		<a href="/projects/" class="btn btn-secondary">View All Projects</a>
	</div>
</section>

<!-- Process Timeline -->
<section class="process-section">
	<h2 class="section-title">How I Work</h2>
	<p class="section-subtitle lead">
		A simple approach I use to turn ideas into reliable, shippable software.
	</p>
	<div class="process-container">
		<ProcessTimeline steps={data.consultingProcess} />
	</div>
</section>

<!-- Final CTA -->
<section class="final-cta">
	<div class="cta-card">
		<h2 style="margin-bottom: var(--space-3);">Want to Connect?</h2>
		<p class="lead" style="margin-bottom: var(--space-4);">
			If you're building something interesting, I'd love to hear about it.
		</p>
		<a href="/contact" class="btn btn-primary"> Say Hello </a>
		<p class="cta-subtext">Open to thoughtful conversations and collaborations</p>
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

	/* Services Section */
	.services-section {
		padding: var(--space-12) 0;
	}

	.services-grid {
		display: grid;
		gap: var(--space-6);
		grid-template-columns: 1fr;
	}

	/* Case Studies Section */
	.case-studies-section {
		padding: var(--space-12) 0;
	}

	.case-studies-grid {
		display: grid;
		gap: var(--space-6);
		grid-template-columns: 1fr;
	}

	/* Process Section */
	.process-section {
		padding: var(--space-12) 0;
	}

	.process-container {
		max-width: 1200px;
		margin: 0 auto;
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

	.cta-subtext {
		margin-top: var(--space-3);
		font-size: var(--text-sm);
		color: var(--text-tertiary);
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

		.services-grid {
			grid-template-columns: repeat(2, 1fr);
		}

		.case-studies-grid {
			grid-template-columns: repeat(2, 1fr);
		}
	}

	@media screen and (min-width: 1024px) {
		.about-preview {
			margin-left: -10vw;
			margin-right: -10vw;
		}

		.services-grid {
			grid-template-columns: repeat(3, 1fr);
		}
	}
</style>
