import { ShieldCheck, ShoppingBag, Store, UtensilsCrossed } from "lucide-react";
import type { SwedaviaPointOfInterest } from "@/lib/swedavia";
import { PointList } from "./PointList";

type TerminalGuideSectionProps = {
	restaurants: SwedaviaPointOfInterest[];
	services: SwedaviaPointOfInterest[];
	shops: SwedaviaPointOfInterest[];
};

export function TerminalGuideSection({
	restaurants,
	services,
	shops,
}: TerminalGuideSectionProps) {
	return (
		<section className="rounded-[1.8rem] border border-border bg-surface/80 p-6 shadow-soft">
			<div className="flex items-center gap-3">
				<span className="flex size-11 items-center justify-center rounded-full bg-secondary">
					<Store className="size-5 text-accent" />
				</span>
				<div>
					<h2 className="text-xl font-semibold">Terminal guide</h2>
					<p className="text-sm text-muted-foreground">
						Restaurants, services, and shops in the selected display language.
					</p>
				</div>
			</div>

			<div className="mt-5 grid gap-4 lg:grid-cols-3">
				<PointList
					title="Restaurants"
					icon={<UtensilsCrossed className="size-4 text-primary" />}
					items={restaurants}
					emptyCopy="No restaurant data was returned for this airport."
				/>
				<PointList
					title="Services"
					icon={<ShieldCheck className="size-4 text-accent" />}
					items={services}
					emptyCopy="No service information was returned for this airport."
				/>
				<PointList
					title="Shops"
					icon={<ShoppingBag className="size-4 text-primary" />}
					items={shops}
					emptyCopy="No shop information was returned for this airport."
				/>
			</div>
		</section>
	);
}
