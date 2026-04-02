import type { SearchSummaryStat } from "../utils/FlightSearchPageUtils";

function SearchStat({ label, value, description }: SearchSummaryStat) {
	return (
		<div className="rounded-[1.4rem] border border-border bg-surface/80 p-5 shadow-soft">
			<p className="text-sm text-muted-foreground">{label}</p>
			<p className="mt-3 text-3xl font-semibold tracking-tight text-foreground">
				{value}
			</p>
			<p className="mt-2 text-sm leading-6 text-muted-foreground">
				{description}
			</p>
		</div>
	);
}

type SearchSummaryGridProps = {
	summary: SearchSummaryStat[];
};

export function SearchSummaryGrid({ summary }: SearchSummaryGridProps) {
	return (
		<section className="grid gap-4 lg:grid-cols-4">
			{summary.map((item) => (
				<SearchStat
					key={item.label}
					label={item.label}
					value={item.value}
					description={item.description}
				/>
			))}
		</section>
	);
}
