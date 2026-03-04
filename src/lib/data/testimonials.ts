import type { Testimonial } from "$lib/types/consulting";

/**
 * Client testimonials and recommendations
 * TODO: Replace with real testimonials from colleagues/clients
 */
export const testimonials: Testimonial[] = [
	{
		id: "placeholder-1",
		quote:
			"Andrew's expertise in React and TypeScript transformed our development process. His attention to detail and focus on measurable outcomes made a huge difference in our product quality.",
		author: "Sarah Chen",
		role: "VP of Engineering",
		company: "Tech Startup",
		rating: 5,
		projectType: "React Migration",
	},
	{
		id: "placeholder-2",
		quote:
			"Working with Andrew was a game-changer. He not only delivered exceptional code but also mentored our team on best practices. The performance improvements we saw were remarkable.",
		author: "Michael Rodriguez",
		role: "CTO",
		company: "SaaS Company",
		rating: 5,
		projectType: "Performance Optimization",
		metrics: ["40% faster load times", "30% reduction in API calls"],
	},
];

/**
 * TODO: Request testimonials from:
 * - Klaviyo colleagues/manager
 * - ConnectRN team members
 * - Salsify collaborators
 * - BondLink connections
 * - Any freelance clients
 *
 * When requesting, ask for:
 * - Specific results/metrics if possible
 * - What problem you helped solve
 * - Professional photo for avatar
 */
