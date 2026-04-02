import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import type { SwedaviaAirport, SwedaviaLanguage } from "@/lib/swedavia";
import { createStableKey } from "../utils/FlightSearchPageUtils";

type SearchHeroSectionProps = {
	airport: string;
	direction: "departures" | "arrivals";
	date: string;
	query: string;
	flightId: string;
	lang: string;
	airportOptions: SwedaviaAirport[];
	languageOptions: SwedaviaLanguage[];
	selectedAirportLabel: string;
};

export function SearchHeroSection({
	airport,
	direction,
	date,
	query,
	flightId,
	lang,
	airportOptions,
	languageOptions,
	selectedAirportLabel,
}: SearchHeroSectionProps) {
	return (
		<section className="relative overflow-hidden rounded-[2rem] border border-border bg-[linear-gradient(135deg,color-mix(in_srgb,var(--surface)_86%,transparent),color-mix(in_srgb,var(--surface-muted)_72%,transparent))] px-6 py-8 shadow-strong sm:px-8 lg:px-10">
			<div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,color-mix(in_srgb,var(--primary)_16%,transparent),transparent_28%)]" />
			<div className="relative flex flex-col gap-8">
				<div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
					<div className="max-w-3xl">
						<p className="text-sm font-semibold tracking-[0.24em] text-muted-foreground uppercase">
							Swedavia Flight Search
						</p>
						<h1 className="mt-3 text-4xl font-semibold tracking-tight text-balance text-foreground sm:text-5xl">
							Search a live airport board, then read the airport around it.
						</h1>
						<p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">
							FlightInfo powers the board, WaitTime powers the queue view, and
							AirportInfo adds destinations, airlines, parking, restaurants, shops,
							and services.
						</p>
					</div>
					<Link
						href="/"
						className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-hover"
					>
						Back to overview
						<ArrowRight className="size-4" />
					</Link>
				</div>

				<form className="grid gap-4 rounded-[1.7rem] border border-border bg-surface/80 p-4 shadow-soft md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-[1.1fr_0.95fr_0.78fr_0.9fr_0.9fr_0.7fr_minmax(10rem,auto)] 2xl:items-end">
					<label className="flex flex-col gap-2 text-sm">
						<span className="font-medium text-muted-foreground">Airport</span>
						<select name="airport" defaultValue={airport} className="form-field ring-0">
							{airportOptions.map((item, index) => (
								<option
									key={createStableKey("airport", index, [
										item.IATA,
										item.DisplayName,
										item.Name,
									])}
									value={item.IATA}
								>
									{item.IATA} · {item.DisplayName || item.LocalDisplayName || item.Name}
								</option>
							))}
						</select>
					</label>

					<label className="flex flex-col gap-2 text-sm">
						<span className="font-medium text-muted-foreground">Board type</span>
						<select name="direction" defaultValue={direction} className="form-field">
							<option value="departures">Departures</option>
							<option value="arrivals">Arrivals</option>
						</select>
					</label>

					<label className="flex flex-col gap-2 text-sm">
						<span className="font-medium text-muted-foreground">Date</span>
						<input name="date" type="date" defaultValue={date} className="form-field" />
					</label>

					<label className="flex flex-col gap-2 text-sm">
						<span className="font-medium text-muted-foreground">Route or airline</span>
						<input
							name="query"
							defaultValue={query}
							placeholder="Gothenburg, SAS, GOT..."
							className="form-field"
						/>
					</label>

					<label className="flex flex-col gap-2 text-sm">
						<span className="font-medium text-muted-foreground">Flight number</span>
						<input
							name="flightId"
							defaultValue={flightId}
							placeholder="SK401"
							className="form-field uppercase"
						/>
					</label>

					<label className="flex flex-col gap-2 text-sm">
						<span className="font-medium text-muted-foreground">Language</span>
						<select name="lang" defaultValue={lang} className="form-field">
							{languageOptions.map((item, index) => (
								<option
									key={createStableKey("language", index, [
										item.LangCode,
										item.Name,
									])}
									value={item.LangCode}
								>
									{item.Name}
								</option>
							))}
						</select>
					</label>

					<button
						type="submit"
						className="inline-flex h-12 w-full min-w-[10rem] items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-soft hover:bg-primary-hover md:col-span-2 lg:col-span-3 2xl:col-span-1"
					>
						<Search className="size-4" />
						Search
					</button>
				</form>

				<div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
					<span className="info-chip">{selectedAirportLabel}</span>
					<span className="info-chip capitalize">{direction}</span>
					{flightId ? <span className="info-chip">Flight {flightId}</span> : null}
					{query ? <span className="info-chip">Filter: {query}</span> : null}
				</div>
			</div>
		</section>
	);
}
