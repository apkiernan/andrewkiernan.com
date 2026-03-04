import type { Service } from "$lib/types/consulting";

/**
 * Core engineering focus areas
 * Based on Andrew's expertise: React, TypeScript, modern web architecture
 */
export const services: Service[] = [
	{
		id: "react-typescript-development",
		icon: "⚛️",
		title: "React & TypeScript Development",
		description:
			"Building modern, type-safe web applications with React and TypeScript. From greenfield features to legacy migrations, I focus on maintainable, performant code.",
		outcomes: [
			"Reduced bugs through stronger type safety",
			"Faster, safer iteration on product features",
			"Cleaner patterns for long-term maintenance",
			"Quicker onboarding for new engineers",
		],
		ctaHref: "/projects/",
		featured: true,
	},
	{
		id: "performance-optimization",
		icon: "⚡",
		title: "Performance Optimization",
		description:
			"Optimizing React applications for speed and efficiency. I care about lean bundles, better Core Web Vitals, and smoother user experiences.",
		outcomes: [
			"30% reduction in API calls",
			"Improved page load times",
			"Healthier Core Web Vitals scores",
			"More responsive product UX",
		],
		ctaHref: "/projects/",
	},
	{
		id: "architecture-consulting",
		icon: "🏗️",
		title: "Architecture & Technical Strategy",
		description:
			"Designing scalable frontend systems that support product growth. From component architecture to state boundaries, I prioritize decisions teams can live with long term.",
		outcomes: [
			"Reduced technical debt pressure",
			"Better code organization and ownership",
			"Clearer engineering decision-making",
			"More adaptable architecture over time",
		],
		ctaHref: "/projects/",
	},
	{
		id: "team-mentorship",
		icon: "👥",
		title: "Team Leadership & Mentoring",
		description:
			"Helping teams level up through mentorship, code reviews, and shared engineering practices. I enjoy improving workflows that make quality and velocity work together.",
		outcomes: [
			"Improved code quality",
			"Faster feature delivery",
			"Stronger engineering culture",
			"Lower defect rates in production",
		],
		ctaHref: "/projects/",
	},
];
