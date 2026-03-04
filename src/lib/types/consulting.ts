/**
 * Type definitions for consulting components
 * Centralized interfaces to ensure type safety across components and data files
 */

/**
 * Represents a metric or result measurement
 * Used in case studies and testimonials to highlight quantifiable outcomes
 */
export interface Metric {
	/** The numeric or percentage value (e.g., "7.1%", "+40%", "2.8%") */
	value: string;
	/** Short description of what the metric measures */
	label: string;
	/** Indicates positive, neutral, or negative trend */
	trend?: "up" | "neutral" | "down";
	/** Optional additional context or explanation */
	context?: string;
}

/**
 * Represents a consulting service offering
 * Used in ServiceCard component to display what you offer
 */
export interface Service {
	/** Unique identifier for the service */
	id: string;
	/** Icon identifier (can be component name or emoji) */
	icon: string;
	/** Service title/name */
	title: string;
	/** Brief description of the service */
	description: string;
	/** List of key outcomes or benefits clients can expect */
	outcomes: string[];
	/** Optional custom CTA text (defaults to "Learn More") */
	ctaText?: string;
	/** Optional custom CTA link (defaults to /contact/) */
	ctaHref?: string;
	/** Whether this is a featured service (special styling) */
	featured?: boolean;
}

/**
 * Represents a client testimonial or recommendation
 * Used in Testimonial component for social proof
 */
export interface Testimonial {
	/** Unique identifier */
	id: string;
	/** The testimonial quote text */
	quote: string;
	/** Name of the person giving the testimonial */
	author: string;
	/** Job title of the author */
	role: string;
	/** Company name where author works */
	company: string;
	/** Optional avatar image URL */
	avatar?: string;
	/** Optional blur placeholder for avatar */
	avatarPlaceholder?: string;
	/** Optional star rating (1-5) */
	rating?: number;
	/** Optional project type this testimonial relates to */
	projectType?: string;
	/** Optional specific metrics mentioned in testimonial */
	metrics?: string[];
}

/**
 * Represents a case study or project showcase
 * Used in CaseStudyCard component
 */
export interface CaseStudy {
	/** URL-friendly slug for the case study detail page */
	slug: string;
	/** Project title */
	title: string;
	/** Client or company name */
	client: string;
	/** Brief description/summary of the project */
	description: string;
	/** Cover image URL */
	coverImage: string;
	/** Blur placeholder for cover image */
	coverImagePlaceholder: string;
	/** Technology tags (e.g., ["React", "TypeScript", "Node.js"]) */
	tags: string[];
	/** Key metrics/results from the project */
	metrics: Metric[];
	/** Optional estimated read time (e.g., "5 min read") */
	readTime?: string;
	/** Whether the case study is published and should be shown */
	published: boolean;
	/** Whether this should be featured on homepage */
	featured?: boolean;
	/** Publication date (ISO format) */
	date: string;
}

/**
 * Represents a step in the consulting process
 * Used in ProcessTimeline component
 */
export interface ProcessStep {
	/** Step number (1, 2, 3, 4) */
	number: number;
	/** Step title/name */
	title: string;
	/** Description of what happens in this step */
	description: string;
	/** Optional icon identifier */
	icon?: string;
	/** Optional additional bullet points of details */
	details?: string[];
}

/**
 * Represents a company for the logo strip
 * Used in CompanyLogoStrip component (already exists)
 */
export interface Company {
	/** Company name */
	name: string;
	/** Optional logo image URL */
	logo?: string;
}
