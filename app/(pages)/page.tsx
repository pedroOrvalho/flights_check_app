import Link from "next/link";
import {
	ArrowRight,
	Clock3,
	MapPinned,
	PlaneLanding,
	PlaneTakeoff,
	ShieldCheck,
} from "lucide-react";
import {
	getTodayInStockholm,
	SWEDAVIA_AIRPORTS,
	SWEDAVIA_DEFAULT_AIRPORT,
} from "@/lib/swedavia";

export default function Home() {
	const defaultDate = getTodayInStockholm();

	return (
		<div className="flex w-full flex-col gap-10 pb-6">
			<section className="relative overflow-hidden rounded-[2rem] border border-[var(--border)] bg-[color-mix(in_srgb,var(--surface)_80%,transparent)] shadow-[var(--shadow-strong)]">
				<div className="grid-fade absolute inset-0 opacity-70" />
				<div className="absolute -left-16 top-10 h-56 w-56 rounded-full bg-[color-mix(in_srgb,var(--accent)_18%,transparent)] blur-3xl" />
				<div className="absolute -right-10 top-0 h-72 w-72 rounded-full bg-[color-mix(in_srgb,var(--primary)_24%,transparent)] blur-3xl" />
				<div className="absolute bottom-0 left-1/2 h-40 w-[55%] -translate-x-1/2 rounded-full bg-[color-mix(in_srgb,var(--primary)_14%,transparent)] blur-3xl" />

				<div className="relative grid min-h-[calc(100svh-10rem)] gap-10 px-6 py-10 sm:px-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(320px,0.95fr)] lg:px-14 lg:py-14">
					<div className="flex max-w-2xl flex-col justify-center">
						<p className="text-sm font-semibold tracking-[0.28em] text-[var(--muted-foreground)] uppercase">
							Live travel intelligence for Sweden
						</p>
						<h1 className="mt-5 max-w-xl text-5xl font-semibold tracking-tight text-balance text-[var(--foreground)] sm:text-6xl">
							One clear view for flights, airport services, and security queues.
						</h1>
						<p className="mt-6 max-w-xl text-lg leading-8 text-[var(--muted-foreground)]">
							FlightCheck turns Swedavia&apos;s live public APIs into a faster way to plan
							departures, watch arrivals, compare airport options, and see the wait before
							you leave for the terminal.
						</p>

						<div className="mt-8 flex flex-col gap-4 sm:flex-row">
							<Link
								href={`/flightsearch?airport=${SWEDAVIA_DEFAULT_AIRPORT}&direction=departures&date=${defaultDate}`}
								className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--primary)] px-6 py-3 text-base font-semibold text-[var(--primary-foreground)] shadow-[var(--shadow-soft)] hover:bg-[var(--primary-hover)]"
							>
								Open the live search
								<ArrowRight className="size-4" />
							</Link>
							<Link
								href="#capabilities"
								className="inline-flex items-center justify-center rounded-full border border-[var(--border)] bg-[color-mix(in_srgb,var(--surface)_72%,transparent)] px-6 py-3 text-base font-semibold text-[var(--foreground)] hover:bg-[var(--surface-muted)]"
							>
								See what&apos;s included
							</Link>
						</div>

						<div className="mt-10 grid gap-4 sm:grid-cols-3">
							<div className="rounded-[1.25rem] border border-[var(--border)] bg-[color-mix(in_srgb,var(--surface)_76%,transparent)] p-4">
								<p className="text-sm text-[var(--muted-foreground)]">Coverage</p>
								<p className="mt-2 text-2xl font-semibold text-[var(--foreground)]">10 airports</p>
							</div>
							<div className="rounded-[1.25rem] border border-[var(--border)] bg-[color-mix(in_srgb,var(--surface)_76%,transparent)] p-4">
								<p className="text-sm text-[var(--muted-foreground)]">Security insight</p>
								<p className="mt-2 text-2xl font-semibold text-[var(--foreground)]">Live wait times</p>
							</div>
							<div className="rounded-[1.25rem] border border-[var(--border)] bg-[color-mix(in_srgb,var(--surface)_76%,transparent)] p-4">
								<p className="text-sm text-[var(--muted-foreground)]">Airport extras</p>
								<p className="mt-2 text-2xl font-semibold text-[var(--foreground)]">Parking + terminal guide</p>
							</div>
						</div>
					</div>

					<div className="relative flex min-h-[420px] items-center justify-center overflow-hidden rounded-[2rem] border border-[var(--border)] bg-[linear-gradient(180deg,color-mix(in_srgb,var(--surface)_84%,transparent),color-mix(in_srgb,var(--surface-muted)_72%,transparent))] px-6 py-8">
						<div className="absolute inset-0">
							<div className="route-line absolute left-[12%] top-[18%] h-px w-[48%] rotate-6" />
							<div className="route-line absolute left-[35%] top-[56%] h-px w-[42%] -rotate-12" />
							<div className="route-line absolute left-[14%] top-[74%] h-px w-[60%] rotate-[14deg]" />
							<div className="absolute left-[14%] top-[16%] size-3 rounded-full bg-[var(--accent)] shadow-[0_0_0_10px_color-mix(in_srgb,var(--accent)_12%,transparent)]" />
							<div className="absolute left-[61%] top-[22%] size-3 rounded-full bg-[var(--primary)] shadow-[0_0_0_10px_color-mix(in_srgb,var(--primary)_12%,transparent)]" />
							<div className="absolute left-[37%] top-[54%] size-3 rounded-full bg-[var(--primary)] shadow-[0_0_0_10px_color-mix(in_srgb,var(--primary)_12%,transparent)]" />
							<div className="absolute left-[70%] top-[44%] size-3 rounded-full bg-[var(--accent)] shadow-[0_0_0_10px_color-mix(in_srgb,var(--accent)_12%,transparent)]" />
							<div className="absolute left-[26%] top-[76%] size-3 rounded-full bg-[var(--primary)] shadow-[0_0_0_10px_color-mix(in_srgb,var(--primary)_12%,transparent)]" />
						</div>

						<div className="relative flex h-full w-full flex-col justify-between">
							<div className="flex items-center justify-between">
								<p className="text-sm font-medium text-[var(--muted-foreground)]">
									Swedavia-backed search workspace
								</p>
								<div className="rounded-full border border-[var(--border)] bg-[color-mix(in_srgb,var(--surface)_72%,transparent)] px-4 py-2 text-sm font-semibold text-[var(--foreground)]">
									Updated live
								</div>
							</div>

							<div className="space-y-5">
								<div className="inline-flex items-center gap-3 rounded-full border border-[var(--border)] bg-[color-mix(in_srgb,var(--surface)_80%,transparent)] px-5 py-3 shadow-[var(--shadow-soft)]">
									<PlaneTakeoff className="size-5 text-[var(--primary)]" />
									<div>
										<p className="text-xs uppercase tracking-[0.24em] text-[var(--muted-foreground)]">
											Departure board
										</p>
										<p className="text-base font-semibold">Track gates, status, and check-in.</p>
									</div>
								</div>
								<div className="ml-auto inline-flex items-center gap-3 rounded-full border border-[var(--border)] bg-[color-mix(in_srgb,var(--surface)_80%,transparent)] px-5 py-3 shadow-[var(--shadow-soft)]">
									<ShieldCheck className="size-5 text-[var(--accent)]" />
									<div>
										<p className="text-xs uppercase tracking-[0.24em] text-[var(--muted-foreground)]">
											Security view
										</p>
										<p className="text-base font-semibold">See checkpoint pressure before you go.</p>
									</div>
								</div>
								<div className="inline-flex items-center gap-3 rounded-full border border-[var(--border)] bg-[color-mix(in_srgb,var(--surface)_80%,transparent)] px-5 py-3 shadow-[var(--shadow-soft)]">
									<MapPinned className="size-5 text-[var(--primary)]" />
									<div>
										<p className="text-xs uppercase tracking-[0.24em] text-[var(--muted-foreground)]">
											Airport explorer
										</p>
										<p className="text-base font-semibold">Parking, airlines, shops, and services.</p>
									</div>
								</div>
							</div>

							<div className="grid gap-3 sm:grid-cols-2">
								{SWEDAVIA_AIRPORTS.slice(0, 6).map((airport) => (
									<div
										key={airport.IATA}
										className="rounded-[1.15rem] border border-[var(--border)] bg-[color-mix(in_srgb,var(--surface)_74%,transparent)] px-4 py-3"
									>
										<p className="text-xs font-semibold tracking-[0.22em] text-[var(--muted-foreground)] uppercase">
											{airport.IATA}
										</p>
										<p className="mt-2 text-sm font-medium text-[var(--foreground)]">
											{airport.DisplayName || airport.Name}
										</p>
									</div>
								))}
							</div>
						</div>
					</div>
				</div>
			</section>

			<section
				id="capabilities"
				className="grid gap-6 rounded-[2rem] border border-[var(--border)] bg-[color-mix(in_srgb,var(--surface)_76%,transparent)] px-6 py-8 shadow-[var(--shadow-soft)] lg:grid-cols-[0.92fr_1.08fr] lg:px-10"
			>
				<div>
					<p className="text-sm font-semibold tracking-[0.24em] text-[var(--muted-foreground)] uppercase">
						What the search page does
					</p>
					<h2 className="mt-4 max-w-lg text-3xl font-semibold tracking-tight text-[var(--foreground)]">
						A single place to search flights and understand the airport around them.
					</h2>
					<p className="mt-4 max-w-xl text-base leading-7 text-[var(--muted-foreground)]">
						Instead of jumping between airline sites, airport pages, and queue screens, the
						search page combines the most useful Swedavia resources into one decision surface.
					</p>
				</div>
				<div className="grid gap-5 md:grid-cols-2">
					<div className="rounded-[1.4rem] border border-[var(--border)] bg-[color-mix(in_srgb,var(--surface)_82%,transparent)] p-5">
						<PlaneLanding className="size-5 text-[var(--primary)]" />
						<h3 className="mt-4 text-lg font-semibold">Arrivals and departures</h3>
						<p className="mt-2 text-sm leading-6 text-[var(--muted-foreground)]">
							Search by airport and date, then filter by flight number or route to focus on
							the flights that matter.
						</p>
					</div>
					<div className="rounded-[1.4rem] border border-[var(--border)] bg-[color-mix(in_srgb,var(--surface)_82%,transparent)] p-5">
						<Clock3 className="size-5 text-[var(--accent)]" />
						<h3 className="mt-4 text-lg font-semibold">Wait-time awareness</h3>
						<p className="mt-2 text-sm leading-6 text-[var(--muted-foreground)]">
							View airport-wide security checkpoints or narrow the result to the queues most
							relevant to a specific flight.
						</p>
					</div>
					<div className="rounded-[1.4rem] border border-[var(--border)] bg-[color-mix(in_srgb,var(--surface)_82%,transparent)] p-5">
						<MapPinned className="size-5 text-[var(--primary)]" />
						<h3 className="mt-4 text-lg font-semibold">Airport context</h3>
						<p className="mt-2 text-sm leading-6 text-[var(--muted-foreground)]">
							Explore destinations, operating airlines, parking availability, and terminal
							services without leaving the page.
						</p>
					</div>
					<div className="rounded-[1.4rem] border border-[var(--border)] bg-[color-mix(in_srgb,var(--surface)_82%,transparent)] p-5">
						<ShieldCheck className="size-5 text-[var(--accent)]" />
						<h3 className="mt-4 text-lg font-semibold">Clean dark and light modes</h3>
						<p className="mt-2 text-sm leading-6 text-[var(--muted-foreground)]">
							The interface keeps the same hierarchy and contrast in both themes, so it feels
							finished instead of inverted.
						</p>
					</div>
				</div>
			</section>

			<section className="rounded-[2rem] border border-[var(--border)] bg-[linear-gradient(135deg,color-mix(in_srgb,var(--surface)_84%,transparent),color-mix(in_srgb,var(--surface-muted)_76%,transparent))] px-6 py-8 shadow-[var(--shadow-soft)] sm:px-10 sm:py-10">
				<div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
					<div>
						<p className="text-sm font-semibold tracking-[0.24em] text-[var(--muted-foreground)] uppercase">
							Ready to continue?
						</p>
						<h2 className="mt-4 max-w-2xl text-3xl font-semibold tracking-tight text-[var(--foreground)]">
							Start with a live Swedavia airport and shape the search around the trip you need.
						</h2>
					</div>
					<Link
						href={`/flightsearch?airport=${SWEDAVIA_DEFAULT_AIRPORT}&direction=departures&date=${defaultDate}`}
						className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--foreground)] px-6 py-3 text-base font-semibold text-[var(--background)] hover:translate-x-0.5"
					>
						Go to flight search
						<ArrowRight className="size-4" />
					</Link>
				</div>
			</section>
		</div>
	);
}
