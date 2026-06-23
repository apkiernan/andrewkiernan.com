<script lang="ts">
	import Email from '$lib/img/social/email.svelte';
	import Github from '$lib/img/social/github.svelte';
	import Linkedin from '$lib/img/social/linkedin.svelte';
</script>

<svelte:head>
	<title>Contact | Andrew Kiernan</title>
	<meta
		name="description"
		content="Get in touch with Andrew Kiernan about software engineering, product development, writing, or collaboration opportunities."
	/>
</svelte:head>

<section class="contact-page">
	<h1>Let's Connect</h1>
	<p class="lead">
		I'm always up for thoughtful conversations about product engineering, architecture, and building
		better teams. If you'd like to connect, collaborate, or just chat about what you're working on,
		reach out.
	</p>
	<p class="availability">
		I'm also open to occasional advisory work and select side projects — if you have something
		interesting in mind, I'd love to hear about it.
	</p>

	<div class="contact-cards">
		<a href="mailto:apkiernan@gmail.com" class="contact-card">
			<div class="card-icon">
				<Email />
			</div>
			<div class="card-details">
				<h3>Email</h3>
				<span class="card-value">apkiernan@gmail.com</span>
			</div>
		</a>

		<a
			href="https://github.com/apkiernan"
			target="_blank"
			rel="noopener noreferrer"
			class="contact-card"
		>
			<div class="card-icon">
				<Github />
			</div>
			<div class="card-details">
				<h3>GitHub</h3>
				<span class="card-value">apkiernan</span>
			</div>
		</a>

		<a
			href="https://linkedin.com/in/apkiernan"
			target="_blank"
			rel="noopener noreferrer"
			class="contact-card"
		>
			<div class="card-icon">
				<Linkedin />
			</div>
			<div class="card-details">
				<h3>LinkedIn</h3>
				<span class="card-value">andrewkiernan</span>
			</div>
		</a>
	</div>
</section>

<style>
	.contact-page {
		padding: var(--space-8) 0;
		max-width: 700px;
	}

	.contact-page h1 {
		margin-bottom: var(--space-3);
	}

	.contact-page .lead {
		margin-bottom: var(--space-3);
	}

	.availability {
		font-size: var(--text-base);
		color: var(--text-secondary);
		margin: 0 0 var(--space-8);
	}

	.contact-cards {
		display: flex;
		flex-direction: column;
		gap: var(--space-3);
	}

	.contact-card {
		display: flex;
		align-items: center;
		gap: var(--space-4);
		padding: var(--space-4);
		background: var(--background-secondary);
		border: 1px solid var(--color-neutral-300);
		border-radius: 12px;
		text-decoration: none;
		color: inherit;
		transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
	}

	.contact-card:hover {
		border-color: var(--color-primary-500);
		box-shadow: 0 8px 18px rgba(0, 0, 0, 0.1);
		transform: translateY(-2px);
	}

	.card-icon {
		width: 48px;
		height: 48px;
		flex-shrink: 0;
		display: flex;
		align-items: center;
		justify-content: center;
		background: var(--color-primary-100);
		border-radius: 10px;
		padding: 10px;
	}

	.card-icon :global(svg) {
		width: 100%;
		height: 100%;
		fill: var(--color-primary-500);
	}

	.card-details h3 {
		font-size: var(--text-base);
		font-weight: 600;
		margin: 0 0 4px;
		color: var(--text-color);
	}

	.card-value {
		font-size: var(--text-sm);
		color: var(--text-secondary);
	}

	@media screen and (min-width: 768px) {
		.card-icon {
			width: 56px;
			height: 56px;
		}
	}
</style>
