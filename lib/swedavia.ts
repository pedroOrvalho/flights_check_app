const DEFAULT_FLIGHTINFO_BASE_URL = "https://api.swedavia.se/flightinfo/v2";
const DEFAULT_AIRPORTINFO_BASE_URL = "https://api.swedavia.se/airportinfo/v2";
const DEFAULT_WAITTIME_BASE_URL = "https://api.swedavia.se/waittimepublic/v2/airports";

export type FlightDirection = "departures" | "arrivals";

type ApiKind = "flight" | "airport" | "wait";

type ApiResponse<T> = {
	data: T | null;
	error: string | null;
	lastModified: string | null;
	lastModifiedInMinutes: string | null;
};

type ApiConfig = {
	baseUrl: string;
	keys: string[];
	label: string;
	revalidate: number;
};

type JsonRecord = Record<string, unknown>;

export type SwedaviaAirport = {
	IATA: string;
	Name: string;
	LocalDisplayName?: string;
	DisplayName?: string;
};

export type SwedaviaLanguage = {
	LangCode: string;
	Name: string;
};

export type SwedaviaAirline = {
	IATA?: string;
	ICAO?: string;
	Name?: string;
};

export type SwedaviaDestinationOperator = {
	Name?: string;
	Icao?: string;
	Iata?: string;
	OccuredTimes?: number;
	CharterFlights?: boolean;
	RegularFlights?: boolean;
};

export type SwedaviaDestination = {
	IATA: string;
	OccuredTimes?: number;
	LatitudeAirport?: number;
	LongitudeAirport?: number;
	CityCodeIata?: string;
	Operators?: SwedaviaDestinationOperator[];
};

export type SwedaviaParkingLot = {
	IATA?: string;
	AirportName?: string;
	Terminal?: string;
	CarParkName?: string;
	IsSoldOut?: boolean;
	CategoryTag?: string;
	CategoryName?: string;
	ProductLabel?: string;
	TransferTime?: string;
	TransferMethod?: string;
	TransferType?: string;
	MapImageURL?: string;
	Latitude?: string;
	Longitude?: string;
};

export type SwedaviaPointOfInterest = {
	Id?: number;
	Name?: string;
	Description?: string;
	Telephone?: string;
	OpeningHours?: string;
	PhotoImgURL?: string;
	AppImgURL?: string;
	Location?: {
		TerminalId?: string;
		TerminalName?: string;
		Place?: string;
		BeforeSecurity?: boolean;
	};
	AirportIata?: string;
	Categories?: string[];
	Keywords?: string[];
};

export type SwedaviaWaitTime = {
	Id?: number;
	QueueName?: string;
	CurrentTime?: string;
	CurrentProjectedWaitTime?: number;
	IsFastTrack?: boolean;
	Terminal?: string;
	Latitude?: number;
	Longitude?: number;
	Overflow?: boolean;
};

export type SwedaviaFlight = {
	FlightId?: string;
	DepartureAirportSwedish?: string;
	DepartureAirportEnglish?: string;
	ArrivalAirportSwedish?: string;
	ArrivalAirportEnglish?: string;
	AirlineOperator?: SwedaviaAirline;
	DepartureTime?: {
		ScheduledUtc?: string;
		EstimatedUtc?: string;
		ActualUtc?: string;
	};
	ArrivalTime?: {
		ScheduledUtc?: string;
		EstimatedUtc?: string;
		ActualUtc?: string;
	};
	LocationAndStatus?: {
		Terminal?: string;
		Gate?: string;
		GateAction?: string;
		GateActionSwedish?: string;
		GateActionEnglish?: string;
		GateOpenUtc?: string;
		GateCloseUtc?: string;
		FlightLegStatus?: string;
		FlightLegStatusSwedish?: string;
		FlightLegStatusEnglish?: string;
	};
	CheckIn?: {
		CheckInStatus?: string;
		CheckInStatusSwedish?: string;
		CheckInStatusEnglish?: string;
		CheckInDeskFrom?: number;
		CheckInDeskTo?: number;
	};
	Baggage?: {
		EstimatedFirstBagUtc?: string;
		BaggageClaimUnit?: string;
		FirstBagUtc?: string;
		LastBagUtc?: string;
	};
	CodeShareData?: string[];
	FlightLegIdentifier?: {
		FlightId?: string;
		FlightDepartureDateUtc?: string;
		DepartureAirportIata?: string;
		ArrivalAirportIata?: string;
		DepartureAirportIcao?: string;
		ArrivalAirportIcao?: string;
	};
	RemarksEnglish?: Array<{
		Text?: string;
		Indicator?: string;
	}>;
	RemarksSwedish?: Array<{
		Text?: string;
		Indicator?: string;
	}>;
	ViaDestinations?: Array<{
		AirportIATA?: string;
		AirportSwedish?: string;
		AirportEnglish?: string;
	}>;
	DIIndicator?: string;
};

export type SwedaviaFlightBoard = {
	title: string;
	numberOfFlights: number;
	flights: SwedaviaFlight[];
	lastModified: string | null;
	lastModifiedInMinutes: string | null;
};

export type FlightSearchDashboard = {
	airports: SwedaviaAirport[];
	languages: SwedaviaLanguage[];
	board: SwedaviaFlightBoard;
	waitTimes: SwedaviaWaitTime[];
	waitTimesForFlight: SwedaviaWaitTime[];
	destinations: SwedaviaDestination[];
	parkingLots: SwedaviaParkingLot[];
	parkingBookingLink: string | null;
	restaurants: SwedaviaPointOfInterest[];
	services: SwedaviaPointOfInterest[];
	shops: SwedaviaPointOfInterest[];
	airlines: SwedaviaAirline[];
	errors: string[];
};

type SwedaviaWaitTimeEnvelope = {
	activeMeasurementStations?: number;
	waitTimes?: SwedaviaWaitTime[];
};

export const SWEDAVIA_AIRPORTS: SwedaviaAirport[] = [
	{ IATA: "ARN", Name: "Stockholm Arlanda Airport", DisplayName: "Stockholm Arlanda Airport" },
	{ IATA: "BMA", Name: "Bromma Stockholm Airport", DisplayName: "Bromma Stockholm Airport" },
	{ IATA: "GOT", Name: "Goteborg Landvetter Airport", DisplayName: "Goteborg Landvetter Airport" },
	{ IATA: "MMX", Name: "Malmo Airport", DisplayName: "Malmo Airport" },
	{ IATA: "LLA", Name: "Lulea Airport", DisplayName: "Lulea Airport" },
	{ IATA: "UME", Name: "Umea Airport", DisplayName: "Umea Airport" },
	{ IATA: "OSD", Name: "Are Ostersund Airport", DisplayName: "Are Ostersund Airport" },
	{ IATA: "VBY", Name: "Visby Airport", DisplayName: "Visby Airport" },
	{ IATA: "RNB", Name: "Ronneby Airport", DisplayName: "Ronneby Airport" },
	{ IATA: "KRN", Name: "Kiruna Airport", DisplayName: "Kiruna Airport" },
];

export const SWEDAVIA_DEFAULT_LANGUAGE = "en";
export const SWEDAVIA_DEFAULT_AIRPORT = "ARN";
export const SWEDAVIA_WAITTIME_SUPPORTED_AIRPORTS = new Set([
	"ARN",
	"BMA",
	"GOT",
]);

export function getTodayInStockholm() {
	return new Intl.DateTimeFormat("en-CA", {
		timeZone: "Europe/Stockholm",
		year: "numeric",
		month: "2-digit",
		day: "2-digit",
	}).format(new Date());
}

function trimTrailingSlash(value: string) {
	return value.replace(/\/+$/, "");
}

function sanitizeEnvValue(value: string | undefined) {
	return value?.trim().replace(/^['"]|['"]$/g, "") ?? "";
}

function ensurePathSuffix(baseUrl: string, suffix: string) {
	const trimmedBaseUrl = trimTrailingSlash(baseUrl);

	return trimmedBaseUrl.endsWith(`/${suffix}`)
		? trimmedBaseUrl
		: `${trimmedBaseUrl}/${suffix}`;
}

function asRecord(value: unknown): JsonRecord {
	if (value && typeof value === "object" && !Array.isArray(value)) {
		return value as JsonRecord;
	}

	return {};
}

function readValue(record: JsonRecord, ...keys: string[]) {
	for (const key of keys) {
		const value = record[key];

		if (value !== undefined && value !== null) {
			return value;
		}
	}

	return undefined;
}

function readString(record: JsonRecord, ...keys: string[]) {
	const value = readValue(record, ...keys);

	return typeof value === "string" ? value : undefined;
}

function readNumber(record: JsonRecord, ...keys: string[]) {
	const value = readValue(record, ...keys);

	return typeof value === "number" ? value : undefined;
}

function readBoolean(record: JsonRecord, ...keys: string[]) {
	const value = readValue(record, ...keys);

	return typeof value === "boolean" ? value : undefined;
}

function readArray(record: JsonRecord, ...keys: string[]) {
	const value = readValue(record, ...keys);

	return Array.isArray(value) ? value : [];
}

function readObject(record: JsonRecord, ...keys: string[]) {
	return asRecord(readValue(record, ...keys));
}

function normalizeAirport(value: unknown): SwedaviaAirport | null {
	const record = asRecord(value);
	const IATA = readString(record, "IATA", "iata");
	const Name = readString(record, "Name", "name");

	if (!IATA || !Name) {
		return null;
	}

	return {
		IATA,
		Name,
		LocalDisplayName: readString(record, "LocalDisplayName", "localDisplayName"),
		DisplayName: readString(record, "DisplayName", "displayName"),
	};
}

function normalizeLanguage(value: unknown): SwedaviaLanguage | null {
	const record = asRecord(value);
	const LangCode = readString(record, "LangCode", "langCode");
	const Name = readString(record, "Name", "name");

	if (!LangCode || !Name) {
		return null;
	}

	return {
		LangCode,
		Name,
	};
}

function normalizeAirline(value: unknown): SwedaviaAirline {
	const record = asRecord(value);

	return {
		IATA: readString(record, "IATA", "iata"),
		ICAO: readString(record, "ICAO", "icao"),
		Name: readString(record, "Name", "name"),
	};
}

function normalizeDestination(value: unknown): SwedaviaDestination | null {
	const record = asRecord(value);
	const IATA = readString(record, "IATA", "iata");

	if (!IATA) {
		return null;
	}

	return {
		IATA,
		OccuredTimes: readNumber(record, "OccuredTimes", "occuredTimes"),
		LatitudeAirport: readNumber(record, "LatitudeAirport", "latitudeAirport"),
		LongitudeAirport: readNumber(record, "LongitudeAirport", "longitudeAirport"),
		CityCodeIata: readString(record, "CityCodeIata", "cityCodeIata"),
		Operators: readArray(record, "Operators", "operators")
			.map((operator) => {
				const operatorRecord = asRecord(operator);

				return {
					Name: readString(operatorRecord, "Name", "name"),
					Icao: readString(operatorRecord, "Icao", "icao"),
					Iata: readString(operatorRecord, "Iata", "iata"),
					OccuredTimes: readNumber(operatorRecord, "OccuredTimes", "occuredTimes"),
					CharterFlights: readBoolean(
						operatorRecord,
						"CharterFlights",
						"charterFlights",
					),
					RegularFlights: readBoolean(
						operatorRecord,
						"RegularFlights",
						"regularFlights",
					),
				};
			})
			.filter(
				(operator) => operator.Name || operator.Iata || operator.Icao,
			),
	};
}

function normalizeParkingLot(value: unknown): SwedaviaParkingLot | null {
	const record = asRecord(value);
	const CarParkName = readString(record, "CarParkName", "carParkName");

	if (!CarParkName) {
		return null;
	}

	return {
		IATA: readString(record, "IATA", "iata"),
		AirportName: readString(record, "AirportName", "airportName"),
		Terminal: readString(record, "Terminal", "terminal"),
		CarParkName,
		IsSoldOut: readBoolean(record, "IsSoldOut", "isSoldOut"),
		CategoryTag: readString(record, "CategoryTag", "categoryTag"),
		CategoryName: readString(record, "CategoryName", "categoryName"),
		ProductLabel: readString(record, "ProductLabel", "productLabel"),
		TransferTime: readString(record, "TransferTime", "transferTime"),
		TransferMethod: readString(record, "TransferMethod", "transferMethod"),
		TransferType: readString(record, "TransferType", "transferType"),
		MapImageURL: readString(record, "MapImageURL", "mapImageURL"),
		Latitude: readString(record, "Latitude", "latitude"),
		Longitude: readString(record, "Longitude", "longitude"),
	};
}

function normalizePointOfInterest(value: unknown): SwedaviaPointOfInterest | null {
	const record = asRecord(value);
	const name = readString(record, "Name", "name");
	const id = readNumber(record, "Id", "id");

	if (!name && id === undefined) {
		return null;
	}

	const locationRecord = readObject(record, "Location", "location");

	return {
		Id: id,
		Name: name,
		Description: readString(record, "Description", "description"),
		Telephone: readString(record, "Telephone", "telephone"),
		OpeningHours: readString(record, "OpeningHours", "openingHours"),
		PhotoImgURL: readString(record, "PhotoImgURL", "photoImgURL"),
		AppImgURL: readString(record, "AppImgURL", "appImgURL", "appImgUrl"),
		Location: {
			TerminalId: readString(locationRecord, "TerminalId", "terminalId"),
			TerminalName: readString(locationRecord, "TerminalName", "terminalName"),
			Place: readString(locationRecord, "Place", "place"),
			BeforeSecurity: readBoolean(
				locationRecord,
				"BeforeSecurity",
				"beforeSecurity",
			),
		},
		AirportIata: readString(record, "AirportIata", "airportIata"),
		Categories: readArray(record, "Categories", "categories").filter(
			(item): item is string => typeof item === "string" && item.length > 0,
		),
		Keywords: readArray(record, "Keywords", "keywords").filter(
			(item): item is string => typeof item === "string" && item.length > 0,
		),
	};
}

function normalizeWaitTime(value: unknown): SwedaviaWaitTime | null {
	const record = asRecord(value);
	const queueName = readString(record, "QueueName", "queueName");
	const id = readNumber(record, "Id", "id");

	if (!queueName && id === undefined) {
		return null;
	}

	return {
		Id: id,
		QueueName: queueName,
		CurrentTime: readString(record, "CurrentTime", "currentTime"),
		CurrentProjectedWaitTime: readNumber(
			record,
			"CurrentProjectedWaitTime",
			"currentProjectedWaitTime",
		),
		IsFastTrack: readBoolean(record, "IsFastTrack", "isFastTrack"),
		Terminal: readString(record, "Terminal", "terminal"),
		Latitude: readNumber(record, "Latitude", "latitude"),
		Longitude: readNumber(record, "Longitude", "longitude"),
		Overflow: readBoolean(record, "Overflow", "overflow"),
	};
}

function normalizeFlight(value: unknown): SwedaviaFlight | null {
	const record = asRecord(value);
	const flightId = readString(record, "FlightId", "flightId");

	if (!flightId) {
		return null;
	}

	const departureTime = readObject(record, "DepartureTime", "departureTime");
	const arrivalTime = readObject(record, "ArrivalTime", "arrivalTime");
	const locationAndStatus = readObject(
		record,
		"LocationAndStatus",
		"locationAndStatus",
	);
	const checkIn = readObject(record, "CheckIn", "checkIn");
	const baggage = readObject(record, "Baggage", "baggage");
	const flightLegIdentifier = readObject(
		record,
		"FlightLegIdentifier",
		"flightLegIdentifier",
	);

	return {
		FlightId: flightId,
		DepartureAirportSwedish: readString(
			record,
			"DepartureAirportSwedish",
			"departureAirportSwedish",
		),
		DepartureAirportEnglish: readString(
			record,
			"DepartureAirportEnglish",
			"departureAirportEnglish",
		),
		ArrivalAirportSwedish: readString(
			record,
			"ArrivalAirportSwedish",
			"arrivalAirportSwedish",
		),
		ArrivalAirportEnglish: readString(
			record,
			"ArrivalAirportEnglish",
			"arrivalAirportEnglish",
		),
		AirlineOperator: normalizeAirline(
			readObject(record, "AirlineOperator", "airlineOperator"),
		),
		DepartureTime: {
			ScheduledUtc: readString(departureTime, "ScheduledUtc", "scheduledUtc"),
			EstimatedUtc: readString(departureTime, "EstimatedUtc", "estimatedUtc"),
			ActualUtc: readString(departureTime, "ActualUtc", "actualUtc"),
		},
		ArrivalTime: {
			ScheduledUtc: readString(arrivalTime, "ScheduledUtc", "scheduledUtc"),
			EstimatedUtc: readString(arrivalTime, "EstimatedUtc", "estimatedUtc"),
			ActualUtc: readString(arrivalTime, "ActualUtc", "actualUtc"),
		},
		LocationAndStatus: {
			Terminal: readString(locationAndStatus, "Terminal", "terminal"),
			Gate: readString(locationAndStatus, "Gate", "gate"),
			GateAction: readString(locationAndStatus, "GateAction", "gateAction"),
			GateActionSwedish: readString(
				locationAndStatus,
				"GateActionSwedish",
				"gateActionSwedish",
			),
			GateActionEnglish: readString(
				locationAndStatus,
				"GateActionEnglish",
				"gateActionEnglish",
			),
			GateOpenUtc: readString(locationAndStatus, "GateOpenUtc", "gateOpenUtc"),
			GateCloseUtc: readString(locationAndStatus, "GateCloseUtc", "gateCloseUtc"),
			FlightLegStatus: readString(
				locationAndStatus,
				"FlightLegStatus",
				"flightLegStatus",
			),
			FlightLegStatusSwedish: readString(
				locationAndStatus,
				"FlightLegStatusSwedish",
				"flightLegStatusSwedish",
			),
			FlightLegStatusEnglish: readString(
				locationAndStatus,
				"FlightLegStatusEnglish",
				"flightLegStatusEnglish",
			),
		},
		CheckIn: {
			CheckInStatus: readString(checkIn, "CheckInStatus", "checkInStatus"),
			CheckInStatusSwedish: readString(
				checkIn,
				"CheckInStatusSwedish",
				"checkInStatusSwedish",
			),
			CheckInStatusEnglish: readString(
				checkIn,
				"CheckInStatusEnglish",
				"checkInStatusEnglish",
			),
			CheckInDeskFrom: readNumber(checkIn, "CheckInDeskFrom", "checkInDeskFrom"),
			CheckInDeskTo: readNumber(checkIn, "CheckInDeskTo", "checkInDeskTo"),
		},
		Baggage: {
			EstimatedFirstBagUtc: readString(
				baggage,
				"EstimatedFirstBagUtc",
				"estimatedFirstBagUtc",
			),
			BaggageClaimUnit: readString(
				baggage,
				"BaggageClaimUnit",
				"baggageClaimUnit",
			),
			FirstBagUtc: readString(baggage, "FirstBagUtc", "firstBagUtc"),
			LastBagUtc: readString(baggage, "LastBagUtc", "lastBagUtc"),
		},
		CodeShareData: readArray(record, "CodeShareData", "codeShareData").filter(
			(item): item is string => typeof item === "string",
		),
		FlightLegIdentifier: {
			FlightId: readString(flightLegIdentifier, "FlightId", "flightId"),
			FlightDepartureDateUtc: readString(
				flightLegIdentifier,
				"FlightDepartureDateUtc",
				"flightDepartureDateUtc",
			),
			DepartureAirportIata: readString(
				flightLegIdentifier,
				"DepartureAirportIata",
				"departureAirportIata",
			),
			ArrivalAirportIata: readString(
				flightLegIdentifier,
				"ArrivalAirportIata",
				"arrivalAirportIata",
			),
			DepartureAirportIcao: readString(
				flightLegIdentifier,
				"DepartureAirportIcao",
				"departureAirportIcao",
			),
			ArrivalAirportIcao: readString(
				flightLegIdentifier,
				"ArrivalAirportIcao",
				"arrivalAirportIcao",
			),
		},
		RemarksEnglish: readArray(record, "RemarksEnglish", "remarksEnglish")
			.map((remark) => {
				const remarkRecord = asRecord(remark);

				return {
					Text: readString(remarkRecord, "Text", "text"),
					Indicator: readString(remarkRecord, "Indicator", "indicator"),
				};
			})
			.filter((remark) => remark.Text || remark.Indicator),
		RemarksSwedish: readArray(record, "RemarksSwedish", "remarksSwedish")
			.map((remark) => {
				const remarkRecord = asRecord(remark);

				return {
					Text: readString(remarkRecord, "Text", "text"),
					Indicator: readString(remarkRecord, "Indicator", "indicator"),
				};
			})
			.filter((remark) => remark.Text || remark.Indicator),
		ViaDestinations: readArray(record, "ViaDestinations", "viaDestinations")
			.map((stop) => {
				const stopRecord = asRecord(stop);

				return {
					AirportIATA: readString(stopRecord, "AirportIATA", "airportIATA", "airportIata"),
					AirportSwedish: readString(
						stopRecord,
						"AirportSwedish",
						"airportSwedish",
					),
					AirportEnglish: readString(
						stopRecord,
						"AirportEnglish",
						"airportEnglish",
					),
				};
			})
			.filter(
				(stop) => stop.AirportIATA || stop.AirportSwedish || stop.AirportEnglish,
			),
		DIIndicator: readString(record, "DIIndicator", "diIndicator"),
	};
}

function createUrl(
	baseUrl: string,
	pathname: string,
	query?: Record<string, string | number | undefined>,
) {
	const url = new URL(
		pathname.replace(/^\/+/, ""),
		`${trimTrailingSlash(baseUrl)}/`,
	);

	if (query) {
		for (const [key, value] of Object.entries(query)) {
			if (value !== undefined && value !== "") {
				url.searchParams.set(key, String(value));
			}
		}
	}

	return url;
}

function getConfig(kind: ApiKind): ApiConfig {
	if (kind === "flight") {
		return {
			baseUrl:
				sanitizeEnvValue(process.env.FLIGHTINFO_BASE_URL) ||
				DEFAULT_FLIGHTINFO_BASE_URL,
			keys: [
				sanitizeEnvValue(process.env.FLIGHTINFO_API_KEY_PRIMARY),
				sanitizeEnvValue(process.env.FLIGHTINFO_API_KEY_SECONDARY),
			].filter(Boolean),
			label: "FlightInfo",
			revalidate: 120,
		};
	}

	if (kind === "wait") {
		return {
			baseUrl: ensurePathSuffix(
				sanitizeEnvValue(process.env.WAITINGTIME_BASE_URL) ||
					DEFAULT_WAITTIME_BASE_URL,
				"airports",
			),
			keys: [
				sanitizeEnvValue(process.env.WAITINGTIME_API_KEY_PRIMARY),
				sanitizeEnvValue(process.env.WAITINGTIME_API_KEY_SECONDARY),
			].filter(Boolean),
			label: "WaitTime",
			revalidate: 60,
		};
	}

	return {
		baseUrl:
			sanitizeEnvValue(process.env.AIRPORTINFO_BASE_URL) ||
			DEFAULT_AIRPORTINFO_BASE_URL,
		keys: [
			sanitizeEnvValue(process.env.AIRPORTINFO_API_KEY_PRIMARY),
			sanitizeEnvValue(process.env.AIRPORTINFO_API_KEY_SECONDARY),
		].filter(Boolean),
		label: "AirportInfo",
		revalidate: 300,
	};
}

async function requestJson<T>(
	kind: ApiKind,
	pathname: string,
	query?: Record<string, string | number | undefined>,
): Promise<ApiResponse<T>> {
	const config = getConfig(kind);

	if (!config.baseUrl) {
		return {
			data: null,
			error: `${config.label} base URL is missing.`,
			lastModified: null,
			lastModifiedInMinutes: null,
		};
	}

	if (config.keys.length === 0) {
		return {
			data: null,
			error: `${config.label} subscription key is missing.`,
			lastModified: null,
			lastModifiedInMinutes: null,
		};
	}

	const url = createUrl(config.baseUrl, pathname, query);
	let latestError = `${config.label} request failed.`;

	for (const [index, key] of config.keys.entries()) {
		try {
			const response = await fetch(url, {
				headers: {
					Accept: "application/json",
					"Ocp-Apim-Subscription-Key": key,
				},
				next: {
					revalidate: config.revalidate,
				},
			});

			if (response.ok) {
				return {
					data: (await response.json()) as T,
					error: null,
					lastModified: response.headers.get("last-modified"),
					lastModifiedInMinutes: response.headers.get("last-modifiedinminutes"),
				};
			}

			const message = await response.text().catch(() => "");
			latestError = `${config.label} request failed with status ${response.status}${
				message ? `: ${message.slice(0, 180)}` : "."
			}`;

			const shouldRetryWithFallbackKey =
				(response.status === 401 || response.status === 403) &&
				index < config.keys.length - 1;

			if (shouldRetryWithFallbackKey) {
				continue;
			}

			return {
				data: null,
				error: latestError,
				lastModified: response.headers.get("last-modified"),
				lastModifiedInMinutes: response.headers.get("last-modifiedinminutes"),
			};
		} catch (error) {
			latestError =
				error instanceof Error
					? `${config.label} request failed: ${error.message}`
					: `${config.label} request failed due to an unknown error.`;
		}
	}

	return {
		data: null,
		error: latestError,
		lastModified: null,
		lastModifiedInMinutes: null,
	};
}

export async function getAirports() {
	const response = await requestJson<SwedaviaAirport[]>("airport", "/airports");

	return {
		...response,
		data: (response.data ?? [])
			.map(normalizeAirport)
			.filter((airport): airport is SwedaviaAirport => Boolean(airport))
			.sort((left, right) => left.IATA.localeCompare(right.IATA)),
	};
}

export async function getLanguages() {
	const response = await requestJson<SwedaviaLanguage[]>("airport", "/languages");

	return {
		...response,
		data: (response.data ?? [])
			.map(normalizeLanguage)
			.filter((language): language is SwedaviaLanguage => Boolean(language)),
	};
}

export async function getFlightBoard(
	airport: string,
	date: string,
	direction: FlightDirection,
) {
	const response = await requestJson<{
		From?: string;
		To?: string;
		NumberOfFlights?: number;
		Flights?: SwedaviaFlight[];
		from?: JsonRecord;
		to?: JsonRecord;
		numberOfFlights?: number;
		flights?: SwedaviaFlight[];
	}>("flight", `/${airport}/${direction}/${date}`);
	const payload = asRecord(response.data);
	const from = readObject(payload, "From", "from");
	const to = readObject(payload, "To", "to");
	const flights = readArray(payload, "Flights", "flights")
		.map(normalizeFlight)
		.filter((flight): flight is SwedaviaFlight => Boolean(flight));

	return {
		title:
			direction === "departures"
				? readString(
						from,
						"DepartureAirportEnglish",
						"departureAirportEnglish",
						"DepartureAirportSwedish",
						"departureAirportSwedish",
					) || airport
				: readString(
						to,
						"ArrivalAirportEnglish",
						"arrivalAirportEnglish",
						"ArrivalAirportSwedish",
						"arrivalAirportSwedish",
					) || airport,
		numberOfFlights:
			readNumber(payload, "NumberOfFlights", "numberOfFlights") ?? flights.length,
		flights,
		lastModified: response.lastModified,
		lastModifiedInMinutes: response.lastModifiedInMinutes,
		error: response.error,
	};
}

export async function getWaitTimes(airport: string) {
	if (!SWEDAVIA_WAITTIME_SUPPORTED_AIRPORTS.has(airport)) {
		return {
			data: [] as SwedaviaWaitTime[],
			error: null,
			lastModified: null,
			lastModifiedInMinutes: null,
		};
	}

	const response = await requestJson<SwedaviaWaitTime[] | SwedaviaWaitTimeEnvelope>(
		"wait",
		`/${airport}`,
	);
	const payload = asRecord(response.data);
	const waitTimes = Array.isArray(response.data)
		? response.data
		: readArray(payload, "waitTimes", "WaitTimes");

	return {
		...response,
		data: waitTimes
			.map(normalizeWaitTime)
			.filter((waitTime): waitTime is SwedaviaWaitTime => Boolean(waitTime)),
	};
}

export async function getWaitTimesForFlight(
	airport: string,
	flightId: string,
	date: string,
) {
	if (!flightId || !SWEDAVIA_WAITTIME_SUPPORTED_AIRPORTS.has(airport)) {
		return {
			data: [] as SwedaviaWaitTime[],
			error: null,
			lastModified: null,
			lastModifiedInMinutes: null,
		};
	}

	const response = await requestJson<SwedaviaWaitTime[] | SwedaviaWaitTimeEnvelope>(
		"wait",
		`/${airport}/flights`,
		{
			flightid: flightId,
			date,
		},
	);
	const payload = asRecord(response.data);
	const waitTimes = Array.isArray(response.data)
		? response.data
		: readArray(payload, "waitTimes", "WaitTimes");

	return {
		...response,
		data: waitTimes
			.map(normalizeWaitTime)
			.filter((waitTime): waitTime is SwedaviaWaitTime => Boolean(waitTime)),
	};
}

export async function getDestinations(airport: string) {
	const response = await requestJson<{
		CityDestinations?: SwedaviaDestination[];
	}>("airport", `/${airport}/destinations`, {
		startMonth: 0,
		endMonth: 2,
		minimumDepartures: 0,
	});

	return {
		...response,
		data: (response.data?.CityDestinations ?? [])
			.map(normalizeDestination)
			.filter(
				(destination): destination is SwedaviaDestination => Boolean(destination),
			),
	};
}

export async function getParkingLots(airport: string) {
	const response = await requestJson<{
		CarParks?: SwedaviaParkingLot[];
		BookingInformationLink?: string;
	}>("airport", `/${airport}/parkinglots`);
	const shouldSuppressParkingError =
		response.error !== null &&
		(/status 404/i.test(response.error) || /status 500/i.test(response.error));

	return {
		...response,
		data: (response.data?.CarParks ?? [])
			.map(normalizeParkingLot)
			.filter((lot): lot is SwedaviaParkingLot => Boolean(lot)),
		bookingInformationLink: response.data?.BookingInformationLink ?? null,
		error: shouldSuppressParkingError ? null : response.error,
	};
}

export async function getRestaurants(airport: string, langcode: string) {
	const response = await requestJson<SwedaviaPointOfInterest[]>(
		"airport",
		`/${airport}/restaurants`,
		{ langcode },
	);

	return {
		...response,
		data: (response.data ?? [])
			.map(normalizePointOfInterest)
			.filter((point): point is SwedaviaPointOfInterest => Boolean(point)),
	};
}

export async function getServices(airport: string, langcode: string) {
	const response = await requestJson<SwedaviaPointOfInterest[]>(
		"airport",
		`/${airport}/services`,
		{ langcode },
	);

	return {
		...response,
		data: (response.data ?? [])
			.map(normalizePointOfInterest)
			.filter((point): point is SwedaviaPointOfInterest => Boolean(point)),
	};
}

export async function getShops(airport: string, langcode: string) {
	const response = await requestJson<SwedaviaPointOfInterest[]>(
		"airport",
		`/${airport}/shops`,
		{ langcode },
	);

	return {
		...response,
		data: (response.data ?? [])
			.map(normalizePointOfInterest)
			.filter((point): point is SwedaviaPointOfInterest => Boolean(point)),
	};
}

export async function getAirlines(
	airport: string,
	direction: FlightDirection,
) {
	const response = await requestJson<SwedaviaAirline[]>("airport", "/airlines", {
		airport,
		direction: direction === "departures" ? "D" : "A",
	});

	return {
		...response,
		data: (response.data ?? [])
			.map(normalizeAirline)
			.filter((airline) => airline.Name || airline.IATA || airline.ICAO),
	};
}

export async function getFlightSearchDashboard(input: {
	airport: string;
	date: string;
	direction: FlightDirection;
	flightId: string;
	langcode: string;
}) {
	const [
		airports,
		languages,
		board,
		waitTimes,
		waitTimesForFlight,
		destinations,
		parking,
		restaurants,
		services,
		shops,
		airlines,
	] = await Promise.all([
		getAirports(),
		getLanguages(),
		getFlightBoard(input.airport, input.date, input.direction),
		getWaitTimes(input.airport),
		getWaitTimesForFlight(input.airport, input.flightId, input.date),
		getDestinations(input.airport),
		getParkingLots(input.airport),
		getRestaurants(input.airport, input.langcode),
		getServices(input.airport, input.langcode),
		getShops(input.airport, input.langcode),
		getAirlines(input.airport, input.direction),
	]);

	const errors = [
		airports.error,
		languages.error,
		board.error,
		waitTimes.error,
		destinations.error,
		parking.error,
		restaurants.error,
		services.error,
		shops.error,
		airlines.error,
	].filter(Boolean) as string[];

	return {
		airports: airports.data.length > 0 ? airports.data : SWEDAVIA_AIRPORTS,
		languages: languages.data,
		board: {
			title: board.title,
			numberOfFlights: board.numberOfFlights,
			flights: board.flights,
			lastModified: board.lastModified,
			lastModifiedInMinutes: board.lastModifiedInMinutes,
		},
		waitTimes: waitTimes.data,
		waitTimesForFlight: waitTimesForFlight.data,
		destinations: destinations.data,
		parkingLots: parking.data,
		parkingBookingLink: parking.bookingInformationLink,
		restaurants: restaurants.data,
		services: services.data,
		shops: shops.data,
		airlines: airlines.data,
		errors,
	} satisfies FlightSearchDashboard;
}
