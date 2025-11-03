export function RecommendationsPage() {
	const bundles = [
		{ id: 1, items: ["SKU-001", "SKU-003"], uplift: "+12%" },
		{ id: 2, items: ["SKU-002", "SKU-003"], uplift: "+8%" },
	];

	return (
		<section className="space-y-6">
			<h1 className="text-2xl font-semibold">Recommendations</h1>
			<div className="grid gap-4 md:grid-cols-2">
				{bundles.map(b => (
					<div key={b.id} className="rounded border bg-white p-4">
						<h2 className="font-medium">Bundle #{b.id}</h2>
						<p className="text-sm text-neutral-600">Items: {b.items.join(", ")}</p>
						<p className="text-sm text-green-700">Expected uplift: {b.uplift}</p>
					</div>
				))}
			</div>
		</section>
	);
}


