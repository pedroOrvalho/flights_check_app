import type { ReactNode } from "react";
import type { SwedaviaPointOfInterest } from "@/lib/swedavia";
import { collectPointMeta, createStableKey } from "../utils/FlightSearchPageUtils";

type PointListProps = {
	title: string;
	icon: ReactNode;
	items: SwedaviaPointOfInterest[];
	emptyCopy: string;
};

export function PointList({ title, icon, items, emptyCopy }: PointListProps) {
	return (
		<section className="rounded-[1.5rem] border border-border bg-surface/80 p-5">
			<div className="flex items-center gap-3">
				<span className="flex size-10 items-center justify-center rounded-full bg-secondary text-foreground">
					{icon}
				</span>
				<div>
					<h3 className="text-lg font-semibold">{title}</h3>
					<p className="text-sm text-muted-foreground">
						Live airport information from Swedavia.
					</p>
				</div>
			</div>

			<div className="mt-5 space-y-4">
				{items.length > 0 ? (
					items.slice(0, 4).map((item, index) => (
						<div
							key={createStableKey(title, index, [
								item.Id,
								item.Name,
								item.Location?.TerminalName,
								item.Location?.Place,
							])}
							className="border-t border-border pt-4 first:border-t-0 first:pt-0"
						>
							<p className="font-semibold text-foreground">{item.Name}</p>
							<p className="mt-1 text-sm text-muted-foreground">
								{collectPointMeta(item) || "Terminal details unavailable"}
							</p>
							{item.OpeningHours ? (
								<p className="mt-2 text-sm text-foreground">{item.OpeningHours}</p>
							) : null}
						</div>
					))
				) : (
					<p className="text-sm leading-6 text-muted-foreground">{emptyCopy}</p>
				)}
			</div>
		</section>
	);
}
