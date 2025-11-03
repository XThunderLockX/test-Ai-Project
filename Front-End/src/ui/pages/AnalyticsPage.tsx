import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts";

export function AnalyticsPage() {
	const data = [
		{ cat: "Accessories", sales: 3200 },
		{ cat: "Peripherals", sales: 2100 },
		{ cat: "Cables", sales: 1400 },
	];

	return (
		<section className="space-y-6">
			<h1 className="text-2xl font-semibold">Analytics</h1>
			<div className="rounded border bg-white p-4">
				<h2 className="font-medium mb-2">Sales by Category</h2>
				<div style={{ width: "100%", height: 280 }}>
					<ResponsiveContainer>
						<BarChart data={data}>
							<CartesianGrid strokeDasharray="3 3" />
							<XAxis dataKey="cat" />
							<YAxis />
							<Tooltip />
							<Bar dataKey="sales" fill="#4f46e5" />
						</BarChart>
					</ResponsiveContainer>
				</div>
			</div>
		</section>
	);
}


