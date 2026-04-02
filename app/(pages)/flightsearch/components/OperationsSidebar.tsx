import { ArrowRight, CarFront, ShieldCheck } from "lucide-react";
import type { SwedaviaParkingLot, SwedaviaWaitTime } from "@/lib/swedavia";
import { createStableKey, toDisplayDate, waitTimeLabel } from "../utils/FlightSearchPageUtils";

type OperationsSidebarProps = {
	flightId: string;
	queueView: SwedaviaWaitTime[];
	parkingLots: SwedaviaParkingLot[];
	parkingBookingLink: string | null;
};

export function OperationsSidebar({
	flightId,
	queueView,
	parkingLots,
	parkingBookingLink,
}: OperationsSidebarProps) {
	const separator = " • ";

	return (
		<div className="space-y-6">
			<section className="rounded-[1.8rem] border border-border bg-surface/80 p-6 shadow-soft">
				<div className="flex items-center gap-3">
					<span className="flex size-11 items-center justify-center rounded-full bg-secondary">
						<ShieldCheck className="size-5 text-accent" />
					</span>
					<div>
						<h2 className="text-xl font-semibold">Security wait times</h2>
						<p className="text-sm text-muted-foreground">
							{flightId
								? "Flight-specific queues when Swedavia can map the departure gate."
								: "Current checkpoint estimates for the selected airport."}
						</p>
					</div>
				</div>

				<div className="mt-5 space-y-3">
					{queueView.length > 0 ? (
						queueView.map((checkpoint, index) => (
							<div
								key={createStableKey("checkpoint", index, [
									checkpoint.Id,
									checkpoint.QueueName,
									checkpoint.Terminal,
								])}
								className="rounded-[1.25rem] border border-border bg-surface/75 p-4"
							>
								<div className="flex items-start justify-between gap-4">
									<div>
										<p className="font-semibold text-foreground">
											{checkpoint.QueueName || "Security checkpoint"}
										</p>
										<p className="mt-1 text-sm text-muted-foreground">
											{checkpoint.Terminal
												? `Terminal ${checkpoint.Terminal}`
												: "Terminal not specified"}
											{checkpoint.IsFastTrack ? " • Fast Track" : ""}
										</p>
									</div>
									<span className="rounded-full bg-secondary px-3 py-2 text-sm font-semibold text-foreground">
										{waitTimeLabel(
											checkpoint.CurrentProjectedWaitTime,
											checkpoint.Overflow,
										)}
									</span>
								</div>
								<p className="mt-3 text-sm text-muted-foreground">
									Measured {toDisplayDate(checkpoint.CurrentTime || null)}
								</p>
							</div>
						))
					) : (
						<p className="text-sm leading-6 text-muted-foreground">
							No security estimate was returned for this selection.
						</p>
					)}
				</div>
			</section>

			<section className="rounded-[1.8rem] border border-border bg-surface/80 p-6 shadow-soft">
				<div className="flex items-center gap-3">
					<span className="flex size-11 items-center justify-center rounded-full bg-secondary">
						<CarFront className="size-5 text-primary" />
					</span>
					<div>
						<h2 className="text-xl font-semibold">Parking</h2>
						<p className="text-sm text-muted-foreground">
							Availability and parking product names from Swedavia AirportInfo.
						</p>
					</div>
				</div>

				<div className="mt-5 space-y-3">
					{parkingLots.length > 0 ? (
						parkingLots.slice(0, 6).map((lot, index) => (
							<div
								key={createStableKey("parking", index, [
									lot.CarParkName,
									lot.Terminal,
									lot.CategoryName,
									lot.ProductLabel,
								])}
								className="flex items-start justify-between gap-4 rounded-[1.25rem] border border-border bg-surface/75 p-4"
							>
								<div>
									<p className="font-semibold text-foreground">
										{lot.CarParkName || "Parking option"}
									</p>
									<p className="mt-1 text-sm text-muted-foreground">
										{[
											lot.CategoryName,
											lot.ProductLabel,
											lot.Terminal ? `Terminal ${lot.Terminal}` : null,
										]
											.filter(Boolean)
											.join(separator)}
									</p>
									{lot.TransferMethod || lot.TransferType ? (
										<p className="mt-2 text-sm text-muted-foreground">
											Transfer: {[lot.TransferMethod, lot.TransferType]
												.filter(Boolean)
												.join(separator)}
										</p>
									) : null}
								</div>
								<span
									className={`rounded-full px-3 py-2 text-sm font-semibold ${
										lot.IsSoldOut
											? "bg-destructive/15 text-destructive"
											: "bg-accent/15 text-accent"
									}`}
								>
									{lot.IsSoldOut ? "Sold out" : "Available"}
								</span>
							</div>
						))
					) : (
						<p className="text-sm leading-6 text-muted-foreground">
							No parking data was returned for this airport.
						</p>
					)}
				</div>

				{parkingBookingLink ? (
					<a
						href={parkingBookingLink}
						target="_blank"
						rel="noreferrer"
						className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-hover"
					>
						Open Swedavia parking booking
						<ArrowRight className="size-4" />
					</a>
				) : null}
			</section>
		</div>
	);
}
