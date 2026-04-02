import {
  getFlightSearchDashboard,
  getTodayInStockholm,
  SWEDAVIA_DEFAULT_AIRPORT,
  SWEDAVIA_DEFAULT_LANGUAGE,
} from "@/lib/swedavia";
import { AirportInsightsSection } from "./components/AirportInsightsSection";
import { FlightBoardSection } from "./components/FlightBoardSection";
import { OperationsSidebar } from "./components/OperationsSidebar";
import { SearchHeroSection } from "./components/SearchHeroSection";
import { SearchSummaryGrid } from "./components/SearchSummaryGrid";
import { TerminalGuideSection } from "./components/TerminalGuideSection";
import {
  getAirportOptions,
  getHighlightedDestinations,
  getLanguageOptions,
  getParsedSearchParams,
  getSummaryStats,
  matchesQuery,
  type SearchPageParams,
  sortFlights,
} from "./utils/FlightSearchPageUtils";

type SearchPageProps = {
	searchParams: Promise<SearchPageParams>;
};

export default async function FlightSearchPage({
	searchParams,
}: SearchPageProps) {
	const resolvedSearchParams = await searchParams;
	const today = getTodayInStockholm();
	const { airport, direction, date, query, flightId, lang } =
		getParsedSearchParams(
			resolvedSearchParams,
			today,
			SWEDAVIA_DEFAULT_AIRPORT,
			SWEDAVIA_DEFAULT_LANGUAGE,
		);

	const dashboard = await getFlightSearchDashboard({
		airport,
		date,
		direction,
		flightId,
		langcode: lang,
	});

	const filteredFlights = sortFlights(
		dashboard.board.flights.filter((flight) =>
			matchesQuery(flight, direction, query, flightId),
		),
		direction,
	);
	const queueView =
		flightId && dashboard.waitTimesForFlight.length > 0
			? dashboard.waitTimesForFlight
			: dashboard.waitTimes;
	const availableParking = dashboard.parkingLots.filter(
		(lot) => !lot.IsSoldOut,
	);
	const selectedAirport = dashboard.airports.find(
		(item) => item.IATA === airport,
	);
	const airportOptions = getAirportOptions(dashboard.airports);
	const languageOptions = getLanguageOptions(
		dashboard.languages.length > 0
			? dashboard.languages
			: [
					{ LangCode: "en", Name: "English" },
					{ LangCode: "sv", Name: "Swedish" },
				],
	);
	const highlightedDestinations = getHighlightedDestinations(
		dashboard.destinations,
	);
	const summary = getSummaryStats({
		filteredFlightsCount: filteredFlights.length,
		totalFlights: dashboard.board.numberOfFlights,
		direction,
		date,
		queueView,
		flightId,
		availableParkingCount: availableParking.length,
		totalParkingCount: dashboard.parkingLots.length,
		airport,
		lastModifiedInMinutes: dashboard.board.lastModifiedInMinutes,
		lastModified: dashboard.board.lastModified,
	});

	return (
		<div className="flex w-full flex-col gap-8 pb-10">
			<SearchHeroSection
				airport={airport}
				direction={direction}
				date={date}
				query={query}
				flightId={flightId}
				lang={lang}
				airportOptions={airportOptions}
				languageOptions={languageOptions}
				selectedAirportLabel={
					selectedAirport?.DisplayName || selectedAirport?.Name || airport
				}
			/>

			{dashboard.errors.length > 0 ? (
				<section className="rounded-3xl border border-destructive/30 bg-destructive/10 px-5 py-4 text-sm text-foreground">
					<p className="font-semibold">
						Some live sections could not be loaded right now.
					</p>
					<p className="mt-2 text-muted-foreground">
						The page still renders with the data that did arrive. Retry the
						search if a section looks incomplete.
					</p>
				</section>
			) : null}

			<SearchSummaryGrid summary={summary} />

			<div className="grid gap-6 xl:grid-cols-[1.45fr_0.95fr]">
				<FlightBoardSection
					airport={airport}
					direction={direction}
					flights={filteredFlights}
				/>
				<OperationsSidebar
					flightId={flightId}
					queueView={queueView}
					parkingLots={dashboard.parkingLots}
					parkingBookingLink={dashboard.parkingBookingLink}
				/>
			</div>

			<div className="grid gap-6 xl:grid-cols-[1.02fr_0.98fr]">
				<AirportInsightsSection
					airport={airport}
					direction={direction}
					highlightedDestinations={highlightedDestinations}
					airlines={dashboard.airlines}
				/>
				<TerminalGuideSection
					restaurants={dashboard.restaurants}
					services={dashboard.services}
					shops={dashboard.shops}
				/>
			</div>
		</div>
	);
}
