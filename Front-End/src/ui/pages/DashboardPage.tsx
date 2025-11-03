import { useQuery } from "@tanstack/react-query";
import { getJson } from "../../lib/api";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";

export function DashboardPage() {
	const { data, isLoading, error } = useQuery({
    queryKey: ["health"],
    queryFn: () => getJson<{ status: string }>("/health"),
	});

	return (
		<section className="space-y-4">
			<h1 className="text-2xl font-semibold">Dashboard</h1>
			{isLoading && <p>Checking API health...</p>}
			{error && <p className="text-red-600">Failed to contact API.</p>}
			{data && <p className="text-green-700">API status: {data.status}</p>}
			<div className="rounded border bg-white p-4">
				<h2 className="font-medium mb-2">Sample Demand Trend</h2>
				<div style={{ width: "100%", height: 240 }}>
					<ResponsiveContainer>
						<LineChart data={[{d:"Mon",v:12},{d:"Tue",v:18},{d:"Wed",v:15},{d:"Thu",v:22},{d:"Fri",v:17}]}> 
							<CartesianGrid strokeDasharray="3 3" />
							<XAxis dataKey="d" />
							<YAxis />
							<Tooltip />
							<Line type="monotone" dataKey="v" stroke="#4f46e5" strokeWidth={2} />
						</LineChart>
					</ResponsiveContainer>
				</div>
			</div>
		</section>
	);
}
