"use client";

import { LaptopMinimal, MoonStar, SunMedium } from "lucide-react";
import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";

type ModeToggleProps = {
	className?: string;
};

export function ModeToggle({ className }: ModeToggleProps) {
	const { setTheme, theme } = useTheme();
	const mounted = useSyncExternalStore(
		() => () => undefined,
		() => true,
		() => false,
	);

	const options = [
		{
			label: "Light",
			value: "light",
			icon: SunMedium,
		},
		{
			label: "Dark",
			value: "dark",
			icon: MoonStar,
		},
		{
			label: "System",
			value: "system",
			icon: LaptopMinimal,
		},
	] as const;

	return (
		<div
			className={`inline-flex items-center gap-1 rounded-full border border-border bg-panel/90 p-1 shadow-soft backdrop-blur ${
				className ?? ""
			}`}
		>
			{options.map(({ label, value, icon: Icon }) => {
				const isActive = mounted ? theme === value : value === "system";

				return (
					<button
						key={value}
						type="button"
						onClick={() => setTheme(value)}
						className={`inline-flex h-9 items-center gap-2 rounded-full px-3 text-sm font-medium transition ${
							isActive
								? "bg-primary text-primary-foreground shadow-soft"
								: "text-muted-foreground hover:bg-secondary hover:text-foreground"
						}`}
						aria-pressed={isActive}
					>
						<Icon className="size-4" />
						<span className="hidden sm:inline">{label}</span>
					</button>
				);
			})}
		</div>
	);
}
