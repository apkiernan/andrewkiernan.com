/**
 * Type definitions for the homepage "Selected Work" section.
 */

/**
 * A single project highlight (e.g. "90+" / "Lighthouse Score").
 * Used to surface a couple of notable, factual details about a project.
 */
export interface Highlight {
	/** The value (e.g. "90+", "SSG"). */
	value: string;
	/** Short label describing the value. */
	label: string;
	/** Indicates a positive, neutral, or negative trend. */
	trend?: "up" | "neutral" | "down";
	/** Optional additional context. */
	context?: string;
}

/**
 * A project featured on the homepage.
 */
export interface FeaturedProject {
	/** URL-friendly slug. */
	slug: string;
	/** Project title. */
	title: string;
	/** Brief description/summary of the project. */
	description: string;
	/** Cover image URL. */
	coverImage: string;
	/** Blur placeholder for the cover image. */
	coverImagePlaceholder: string;
	/** Technology tags (e.g. ["Go", "AWS"]). */
	tags: string[];
	/** A few notable highlights about the project. */
	highlights?: Highlight[];
	/** Whether the project is published and should be shown. */
	published: boolean;
	/** Whether this should be featured on the homepage. */
	featured?: boolean;
	/** Publication date (ISO format). */
	date: string;
}
