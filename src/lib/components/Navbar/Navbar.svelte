<script lang="ts">
	import Switch from './ThemeSwitcher.svelte';
	import { page } from '$app/stores';
	import { theme } from '$lib/theme/themeStore';

	import Logo from '../Icons/Logo.svelte';
	import LogoInverted from '../Icons/LogoInverted.svelte';

	let menuOpen = false;

	function toggleMenu() {
		menuOpen = !menuOpen;
	}

	function closeMenu() {
		menuOpen = false;
	}
</script>

<nav class="nav">
	<div class="nav-brand">
		<a class="brand-link" href="/" aria-label="my logo">
			{#if $theme === 'light'}
				<Logo />
			{:else}
				<LogoInverted />
			{/if}
		</a>
	</div>
	<div class="site-theme-toggle">
		<Switch />
	</div>

	<!-- Desktop nav -->
	<div class="nav-links desktop-nav">
		<a class="nav-link" class:active={$page.url.pathname.startsWith('/blog')} href="/blog">
			Blog
		</a>
		<a class="nav-link" class:active={$page.url.pathname.startsWith('/projects')} href="/projects">
			Projects
		</a>
		<a class="nav-link" class:active={$page.url.pathname.startsWith('/resume')} href="/resume">
			Resume
		</a>
		<a class="nav-link" class:active={$page.url.pathname.startsWith('/contact')} href="/contact">
			Contact
		</a>
		<a href="/contact" class="btn btn-primary nav-cta"> Get in Touch </a>
	</div>

	<!-- Mobile hamburger -->
	<button
		class="hamburger"
		class:open={menuOpen}
		on:click={toggleMenu}
		aria-label="Toggle navigation menu"
		aria-expanded={menuOpen}
	>
		<span class="hamburger-line"></span>
		<span class="hamburger-line"></span>
		<span class="hamburger-line"></span>
	</button>
</nav>

<!-- Mobile menu overlay -->
{#if menuOpen}
	<div class="mobile-overlay" on:click={closeMenu} on:keydown={closeMenu} role="presentation"></div>
	<div class="mobile-menu" role="navigation">
		<a
			class="mobile-link"
			class:active={$page.url.pathname.startsWith('/blog')}
			href="/blog"
			on:click={closeMenu}
		>
			Blog
		</a>
		<a
			class="mobile-link"
			class:active={$page.url.pathname.startsWith('/projects')}
			href="/projects"
			on:click={closeMenu}
		>
			Projects
		</a>
		<a
			class="mobile-link"
			class:active={$page.url.pathname.startsWith('/resume')}
			href="/resume"
			on:click={closeMenu}
		>
			Resume
		</a>
		<a
			class="mobile-link"
			class:active={$page.url.pathname.startsWith('/contact')}
			href="/contact"
			on:click={closeMenu}
		>
			Contact
		</a>
		<a href="/contact" class="btn btn-primary mobile-cta" on:click={closeMenu}> Get in Touch </a>
	</div>
{/if}

<style>
	.nav {
		align-items: center;
		display: flex;
		height: 3rem;
		justify-content: space-between;
	}

	.nav-brand {
		display: flex;
		height: 100%;
	}

	.site-theme-toggle {
		flex: 1;
	}

	.brand-link {
		display: flex;
		height: 100%;
		padding: 0.5rem;
		max-width: 5rem;
	}

	.brand-link :global(.logo) {
		height: 100%;
		width: auto;
	}

	/* Desktop nav */
	.desktop-nav {
		display: none;
		align-items: center;
		gap: 0.5rem;
	}

	.nav-link {
		text-decoration: none;
		font-size: 0.875rem;
		border-bottom: 0.3rem solid transparent;
		color: var(--text-color);
		padding: 1rem;
		padding-bottom: 0.4rem;
	}

	.nav-link.active {
		border-bottom-color: var(--primary-color);
	}

	.nav-cta {
		margin-left: 0.5rem;
		padding: 0.75rem 1.5rem;
		font-size: 0.875rem;
		border-bottom: none;
	}

	/* Hamburger button */
	.hamburger {
		display: flex;
		flex-direction: column;
		justify-content: center;
		gap: 5px;
		width: 40px;
		height: 40px;
		padding: 8px;
		background: none;
		border: none;
		cursor: pointer;
		z-index: 110;
	}

	.hamburger-line {
		display: block;
		width: 100%;
		height: 2px;
		background: var(--text-color);
		border-radius: 2px;
		transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
		transform-origin: center;
	}

	.hamburger.open .hamburger-line:nth-child(1) {
		transform: translateY(7px) rotate(45deg);
	}

	.hamburger.open .hamburger-line:nth-child(2) {
		opacity: 0;
	}

	.hamburger.open .hamburger-line:nth-child(3) {
		transform: translateY(-7px) rotate(-45deg);
	}

	/* Mobile overlay */
	.mobile-overlay {
		position: fixed;
		inset: 0;
		background: rgba(0, 0, 0, 0.4);
		z-index: 99;
	}

	/* Mobile menu */
	.mobile-menu {
		position: fixed;
		top: 0;
		right: 0;
		width: 280px;
		height: 100vh;
		background: var(--background-color);
		border-left: 1px solid var(--color-neutral-300);
		padding: var(--space-8) var(--space-4);
		display: flex;
		flex-direction: column;
		gap: var(--space-1);
		z-index: 100;
		box-shadow: -4px 0 24px rgba(0, 0, 0, 0.12);
	}

	.mobile-link {
		display: block;
		padding: var(--space-2) var(--space-3);
		font-size: var(--text-lg);
		font-weight: 500;
		color: var(--text-color);
		text-decoration: none;
		border-radius: 8px;
		transition: background 0.2s ease;
	}

	.mobile-link:hover {
		background: var(--color-neutral-100);
	}

	.mobile-link.active {
		color: var(--color-primary-500);
		background: var(--color-primary-100);
	}

	.mobile-cta {
		margin-top: var(--space-3);
		text-align: center;
	}

	/* Desktop breakpoint */
	@media screen and (min-width: 768px) {
		.nav {
			height: 5rem;
			padding: 0 4rem;
		}

		.desktop-nav {
			display: flex;
			gap: 1rem;
		}

		.nav-link {
			font-size: 1.125rem;
		}

		.nav-cta {
			font-size: 1rem;
			padding: 0.875rem 1.75rem;
		}

		.hamburger {
			display: none;
		}
	}
</style>
