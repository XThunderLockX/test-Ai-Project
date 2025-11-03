export function SettingsPage() {
	return (
		<section className="space-y-6">
			<h1 className="text-2xl font-semibold">Settings</h1>
			<div className="rounded border bg-white p-4 space-y-3">
				<div>
					<label className="block text-sm text-neutral-600">Organization Name</label>
					<input className="mt-1 w-full rounded border px-2 py-1" defaultValue="Acme Retail" />
				</div>
				<div>
					<label className="block text-sm text-neutral-600">Currency</label>
					<select className="mt-1 w-full rounded border px-2 py-1">
						<option>USD</option>
						<option>EUR</option>
						<option>TND</option>
					</select>
				</div>
				<button className="rounded bg-indigo-600 px-3 py-1 text-white">Save</button>
			</div>
		</section>
	);
}


