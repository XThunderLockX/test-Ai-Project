export function ProductsPage() {
	const products = [
		{ sku: "SKU-001", name: "Wireless Mouse", stock: 120, price: 19.99 },
		{ sku: "SKU-002", name: "Mechanical Keyboard", stock: 45, price: 79.0 },
		{ sku: "SKU-003", name: "USB-C Cable", stock: 350, price: 9.5 },
	];

	return (
		<section className="space-y-6">
			<h1 className="text-2xl font-semibold">Products</h1>
			<div className="overflow-hidden rounded border bg-white">
				<table className="w-full text-sm">
					<thead className="bg-neutral-50">
						<tr>
							<th className="px-4 py-2 text-left">SKU</th>
							<th className="px-4 py-2 text-left">Name</th>
							<th className="px-4 py-2 text-right">Stock</th>
							<th className="px-4 py-2 text-right">Price</th>
						</tr>
					</thead>
					<tbody>
						{products.map(p => (
							<tr key={p.sku} className="border-t">
								<td className="px-4 py-2">{p.sku}</td>
								<td className="px-4 py-2">{p.name}</td>
								<td className="px-4 py-2 text-right">{p.stock}</td>
								<td className="px-4 py-2 text-right">${p.price.toFixed(2)}</td>
							</tr>
						))}
					</tbody>
				</table>
			</div>
		</section>
	);
}


