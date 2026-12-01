import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, fontProviders } from "astro/config";

/** The custom domain GitHub Pages serves this repo on. Canonical URLs and the sitemap are built from it. */
const site = "https://richard.kenigs.dev";

/** Dev server needs relaxed CSP so Vite HMR (eval/WS) keeps working. */
const isDev = process.env.NODE_ENV !== "production";
const contentSecurityPolicy = isDev
	? "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https: blob:; font-src 'self' data:; connect-src 'self' ws: wss:;"
	: "default-src 'self'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'; img-src 'self' data: https:; font-src 'self' data:; style-src 'self' 'unsafe-inline'; script-src 'self' 'unsafe-inline'; upgrade-insecure-requests;";

const securityHeaders = {
	"Content-Security-Policy": contentSecurityPolicy,
	"Cross-Origin-Opener-Policy": "same-origin",
	"X-Content-Type-Options": "nosniff",
	"Referrer-Policy": "strict-origin-when-cross-origin",
	"Permissions-Policy": "geolocation=(), microphone=(), camera=(), payment=()",
};

// https://astro.build/config
export default defineConfig({
	site,
	integrations: [sitemap()],
	build: {
		// One small stylesheet: inlining it removes the only render-blocking request.
		inlineStylesheets: "always",
	},
	// Astro generates metric-matched fallback faces, so the swap to the web font doesn't shift layout.
	fonts: [
		{
			name: "Unbounded",
			cssVariable: "--font-unbounded",
			provider: fontProviders.fontsource(),
			weights: ["200 900"],
			styles: ["normal"],
			subsets: ["latin"],
			fallbacks: ["Arial Black", "Verdana", "sans-serif"],
		},
		{
			name: "Hanken Grotesk",
			cssVariable: "--font-hanken",
			provider: fontProviders.fontsource(),
			weights: ["100 900"],
			styles: ["normal"],
			subsets: ["latin"],
			fallbacks: ["ui-sans-serif", "system-ui", "sans-serif"],
		},
	],
	vite: {
		plugins: [...tailwindcss()],
		server: {
			headers: securityHeaders,
		},
		preview: {
			headers: securityHeaders,
		},
	},
});
