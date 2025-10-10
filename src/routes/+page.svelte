<script lang="ts">
	import type { PageData } from './$types';
	import Image from '$lib/components/Image/Image.svelte';

	export let data: PageData;
</script>

<svelte:head>
	<title>Andrew Kiernan - Senior Software Engineering Consultant</title>
	<meta
		name="description"
		content="Senior Software Engineering Consultant specializing in React, TypeScript, and modern web architecture. Delivering measurable business results for startups and Fortune 500 companies."
	/>
</svelte:head>

<!-- Hero Section -->
<section class="hero-section">
	<div class="hero-content">
		<span class="overline">Senior Software Engineering Consultant</span>
		<h1 class="hero-headline">
			I Build Scalable Web Applications That Drive Measurable Business Growth
		</h1>
		<p class="hero-subhead lead">
			Specialized in React, TypeScript, and modern web architecture. Trusted by venture-backed
			startups and Fortune 500 companies to deliver high-impact engineering solutions.
		</p>

		<div class="cta-group">
			<a href="/contact" class="btn btn-primary"> Schedule Free Consultation </a>
			<a href="/projects" class="btn btn-secondary"> View Case Studies </a>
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

<!-- About Preview -->
<section class="about-preview">
	<h2 class="section-title">Engineering Excellence Meets Business Impact</h2>
	<p class="lead" style="max-width: 800px; margin: 0 auto;">
		With 11+ years of experience building production applications with React and TypeScript,
		I help organizations deliver software that doesn't just work—it drives measurable business outcomes.
		From improving compliance workflows to optimizing performance, I focus on solutions that matter
		to your bottom line.
	</p>
	<div class="cta-group" style="margin-top: var(--space-4); justify-content: center;">
		<a href="/resume" class="btn btn-ghost"> View Full Experience → </a>
	</div>
</section>

<!-- Placeholder: Recent Blog Posts Section -->
<section class="insights-preview">
	<h2 class="section-title">Latest Insights</h2>
	<p class="lead" style="text-align: center; color: var(--text-tertiary);">
		📝 PLACEHOLDER: Add 3 recent blog post cards here
		<br />
		<span style="font-size: var(--text-sm);"
			>Will display recent technical insights and thought leadership articles</span
		>
	</p>
	<div class="cta-group" style="margin-top: var(--space-4);">
		<a href="/blog" class="btn btn-ghost"> View All Articles → </a>
	</div>
</section>

<!-- Final CTA -->
<section class="final-cta">
	<div class="cta-card">
		<h2 style="margin-bottom: var(--space-3);">Ready to Discuss Your Project?</h2>
		<p class="lead" style="margin-bottom: var(--space-4);">
			Let's talk about how I can help you build better software and achieve measurable results.
		</p>
		<a href="/contact" class="btn btn-primary"> Schedule Free 30-Minute Consultation </a>
		<p class="cta-subtext">No commitment required • Response within 24 hours</p>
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
		border: 4px solid var(--color-accent-500);
		box-shadow: 0 8px 24px rgba(114, 159, 227, 0.2);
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
		margin-bottom: var(--space-6);
		color: var(--text-color);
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

	/* Insights Preview */
	.insights-preview {
		padding: var(--space-12) 0;
		text-align: center;
	}

	/* Final CTA */
	.final-cta {
		padding: var(--space-12) 0;
	}

	.cta-card {
		background: var(--background-secondary);
		border: 2px solid var(--color-accent-500);
		border-radius: 12px;
		padding: var(--space-8);
		text-align: center;
		box-shadow: 0 4px 12px rgba(114, 159, 227, 0.15);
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
	}

	@media screen and (min-width: 1024px) {
		.about-preview {
			margin-left: -10vw;
			margin-right: -10vw;
		}
	}
</style>
