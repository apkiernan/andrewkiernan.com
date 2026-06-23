<script lang="ts">
	import Github from '$lib/img/social/github.svelte';
	import Linkedin from '$lib/img/social/linkedin.svelte';
	import Email from '$lib/img/social/email.svelte';

	const date = new Date().getFullYear();
</script>

<footer>
	<div class="footer-content">
		<div class="footer-top">
			<nav class="footer-nav" aria-label="Footer navigation">
				<a href="/blog/">Blog</a>
				<a href="/projects/">Projects</a>
				<a href="/contact/">Contact</a>
			</nav>

			<div class="footer-social">
				<a
					href="https://github.com/apkiernan"
					target="_blank"
					rel="noopener noreferrer"
					aria-label="GitHub"
				>
					<Github />
				</a>
				<a
					href="https://linkedin.com/in/andrewkiernan"
					target="_blank"
					rel="noopener noreferrer"
					aria-label="LinkedIn"
				>
					<Linkedin />
				</a>
				<a href="mailto:apkiernan@gmail.com" aria-label="Email">
					<Email />
				</a>
			</div>

			<p class="footer-copyright">&copy; Andrew Kiernan {date}</p>
		</div>

		<p class="footer-availability">
			Open to occasional advisory work and select side projects.
		</p>
	</div>
</footer>

<style>
	footer {
		border-top: 1px solid var(--color-neutral-300);
		padding: var(--space-6) var(--space-4);
		margin-top: var(--space-8);
	}

	.footer-content {
		max-width: 1000px;
		margin: 0 auto;
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: var(--space-4);
	}

	.footer-top {
		width: 100%;
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: var(--space-4);
	}

	.footer-availability {
		margin: 0;
		font-size: var(--text-sm);
		color: var(--text-tertiary);
		text-align: center;
	}

	.footer-nav {
		display: flex;
		gap: var(--space-4);
		flex-wrap: wrap;
		justify-content: center;
	}

	.footer-nav a {
		color: var(--text-secondary);
		text-decoration: none;
		font-size: var(--text-sm);
		font-weight: 500;
		transition: color 0.2s ease;
	}

	.footer-nav a:hover {
		color: var(--color-primary-500);
	}

	.footer-social {
		display: flex;
		gap: var(--space-3);
		align-items: center;
	}

	.footer-social a {
		display: flex;
		align-items: center;
		justify-content: center;
		width: 36px;
		height: 36px;
		border-radius: 8px;
		transition: background 0.2s ease;
	}

	.footer-social a:hover {
		background: var(--color-neutral-100);
	}

	.footer-social a :global(svg) {
		width: 20px;
		height: 20px;
		fill: var(--text-tertiary);
		transition: fill 0.2s ease;
	}

	.footer-social a:hover :global(svg) {
		fill: var(--color-primary-500);
	}

	.footer-copyright {
		font-size: var(--text-sm);
		color: var(--text-tertiary);
		margin: 0;
	}

	@media screen and (min-width: 768px) {
		footer {
			padding: var(--space-6) var(--space-8);
		}

		.footer-top {
			flex-direction: row;
			justify-content: space-between;
		}

		.footer-copyright {
			order: -1;
		}
	}
</style>
