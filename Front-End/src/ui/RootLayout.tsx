import { Outlet } from "react-router-dom";
import { Sidebar } from "./layout/Sidebar";

export function RootLayout() {
	return (
		<div className="min-h-screen bg-neutral-50 text-neutral-900 flex">
			<Sidebar />
			<main className="flex-1 px-8 py-8">
				<Outlet />
			</main>
		</div>
	);
}
