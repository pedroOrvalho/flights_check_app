import { BadgeCheck, PlaneLanding, PlaneTakeoff } from "lucide-react";
import type { FlightDirection, SwedaviaFlight } from "@/lib/swedavia";
import {
	createStableKey,
	getFlightEstimate,
	getFlightLocation,
	getFlightRemark,
	getFlightRoute,
	getFlightSchedule,
	getFlightStatus,
	toStockholmTime,
} from "../utils/FlightSearchPageUtils";

type FlightBoardSectionProps = {
	airport: string;
	direction: FlightDirection;
	flights: SwedaviaFlight[];
};

export function FlightBoardSection({
	airport,
	direction,
	flights,
}: FlightBoardSectionProps) {
	return (
		<section className="rounded-[1.8rem] border border-border bg-surface/80 p-6 shadow-soft">
			<div className="flex flex-col gap-3 border-b border-border pb-5 sm:flex-row sm:items-end sm:justify-between">
				<div>
					<div className="flex items-center gap-3 text-muted-foreground">
						{direction === "departures" ? (
							<PlaneTakeoff className="size-5 text-primary" />
						) : (
							<PlaneLanding className="size-5 text-accent" />
						)}
						<p className="text-sm font-semibold tracking-[0.24em] uppercase">
							Flight board
						</p>
					</div>
					<h2 className="mt-3 text-2xl font-semibold">
						{direction === "departures" ? "Departures" : "Arrivals"} for {airport}
					</h2>
				</div>
				<p className="text-sm text-muted-foreground">
					Times are displayed in Europe/Stockholm.
				</p>
			</div>

			<div className="mt-4">
				{flights.length > 0 ? (
					<div className="divide-y divide-border">
						{flights.slice(0, 16).map((flight, index) => {
							const route = getFlightRoute(flight, direction);
							const scheduled = getFlightSchedule(flight, direction);
							const estimated = getFlightEstimate(flight, direction);
							const status = getFlightStatus(flight);

							return (
								<article
									key={createStableKey("flight", index, [
										flight.FlightId,
										scheduled,
										route.code,
										route.label,
									])}
									className="grid gap-5 py-5 first:pt-0 lg:grid-cols-[140px_minmax(0,1fr)_190px]"
								>
									<div>
										<p className="text-sm font-semibold tracking-[0.24em] text-muted-foreground uppercase">
											{flight.FlightId || "Flight"}
										</p>
										<p className="mt-2 text-2xl font-semibold text-foreground">
											{toStockholmTime(scheduled)}
										</p>
										<p className="mt-1 text-sm text-muted-foreground">
											{estimated && estimated !== scheduled
												? `Updated ${toStockholmTime(estimated)}`
												: "On published schedule"}
										</p>
									</div>

									<div>
										<div className="flex flex-wrap items-center gap-2">
											<h3 className="text-xl font-semibold text-foreground">
												{route.label}
											</h3>
											{route.code ? (
												<span className="rounded-full bg-secondary px-3 py-1 text-xs font-semibold tracking-[0.18em] text-muted-foreground uppercase">
													{route.code}
												</span>
											) : null}
											{flight.DIIndicator ? (
												<span className="rounded-full border border-border px-3 py-1 text-xs font-semibold tracking-[0.18em] text-muted-foreground uppercase">
													{flight.DIIndicator === "D"
														? "Domestic"
														: flight.DIIndicator === "S"
															? "Schengen"
															: "International"}
												</span>
											) : null}
										</div>
										<p className="mt-2 text-sm font-medium text-foreground">
											{flight.AirlineOperator?.Name || "Airline unavailable"}
										</p>
										<p className="mt-2 text-sm leading-6 text-muted-foreground">
											{getFlightLocation(flight, direction)}
										</p>
										<p className="mt-2 text-sm leading-6 text-muted-foreground">
											{getFlightRemark(flight)}
										</p>
									</div>

									<div className="flex flex-col gap-3">
										<span className="inline-flex w-fit items-center gap-2 rounded-full bg-secondary px-3 py-2 text-sm font-semibold text-foreground">
											<BadgeCheck className="size-4 text-accent" />
											{status}
										</span>
										{flight.LocationAndStatus?.GateActionEnglish ? (
											<p className="text-sm text-muted-foreground">
												{flight.LocationAndStatus.GateActionEnglish}
											</p>
										) : null}
										{direction === "departures" &&
										flight.CheckIn?.CheckInStatusEnglish ? (
											<p className="text-sm text-muted-foreground">
												Check-in {flight.CheckIn.CheckInStatusEnglish.toLowerCase()}
											</p>
										) : null}
									</div>
								</article>
							);
						})}
					</div>
				) : (
					<div className="rounded-[1.5rem] border border-dashed border-border bg-surface/70 px-5 py-8 text-center">
						<p className="text-lg font-semibold text-foreground">
							No flights matched the current filters.
						</p>
						<p className="mt-2 text-sm leading-6 text-muted-foreground">
							Try removing the route or flight number filter, or search a different
							airport and date combination.
						</p>
					</div>
				)}
			</div>
		</section>
	);
}
