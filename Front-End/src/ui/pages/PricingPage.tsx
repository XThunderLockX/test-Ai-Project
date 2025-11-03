export function PricingPage() {
	const suggestions = [
		{ sku: "SKU-001", current: 19.99, suggested: 21.0 },
		{ sku: "SKU-002", current: 79.0, suggested: 76.5 },
	];

	return (
		<section className="space-y-6">
			<h1 className="text-2xl font-semibold">Dynamic Pricing</h1>
			<div className="overflow-hidden rounded border bg-white">
				<table className="w-full text-sm">
					<thead className="bg-neutral-50">
						<tr>
							<th className="px-4 py-2 text-left">SKU</th>
							<th className="px-4 py-2 text-right">Current</th>
							<th className="px-4 py-2 text-right">Suggested</th>
						</tr>
					</thead>
					<tbody>
						{suggestions.map(s => (
							<tr key={s.sku} className="border-t">
								<td className="px-4 py-2">{s.sku}</td>
								<td className="px-4 py-2 text-right">${s.current.toFixed(2)}</td>
								<td className="px-4 py-2 text-right">${s.suggested.toFixed(2)}</td>
							</tr>
						))}
					</tbody>
				</table>
			</div>
		</section>
	);
}


