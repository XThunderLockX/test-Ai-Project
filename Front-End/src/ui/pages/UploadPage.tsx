import { useState } from "react";
import { apiUrl } from "../../lib/api";

export function UploadPage() {
	const [file, setFile] = useState<File | null>(null);
	const [result, setResult] = useState<any>(null);

	async function onSubmit(e: React.FormEvent) {
		e.preventDefault();
		if (!file) return;
		const form = new FormData();
		form.append("file", file);
		const res = await fetch(apiUrl("/upload/csv"), { method: "POST", body: form });
		setResult(await res.json());
	}

	return (
		<section className="space-y-4">
			<h1 className="text-2xl font-semibold">Upload CSV</h1>
			<form onSubmit={onSubmit} className="space-y-3">
				<input type="file" accept=".csv" onChange={(e) => setFile(e.target.files?.[0] || null)} />
				<div>
					<button className="rounded bg-indigo-600 px-3 py-1 text-white" disabled={!file}>Upload</button>
				</div>
			</form>
			{result && <pre className="text-xs whitespace-pre-wrap">{JSON.stringify(result, null, 2)}</pre>}
		</section>
	);
}
