import type { CaseStudy } from "$lib/types/consulting";

/**
 * Case studies and project showcases
 * Consulting projects and personal work
 */
export const caseStudies: CaseStudy[] = [
	{
		slug: "bindl",
		title: "Bindl Companion: Social Impact Mobile App",
		client: "Empowerment Command Center",
		description:
			"Cross-platform React Native app connecting individuals with critical resources for self-sufficiency. Deployed to iOS and Android stores.",
		coverImage: "/projects/bindl-cover.png",
		coverImagePlaceholder: "",
		tags: ["React Native", "Mobile", "Social Impact"],
		metrics: [
			{
				value: "2",
				label: "Platforms",
				trend: "neutral",
				context: "iOS and Android native apps",
			},
		],
		readTime: "6 min read",
		published: true,
		featured: true,
		date: "2023-11-15",
	},
	{
		slug: "wedding-website",
		title: "The Kiernan Wedding Website",
		client: "Personal Project",
		description:
			"Custom wedding website built with Go and Templ, featuring a responsive photo gallery, venue information, and static site generation deployed to AWS via Terraform.",
		coverImage: "/projects/wedding-cover.png",
		coverImagePlaceholder: "",
		tags: ["Go", "AWS", "Terraform", "Tailwind CSS"],
		metrics: [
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
		readTime: "5 min read",
		published: true,
		featured: true,
		date: "2024-06-01",
	},
];
