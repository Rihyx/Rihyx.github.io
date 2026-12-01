/**
 * Site content. Mirrors Richard Kenigs' CV (no phone number on the page).
 */

/** Index into the four container colours: 1 yellow, 2 orange, 3 teal, 4 blue. */
export type Tone = 1 | 2 | 3 | 4;

export interface ExperienceItem {
	company: string;
	role: string;
	period: string;
	location: string;
	note?: string;
	url?: string;
	tone: Tone;
	current?: boolean;
	/** The one result worth reading first, set large beside the role. */
	figure: { value: string; label: string };
	highlights: string[];
	tags: string[];
}

/** One layer of the stack, listed top (browser) to bottom (infrastructure). */
export interface StackLayer {
	id: string;
	title: string;
	about: string;
	tone: Tone;
	/** The two or three tools named on the hero container. */
	headline: string;
	items: string[];
}

export interface SkillGroup {
	title: string;
	items: string[];
}

export interface EducationItem {
	degree: string;
	school: string;
	period: string;
	url?: string;
}

export const basics = {
	name: "Richard Kenigs",
	initials: "RK",
	headline: "Senior Full-Stack Engineer",
	focus: "Node.js, TypeScript, React/Next.js & AWS",
	email: "rihards.kenigs@gmail.com",
	location: "Hamburg, Germany",
	site: "rihyx.github.io",
	yearsOfExperience: "10+",
	cv: "/Richard_Kenigs_CV.pdf",
	github: "https://github.com/Rihyx",
	linkedin: "https://www.linkedin.com/in/richard-kenigs/",
};

export const tagline =
	"Senior full-stack engineer in Hamburg, shipping production software since 2015: parcel logistics, bank integrations, cross-chain bridges.";

export const summary =
	"I scaled a decentralized storage product to 30k daily users, shipped 20+ PSD2 banking integrations, and automated cross-border logistics. I work in Node.js, TypeScript, React/Next.js, and AWS, and own the whole stack from architecture and infrastructure-as-code through to production.";

export const description =
	"Senior Full-Stack Engineer in Hamburg. 10+ years with Node.js, TypeScript, React/Next.js, and AWS across fintech, logistics, and Web3.";

export const now = {
	role: "Senior Engineer at OpsLayer",
	text: "Leading DataHaven at OpsLayer, a decentralized storage protocol, with a team of 3. It serves 30k daily users and has taken 2 million file uploads.",
	url: "https://datahaven.xyz",
	label: "datahaven.xyz",
};

export const experience: ExperienceItem[] = [
	{
		company: "OpsLayer",
		role: "Senior Full-Stack Engineer",
		period: "Jun 2023 — Present",
		location: "Remote",
		url: "https://opslayer.com",
		tone: 1,
		current: true,
		figure: { value: "30k", label: "daily users on DataHaven" },
		highlights: [
			"Led end-to-end delivery of DataHaven, a decentralized storage protocol, with a team of 3. Scaled it to 30k daily users and 2 million file uploads.",
			"Owned the technical roadmap, turning stakeholder needs into tickets and keeping sprint delivery steady.",
			"Built a cross-chain bridge for Moonbeam with Wormhole and XCM-SDK, moving millions of USD from Ethereum onto Polkadot parachains.",
			"Developed the Moonbeam SDK so projects such as StellaSwap can run cross-parachain asset transfers.",
			"Architected staking and governance modules for Tanssi Network and Moonbeam.",
			"Ran production on AWS with CDK and added Playwright end-to-end tests to cut release regressions.",
		],
		tags: [
			"Next.js",
			"React",
			"TypeScript",
			"tRPC",
			"Mantine",
			"Wagmi",
			"Viem",
			"AWS CDK",
			"Playwright",
		],
	},
	{
		company: "E-FARM",
		role: "Senior Software Engineer",
		period: "Mar 2021 — May 2023",
		location: "Hamburg, Germany",
		url: "https://e-farm.com",
		tone: 2,
		figure: { value: "99.9%", label: "uptime for global machinery operations" },
		highlights: [
			"Built and scaled Node.js microservices with NestJS and Express for global machinery operations, at 99.9% uptime.",
			"Built a PDF service that renders invoice layouts with React and Puppeteer in a headless browser.",
			"Decoupled services with RabbitMQ so traffic spikes were processed asynchronously without losing data.",
			"Owned schemas across service databases with MongoDB and Mongoose.",
			"Automated deploys and tests with Docker and Jest.",
		],
		tags: [
			"Node.js",
			"TypeScript",
			"NestJS",
			"React",
			"RabbitMQ",
			"MongoDB",
			"Docker",
			"Jest",
		],
	},
	{
		company: "Qwist",
		role: "Senior Software Engineer",
		period: "Oct 2019 — Feb 2021",
		location: "Hamburg, Germany",
		url: "https://www.linkedin.com/company/qwist",
		tone: 3,
		figure: { value: "20+", label: "bank APIs integrated under PSD2" },
		highlights: [
			"Integrated 20+ bank APIs under PSD2, including Revolut, Commerzbank, and Erste/Sparkasse.",
			"Designed OAuth2 and JWT authentication for regulated banking portals.",
			"Applied Clean Architecture with InversifyJS on services built with NestJS, Express, and Hapi.",
			"Connected internal services with gRPC and REST.",
			"Covered critical financial paths with Jest, and shipped the services on Docker and Kubernetes with Sentry in production.",
		],
		tags: [
			"Node.js",
			"TypeScript",
			"NestJS",
			"gRPC",
			"OAuth2",
			"Kubernetes",
			"Docker",
			"Jest",
		],
	},
	{
		company: "Hermes BorderGuru",
		role: "Software Engineer",
		period: "Sep 2015 — Sep 2019",
		location: "Hamburg, Germany",
		url: "https://www.hermesworld.com",
		tone: 4,
		figure: { value: "DE–CN", label: "cross-border parcel routes automated" },
		highlights: [
			"Launched a shipping engine that calculated tax and duty and generated documents for cross-border parcels, including routes from Germany to China.",
			"Built a parcel tracking system in Node.js and React used by thousands of customers.",
			"Moved legacy infrastructure to AWS (SQS and SNS) and Nomad, which reduced coupling and production defects.",
		],
		tags: ["Node.js", "Express", "React", "AWS", "Docker", "Nomad"],
	},
];

export const education: EducationItem[] = [
	{
		degree: "Bachelor of Engineering, Computer Science",
		school: "Riga Technical University",
		period: "2010 — 2013",
		url: "https://www.rtu.lv/en",
	},
	{
		degree: "Programming technician, 3rd qualification level",
		school: "Riga State Technical School",
		period: "2001 — 2008",
	},
];

export const stack: StackLayer[] = [
	{
		id: "interface",
		title: "Interface",
		about: "What people see and click.",
		tone: 1,
		headline: "React, Next.js, Tailwind",
		items: [
			"React",
			"Next.js",
			"Server Components",
			"TanStack Query",
			"Tailwind CSS",
			"Mantine",
			"shadcn/ui",
			"Radix UI",
			"Jotai",
			"React Hook Form",
			"Recharts",
		],
	},
	{
		id: "services",
		title: "Services",
		about: "APIs, queues, and business logic.",
		tone: 2,
		headline: "Node.js, TypeScript, NestJS",
		items: [
			"Node.js",
			"TypeScript",
			"NestJS",
			"Express",
			"Hapi",
			"tRPC",
			"REST",
			"gRPC",
			"RabbitMQ",
			"Zod",
		],
	},
	{
		id: "data",
		title: "Data",
		about: "Where state lives.",
		tone: 3,
		headline: "PostgreSQL, MongoDB, DynamoDB",
		items: ["PostgreSQL", "Drizzle", "MongoDB", "Mongoose", "DynamoDB"],
	},
	{
		id: "cloud",
		title: "Cloud",
		about: "How it runs and gets released.",
		tone: 4,
		headline: "AWS CDK, Docker, Kubernetes",
		items: [
			"AWS CDK",
			"Lambda",
			"SQS",
			"SNS",
			"EventBridge",
			"Docker",
			"Kubernetes",
			"CI/CD",
			"Sentry",
		],
	},
];

/** Skills that cut across every layer rather than sitting in one. */
export const crossCutting: SkillGroup[] = [
	{
		title: "Web3",
		items: ["Moonbeam", "Polkadot", "EVM", "Wagmi", "Viem", "Wormhole", "XCM"],
	},
	{
		title: "Auth",
		items: ["OAuth2", "JWT", "Auth0"],
	},
	{
		title: "Testing",
		items: ["Jest", "Vitest", "Playwright", "Mocha"],
	},
];

export const languages: { name: string; level?: string }[] = [
	{ name: "English", level: "Fluent" },
	{ name: "Russian", level: "Native" },
	{ name: "German", level: "B1–B2" },
	{ name: "Latvian" },
];
