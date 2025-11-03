import { useState } from "react";
import { apiUrl } from "../../lib/api";

export function RecommendersPage() {
	const [quantityResp, setQuantityResp] = useState<any>(null);
	const [productResp, setProductResp] = useState<any>(null);
	const [pricingResp, setPricingResp] = useState<any>(null);

	async function runQuantity() {
		const res = await fetch(apiUrl("/recommender/quantity"), {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ sku: "SKU-001", recentDemand: 50 }),
		});
		setQuantityResp(await res.json());
	}

	async function runProduct() {
		const res = await fetch(apiUrl("/recommender/product"), {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ userId: "u-123" }),
		});
		setProductResp(await res.json());
	}

	async function runPricing() {
		const res = await fetch(apiUrl("/recommender/pricing"), {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ currentPrice: 19.99, priceElasticity: -1.2 }),
		});
		setPricingResp(await res.json());
	}

	return (
		<section className="space-y-6">
			<h1 className="text-2xl font-semibold">Recommenders</h1>
			<div className="grid gap-6 md:grid-cols-3">
				<div className="rounded border bg-white p-4">
					<h2 className="font-medium mb-2">Quantity</h2>
					<button className="rounded bg-indigo-600 px-3 py-1 text-white" onClick={runQuantity}>Run</button>
					<pre className="mt-3 text-xs whitespace-pre-wrap">{JSON.stringify(quantityResp, null, 2)}</pre>
				</div>
				<div className="rounded border bg-white p-4">
					<h2 className="font-medium mb-2">Product</h2>
					<button className="rounded bg-indigo-600 px-3 py-1 text-white" onClick={runProduct}>Run</button>
					<pre className="mt-3 text-xs whitespace-pre-wrap">{JSON.stringify(productResp, null, 2)}</pre>
				</div>
				<div className="rounded border bg-white p-4">
					<h2 className="font-medium mb-2">Pricing</h2>
					<button className="rounded bg-indigo-600 px-3 py-1 text-white" onClick={runPricing}>Run</button>
					<pre className="mt-3 text-xs whitespace-pre-wrap">{JSON.stringify(pricingResp, null, 2)}</pre>
				</div>
			</div>
		</section>
	);
}
