import type { FeaturedProject } from "$lib/types/projects";

/**
 * Hand-picked projects featured in the homepage "Selected Work" section.
 */
export const featuredProjects: FeaturedProject[] = [
	{
		slug: "decktutor",
		title: "DeckTutor",
		description:
			"A Magic: The Gathering platform that unifies collection tracking and deck building, with a chat-based AI deck assistant and a live-frame mobile card scanner. Built with a Go + PostgreSQL API, a SvelteKit web app, and a React Native mobile app.",
		coverImage: "/projects/DeckTutor-Home.png",
		coverImagePlaceholder: "",
		tags: ["Go", "PostgreSQL", "SvelteKit", "React Native", "OCR"],
		highlights: [
			{
				value: "AI",
				label: "Deck Assistant",
				trend: "neutral",
				context: "Chat-based agent that builds and upgrades decks from your collection",
			},
			{
				value: "OCR",
				label: "Card Scanner",
				trend: "neutral",
				context: "Live-frame card recognition on iOS and Android",
			},
		],
		published: true,
		featured: true,
		date: "2026-06-15",
	},
	{
		slug: "wedding-website",
		title: "The Kiernan Wedding Website",
		description:
			"Custom wedding website built with Go and Templ, featuring a responsive photo gallery, venue information, and static site generation deployed to AWS via Terraform.",
		coverImage: "/projects/wedding-cover.png",
		coverImagePlaceholder: "",
		tags: ["Go", "AWS", "Terraform", "Tailwind CSS"],
		highlights: [
			{
				value: "90+",
				label: "Lighthouse Score",
				trend: "up",
				context: "All Lighthouse metrics",
			},
			{
				value: "SSG",
				label: "Architecture",
				trend: "neutral",
				context: "Static site generation with Lambda API",
			},
		],
		published: true,
		featured: true,
		date: "2026-06-01",
	},
];
