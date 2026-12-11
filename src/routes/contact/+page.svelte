<script lang="ts">
	import Seo from '#lib/components/Seo/Seo.svelte';
	import Email from '#lib/img/social/email.svelte';
	import Github from '#lib/img/social/github.svelte';
	import Linkedin from '#lib/img/social/linkedin.svelte';
</script>

<Seo
	title="Contact | Andrew Kiernan"
	description="Get in touch with Andrew Kiernan about software engineering, product development, writing, or working together."
/>

<section class="contact-page">
	<h1>Let's connect</h1>
	<p class="lead">
		I take on a limited amount of advisory and project work. If you're starting a new product or
		untangling an existing one, I'd like to hear about it.
	</p>

	<ul class="services">
		<li>
			<strong>A first version, built end to end.</strong> Web or mobile, from the data model to the
			deploy. I'm fastest in React, React Native, TypeScript, and Go. I did this for
			<a href="/projects/bindl/">bindl</a>.
		</li>
		<li>
			<strong>Advisory hours.</strong> A second opinion on architecture, a technical plan, or a
			codebase you've inherited.
		</li>
	</ul>

	<p class="next-step">
		Email me a few lines about what you're building and where it stands, and I'll tell you if I'm a
		good fit. If you'd rather just talk shop about product engineering or building teams, that's
		welcome too.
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
				<span class="card-value">apkiernan</span>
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

	.services {
		margin: 0 0 var(--space-3);
		padding-left: var(--space-3);
		font-size: var(--text-base);
		line-height: var(--leading-normal);
		color: var(--text-secondary);
	}

	.services strong {
		color: var(--text-color);
	}

	.services li {
		margin-bottom: var(--space-2);
	}

	.next-step {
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
		.services {
			font-size: var(--text-lg);
		}

		.card-icon {
			width: 56px;
			height: 56px;
		}
	}
</style>
