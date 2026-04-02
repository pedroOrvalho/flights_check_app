import type { Config } from "tailwindcss";

const config: Config = {
	darkMode: "class",
	content: [
		"./app/**/*.{js,ts,jsx,tsx,mdx}",
		"./packages/**/*.{js,ts,jsx,tsx,mdx}",
		"./lib/**/*.{js,ts,jsx,tsx,mdx}",
	],
	theme: {
		extend: {
			colors: {
				background: "var(--background)",
				foreground: "var(--foreground)",
				card: "var(--surface)",
				"card-foreground": "var(--foreground)",
				popover: "var(--surface)",
				"popover-foreground": "var(--foreground)",
				surface: "var(--surface)",
				"surface-subtle": "var(--surface-subtle)",
				muted: "var(--surface-subtle)",
				"muted-foreground": "var(--muted-foreground)",
				border: "var(--border)",
				input: "var(--input)",
				primary: "var(--primary)",
				"primary-hover": "var(--primary-hover)",
				"primary-foreground": "var(--primary-foreground)",
				accent: "var(--accent)",
				"accent-foreground": "var(--accent-foreground)",
				ring: "var(--ring)",
				destructive: "var(--destructive)",
				"destructive-foreground": "var(--destructive-foreground)",
				secondary: "var(--surface-subtle)",
				"secondary-foreground": "var(--foreground)",
			},
		},
	},
};

export default config;
