import type {
	FlightDirection,
	SwedaviaAirline,
	SwedaviaDestination,
	SwedaviaFlight,
	SwedaviaLanguage,
	SwedaviaPointOfInterest,
	SwedaviaWaitTime,
} from "@/lib/swedavia";

export type SearchPageParams = Record<string, string | string[] | undefined>;

export type SearchSummaryStat = {
	label: string;
	value: string;
	description: string;
};

export function getSearchValue(value: string | string[] | undefined, fallback = "") {
	if (Array.isArray(value)) {
		return value[0] ?? fallback;
	}

	return value ?? fallback;
}

export function isValidDate(value: string) {
	return /^\d{4}-\d{2}-\d{2}$/.test(value);
}

export function toDisplayDate(value: string | null) {
	if (!value) {
		return "Live data";
	}

	return new Intl.DateTimeFormat("en-GB", {
		dateStyle: "medium",
		timeStyle: "short",
		timeZone: "Europe/Stockholm",
	}).format(new Date(value));
}

export function toStockholmTime(value?: string) {
	if (!value) {
		return "TBA";
	}

	return new Intl.DateTimeFormat("en-GB", {
		hour: "2-digit",
		minute: "2-digit",
		timeZone: "Europe/Stockholm",
	}).format(new Date(value));
}

export function getFlightSchedule(
	flight: SwedaviaFlight,
	direction: FlightDirection,
) {
	return direction === "departures"
		? flight.DepartureTime?.ScheduledUtc
		: flight.ArrivalTime?.ScheduledUtc;
}

export function getFlightEstimate(
	flight: SwedaviaFlight,
	direction: FlightDirection,
) {
	return direction === "departures"
		? flight.DepartureTime?.EstimatedUtc || flight.DepartureTime?.ActualUtc
		: flight.ArrivalTime?.EstimatedUtc || flight.ArrivalTime?.ActualUtc;
}

export function getFlightLocation(
	flight: SwedaviaFlight,
	direction: FlightDirection,
) {
	const terminal = flight.LocationAndStatus?.Terminal
		? `Terminal ${flight.LocationAndStatus.Terminal}`
		: null;
	const gate = flight.LocationAndStatus?.Gate
		? `Gate ${flight.LocationAndStatus.Gate}`
		: null;

	if (direction === "departures") {
		const checkInFrom = flight.CheckIn?.CheckInDeskFrom;
		const checkInTo = flight.CheckIn?.CheckInDeskTo;
		const desk =
			checkInFrom && checkInTo
				? `Check-in ${checkInFrom}-${checkInTo}`
				: checkInFrom
					? `Check-in ${checkInFrom}`
					: null;

		return [terminal, gate, desk].filter(Boolean).join(" • ") || "Location pending";
	}

	const baggage = flight.Baggage?.BaggageClaimUnit
		? `Baggage ${flight.Baggage.BaggageClaimUnit}`
		: null;

	return [terminal, gate, baggage].filter(Boolean).join(" • ") || "Location pending";
}

export function getFlightRoute(
	flight: SwedaviaFlight,
	direction: FlightDirection,
) {
	if (direction === "departures") {
		return {
			label:
				flight.ArrivalAirportEnglish ||
				flight.ArrivalAirportSwedish ||
				flight.FlightLegIdentifier?.ArrivalAirportIata ||
				"Destination pending",
			code: flight.FlightLegIdentifier?.ArrivalAirportIata,
		};
	}

	return {
		label:
			flight.DepartureAirportEnglish ||
			flight.DepartureAirportSwedish ||
			flight.FlightLegIdentifier?.DepartureAirportIata ||
			"Origin pending",
		code: flight.FlightLegIdentifier?.DepartureAirportIata,
	};
}

export function getFlightStatus(flight: SwedaviaFlight) {
	return (
		flight.LocationAndStatus?.FlightLegStatusEnglish ||
		flight.LocationAndStatus?.FlightLegStatusSwedish ||
		flight.LocationAndStatus?.FlightLegStatus ||
		"Scheduled"
	);
}

export function getFlightRemark(flight: SwedaviaFlight) {
	return (
		flight.RemarksEnglish?.[0]?.Text ||
		flight.RemarksSwedish?.[0]?.Text ||
		(flight.CodeShareData?.length
			? `Codeshare: ${flight.CodeShareData.slice(0, 2).join(", ")}`
			: null) ||
		(flight.ViaDestinations?.length
			? `Via ${flight.ViaDestinations
					.slice(0, 2)
					.map(
						(stop) =>
							stop.AirportEnglish || stop.AirportSwedish || stop.AirportIATA,
					)
					.filter(Boolean)
					.join(", ")}`
			: null) ||
		"No additional remarks"
	);
}

export function matchesQuery(
	flight: SwedaviaFlight,
	direction: FlightDirection,
	query: string,
	flightId: string,
) {
	const normalizedQuery = query.trim().toLowerCase();
	const normalizedFlightId = flightId.trim().toLowerCase();
	const route = getFlightRoute(flight, direction);
	const haystack = [
		flight.FlightId,
		route.label,
		route.code,
		flight.AirlineOperator?.Name,
		flight.AirlineOperator?.IATA,
		flight.AirlineOperator?.ICAO,
	]
		.filter(Boolean)
		.join(" ")
		.toLowerCase();

	if (
		normalizedFlightId &&
		!flight.FlightId?.toLowerCase().includes(normalizedFlightId)
	) {
		return false;
	}

	if (normalizedQuery && !haystack.includes(normalizedQuery)) {
		return false;
	}

	return true;
}

export function sortFlights(
	flights: SwedaviaFlight[],
	direction: FlightDirection,
) {
	return [...flights].sort((left, right) => {
		const leftTime = getFlightSchedule(left, direction);
		const rightTime = getFlightSchedule(right, direction);

		return new Date(leftTime || 0).getTime() - new Date(rightTime || 0).getTime();
	});
}

export function waitTimeLabel(waitTime?: number, overflow?: boolean) {
	if (overflow) {
		return "Queue overflow";
	}

	if (waitTime === undefined || waitTime === null) {
		return "No estimate";
	}

	return `${waitTime} min`;
}

export function collectPointMeta(point: SwedaviaPointOfInterest) {
	return [
		point.Location?.TerminalName,
		point.Location?.Place,
		point.Location?.BeforeSecurity !== undefined
			? point.Location.BeforeSecurity
				? "Before security"
				: "After security"
			: null,
	]
		.filter(Boolean)
		.join(" • ");
}

export function topAirlineNames(airlines: SwedaviaAirline[]) {
	return [...new Set(airlines.map((airline) => airline.Name).filter(Boolean))].slice(
		0,
		10,
	) as string[];
}

export function createStableKey(
	prefix: string,
	index: number,
	parts: Array<string | number | undefined>,
) {
	const normalizedParts = parts
		.map((part) => (typeof part === "string" ? part.trim() : part))
		.filter(Boolean)
		.join("-");

	return normalizedParts ? `${prefix}-${normalizedParts}` : `${prefix}-${index}`;
}

export function getSummaryStat(
	label: string,
	value: string,
	description: string,
): SearchSummaryStat {
	return { label, value, description };
}

export function getAirportOptions(
	airports: Array<{
		IATA: string;
		DisplayName?: string;
		LocalDisplayName?: string;
		Name: string;
	}>,
) {
	return airports.filter(
		(item) => item.IATA && (item.DisplayName || item.LocalDisplayName || item.Name),
	);
}

export function getLanguageOptions(languages: SwedaviaLanguage[]) {
	return languages.filter((item) => item.LangCode && item.Name);
}

export function getHighlightedDestinations(destinations: SwedaviaDestination[]) {
	return [...destinations]
		.sort((left, right) => (right.OccuredTimes ?? 0) - (left.OccuredTimes ?? 0))
		.slice(0, 8);
}

export function getParsedSearchParams(
	searchParams: SearchPageParams,
	today: string,
	defaultAirport: string,
	defaultLanguage: string,
) {
	const airport = getSearchValue(searchParams.airport, defaultAirport).toUpperCase();
	const direction =
		getSearchValue(searchParams.direction, "departures") === "arrivals"
			? "arrivals"
			: "departures";
	const dateValue = getSearchValue(searchParams.date, today);
	const date = isValidDate(dateValue) ? dateValue : today;
	const query = getSearchValue(searchParams.query).trim();
	const flightId = getSearchValue(searchParams.flightId).trim().toUpperCase();
	const lang = getSearchValue(searchParams.lang, defaultLanguage).toLowerCase();

	return {
		airport,
		direction: direction as FlightDirection,
		date,
		query,
		flightId,
		lang,
	};
}

export function getSummaryStats(input: {
	filteredFlightsCount: number;
	totalFlights: number;
	direction: FlightDirection;
	date: string;
	queueView: SwedaviaWaitTime[];
	flightId: string;
	availableParkingCount: number;
	totalParkingCount: number;
	airport: string;
	lastModifiedInMinutes: string | null;
	lastModified: string | null;
}) {
	return [
		getSummaryStat(
			"Flights shown",
			String(input.filteredFlightsCount),
			`${input.totalFlights} flights returned for ${input.direction} on ${input.date}.`,
		),
		getSummaryStat(
			"Security checkpoints",
			String(input.queueView.length),
			input.flightId
				? "Filtered to checkpoints relevant for the selected flight when Swedavia provides them."
				: "Airport-wide security view from the live wait-time API.",
		),
		getSummaryStat(
			"Available parking",
			String(input.availableParkingCount),
			`${input.totalParkingCount} parking products are currently listed for ${input.airport}.`,
		),
		getSummaryStat(
			"Last data refresh",
			input.lastModifiedInMinutes ? `${input.lastModifiedInMinutes} min ago` : "Live",
			toDisplayDate(input.lastModified),
		),
	];
}
