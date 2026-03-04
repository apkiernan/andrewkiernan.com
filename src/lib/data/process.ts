import type { ProcessStep } from "$lib/types/consulting";

/**
 * Product engineering workflow
 * 4-step framework for turning ideas into shipped software
 */
export const consultingProcess: ProcessStep[] = [
	{
		number: 1,
		title: "Discovery & Assessment",
		description:
			"Start with the problem, constraints, and user impact. I look at the current codebase and product context to identify what matters most.",
		icon: "🔍",
		details: [
			"Technical stack audit",
			"Problem and user-context review",
			"Code architecture review",
			"Success metrics definition",
		],
	},
	{
		number: 2,
		title: "Strategy & Planning",
		description:
			"Turn findings into a practical plan with clear milestones, tradeoffs, and delivery order. The goal is steady momentum, not over-planning.",
		icon: "📋",
		details: [
			"Architecture design",
			"Implementation roadmap",
			"Risk mitigation strategy",
			"Resource planning",
		],
	},
	{
		number: 3,
		title: "Implementation",
		description:
			"Build in tight feedback loops with strong testing, clear communication, and frequent iteration. I aim to keep velocity high without sacrificing maintainability.",
		icon: "⚙️",
		details: [
			"Agile development cycles",
			"Code reviews & pair programming",
			"Continuous integration",
			"Team mentorship",
		],
	},
	{
		number: 4,
		title: "Delivery & Iteration",
		description:
			"Ship with confidence, document key decisions, and capture learnings for the next cycle. Good delivery sets up the team for faster future improvements.",
		icon: "🚀",
		details: [
			"Performance optimization",
			"Practical documentation",
			"Cross-team handoff support",
			"Post-launch follow-through",
		],
	},
];
