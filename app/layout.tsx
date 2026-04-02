import { ModeToggle } from "@/packages/ui/ModeToggle";
import { ThemeProvider } from "@/packages/ui/ThemeProvider";
import type { Metadata } from "next";
import Link from "next/link";
import { PlaneTakeoff } from "lucide-react";
import "./globals.css";

export const metadata: Metadata = {
	title: "FlightCheck",
	description:
		"Live Swedavia flight, airport, and security wait-time information in one polished travel dashboard.",
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html
			lang="en"
			suppressHydrationWarning
			data-scroll-behavior="smooth"
			className="h-full antialiased"
		>
			<body className="min-h-screen bg-background text-foreground">
				<ThemeProvider
					attribute="class"
					defaultTheme="system"
					enableSystem
					disableTransitionOnChange
				>
					<div className="relative flex min-h-screen flex-col">
						<header className="sticky top-0 z-40 border-b border-border bg-[color-mix(in_srgb,var(--background)_86%,transparent)] backdrop-blur-xl">
							<div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
								<div className="flex items-center gap-4">
									<Link
										href="/"
										className="inline-flex items-center gap-3 text-sm font-semibold tracking-[0.18em] text-muted-foreground uppercase transition hover:text-foreground"
									>
										<span className="flex size-10 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-soft">
											<PlaneTakeoff className="size-5" />
										</span>
										<span className="flex flex-col leading-none">
											<span className="text-[0.72rem]">Swedavia Data Workspace</span>
											<span className="mt-1 text-base tracking-normal text-foreground">
												FlightCheck
											</span>
										</span>
									</Link>
									<nav className="hidden items-center gap-5 text-sm text-muted-foreground md:flex">
										<Link href="/" className="transition hover:text-foreground">
											Overview
										</Link>
										<Link
											href="/flightsearch"
											className="transition hover:text-foreground"
										>
											Flight Search
										</Link>
									</nav>
								</div>
								<ModeToggle />
							</div>
						</header>

						<main className="mx-auto flex w-full max-w-7xl flex-1 px-4 pb-12 pt-4 sm:px-6 lg:px-8">
							{children}
						</main>
					</div>
				</ThemeProvider>
			</body>
		</html>
	);
}
