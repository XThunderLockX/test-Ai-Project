import { NavLink } from "react-router-dom";

const navLink = (to: string, label: string) => (
	<NavLink
		to={to}
		className={({ isActive }) =>
			`block rounded px-3 py-2 text-sm ${isActive ? "bg-indigo-50 text-indigo-700" : "text-neutral-600 hover:bg-neutral-100"}`
		}
	>
		{label}
	</NavLink>
);

export function Sidebar() {
	return (
		<aside className="w-60 shrink-0 border-r bg-white">
			<div className="px-4 py-4 text-lg font-semibold text-indigo-600">SKU Sense</div>
			<nav className="px-2 space-y-1">
				{navLink("/dashboard", "Dashboard")}
				{navLink("/products", "Products")}
				{navLink("/recommendations", "Recommendations")}
				{navLink("/pricing", "Pricing")}
				{navLink("/analytics", "Analytics")}
				{navLink("/settings", "Settings")}
			</nav>
		</aside>
	);
}


