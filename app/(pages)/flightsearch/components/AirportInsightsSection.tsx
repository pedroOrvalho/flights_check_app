import { MapPinned } from "lucide-react";
import type { FlightDirection, SwedaviaAirline, SwedaviaDestination } from "@/lib/swedavia";
import { createStableKey, topAirlineNames } from "../utils/FlightSearchPageUtils";

type AirportInsightsSectionProps = {
	airport: string;
	direction: FlightDirection;
	highlightedDestinations: SwedaviaDestination[];
	airlines: SwedaviaAirline[];
};

export function AirportInsightsSection({
	airport,
	direction,
	highlightedDestinations,
	airlines,
}: AirportInsightsSectionProps) {
	const airlineNames = topAirlineNames(airlines);

	return (
		<section className="rounded-[1.8rem] border border-border bg-surface/80 p-6 shadow-soft">
			<div className="flex items-center gap-3">
				<span className="flex size-11 items-center justify-center rounded-full bg-secondary">
					<MapPinned className="size-5 text-primary" />
				</span>
				<div>
					<h2 className="text-xl font-semibold">Airport intelligence</h2>
					<p className="text-sm text-muted-foreground">
						Destinations and operating airlines from the airport info APIs.
					</p>
				</div>
			</div>

			<div className="mt-5 space-y-5">
				<div>
					<div className="flex items-center justify-between gap-4">
						<h3 className="text-lg font-semibold">Top destinations</h3>
						<p className="text-sm text-muted-foreground">
							Current month through the next two months
						</p>
					</div>
					<div className="mt-4 space-y-3">
						{highlightedDestinations.length > 0 ? (
							highlightedDestinations.map((destination, index) => (
								<div
									key={createStableKey("destination", index, [
										destination.IATA,
										destination.CityCodeIata,
										destination.OccuredTimes,
									])}
									className="flex items-start justify-between gap-4 rounded-[1.25rem] border border-border bg-surface/75 p-4"
								>
									<div>
										<p className="font-semibold text-foreground">
											{destination.IATA}
										</p>
										<p className="mt-1 text-sm text-muted-foreground">
											{destination.Operators?.length
												? destination.Operators.slice(0, 2)
														.map(
															(operator) =>
																operator.Name || operator.Iata || operator.Icao,
														)
														.filter(Boolean)
														.join(", ")
												: "Airline details unavailable"}
										</p>
									</div>
									<span className="rounded-full bg-secondary px-3 py-2 text-sm font-semibold text-foreground">
										{destination.OccuredTimes ?? 0} flights
									</span>
								</div>
							))
						) : (
							<p className="text-sm leading-6 text-muted-foreground">
								Destination data was not returned for this airport.
							</p>
						)}
					</div>
				</div>

				<div className="border-t border-border pt-5">
					<h3 className="text-lg font-semibold">Operating airlines</h3>
					<p className="mt-2 text-sm text-muted-foreground">
						{direction === "departures" ? "Departure" : "Arrival"} carriers for{" "}
						{airport}.
					</p>
					<div className="mt-4 flex flex-wrap gap-2">
						{airlineNames.length > 0 ? (
							airlineNames.map((name) => (
								<span
									key={name}
									className="rounded-full border border-border bg-surface/75 px-4 py-2 text-sm font-medium text-foreground"
								>
									{name}
								</span>
							))
						) : (
							<p className="text-sm leading-6 text-muted-foreground">
								No airline list was returned for this selection.
							</p>
						)}
					</div>
				</div>
			</div>
		</section>
	);
}
