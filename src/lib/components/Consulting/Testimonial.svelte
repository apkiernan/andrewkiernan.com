<script lang="ts">
	/**
	 * Testimonial Component
	 * Displays client testimonials with attribution and optional avatar
	 */
	import Image from '$lib/components/Image/Image.svelte';

	type Props = {
		quote: string;
		author: string;
		role: string;
		company: string;
		avatar: string | null;
		avatarPlaceholder: string | null;
		rating: number;
		variant: 'card' | 'inline';
	};

	let {
		quote,

		author,
		role,
		company,
		avatar,
		avatarPlaceholder,
		rating,
		variant
	}: Props = $props();
	// Get first letter of author name for placeholder
	let authorInitial = $derived(author.charAt(0).toUpperCase());
</script>

<blockquote
	class="testimonial"
	class:variant-card={variant === 'card'}
	class:variant-inline={variant === 'inline'}
>
	{#if rating > 0}
		<div class="rating" aria-label="{rating} out of 5 stars">
			{#each [0, 1, 2, 3, 4] as star}
				<svg
					class="star"
					class:filled={star < rating}
					width="16"
					height="16"
					viewBox="0 0 16 16"
					aria-hidden="true"
				>
					<path
						d="M8 1L10 6L15 6L11 9L13 14L8 11L3 14L5 9L1 6L6 6Z"
						fill={star < rating ? 'currentColor' : 'none'}
						stroke="currentColor"
						stroke-width="1"
					/>
				</svg>
			{/each}
		</div>
	{/if}

	<p class="quote">"{quote}"</p>

	<footer class="testimonial-footer">
		{#if avatar && avatarPlaceholder}
			<div class="avatar-wrapper">
				<Image src={avatar} placeholder={avatarPlaceholder} alt={author} class="avatar" />
			</div>
		{:else}
			<div class="avatar-placeholder" aria-hidden="true">
				{authorInitial}
			</div>
		{/if}

		<div class="author-info">
			<cite class="author-name">{author}</cite>
			<p class="author-title">{role} at {company}</p>
		</div>
	</footer>
</blockquote>

<style>
	.testimonial {
		display: flex;
		flex-direction: column;
		gap: var(--space-3);
		margin: 0;
	}

	.variant-card {
		background: var(--background-secondary);
		border: 1px solid var(--color-neutral-300);
		border-radius: 12px;
		padding: var(--space-5);
		box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
		transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
	}

	.variant-card:hover {
		box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
	}

	.variant-inline {
		border-left: 4px solid var(--color-accent-500);
		padding-left: var(--space-4);
	}

	.rating {
		display: flex;
		gap: 4px;
		margin-bottom: var(--space-1);
	}

	.star {
		color: var(--color-accent-500);
	}

	.star.filled {
		fill: var(--color-accent-500);
	}

	.quote {
		font-size: var(--text-lg);
		line-height: var(--leading-relaxed);
		color: var(--text-color);
		margin: 0;
	}

	.testimonial-footer {
		display: flex;
		align-items: center;
		gap: var(--space-3);
		margin-top: var(--space-2);
	}

	.avatar-wrapper {
		width: 48px;
		height: 48px;
		border-radius: 50%;
		overflow: hidden;
		flex-shrink: 0;
		border: 2px solid var(--color-neutral-300);
	}

	.avatar-wrapper :global(.avatar) {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	.avatar-placeholder {
		width: 48px;
		height: 48px;
		border-radius: 50%;
		background: var(--color-accent-500);
		color: white;
		display: flex;
		align-items: center;
		justify-content: center;
		font-weight: 600;
		font-size: var(--text-lg);
		flex-shrink: 0;
	}

	.author-info {
		display: flex;
		flex-direction: column;
		gap: 4px;
		min-width: 0;
	}

	.author-name {
		font-style: normal;
		font-weight: 600;
		font-size: var(--text-base);
		color: var(--text-color);
	}

	.author-title {
		font-size: var(--text-sm);
		color: var(--text-tertiary);
		margin: 0;
		line-height: 1.4;
	}

	@media screen and (max-width: 768px) {
		.variant-card {
			padding: var(--space-4);
		}

		.quote {
			font-size: var(--text-base);
		}

		.avatar-wrapper,
		.avatar-placeholder {
			width: 40px;
			height: 40px;
		}

		.avatar-placeholder {
			font-size: var(--text-base);
		}
	}
</style>
