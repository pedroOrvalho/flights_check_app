import Link from "next/link";

export default function Home() {
	return (
		<div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
			<Link
				className="rounded-md bg-blue-500 px-4 py-2 text-white hover:bg-blue-600"
				href="/fligthTracker"
			>
				TO FLIGHT TRACKER
			</Link>
		</div>
	);
}
