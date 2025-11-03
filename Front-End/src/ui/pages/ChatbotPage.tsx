import { useState } from "react";
import { apiUrl } from "../../lib/api";

export function ChatbotPage() {
	const [messages, setMessages] = useState<{ role: "user" | "assistant"; content: string }[]>([]);
	const [input, setInput] = useState("");

	async function send() {
		const text = input.trim();
		if (!text) return;
		setMessages((m) => [...m, { role: "user", content: text }]);
		setInput("");
		const res = await fetch(apiUrl("/chat"), {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ message: text }),
		});
		const data = await res.json();
		setMessages((m) => [...m, { role: "assistant", content: data.reply }]);
	}

	return (
		<section className="space-y-4">
			<h1 className="text-2xl font-semibold">Assistant</h1>
			<div className="h-64 overflow-auto rounded border bg-white p-3 space-y-2">
				{messages.map((m, i) => (
					<div key={i} className={m.role === "user" ? "text-right" : "text-left"}>
						<span className={m.role === "user" ? "inline-block rounded bg-indigo-600 text-white px-2 py-1" : "inline-block rounded bg-gray-200 px-2 py-1"}>
							{m.content}
						</span>
					</div>
				))}
			</div>
			<div className="flex gap-2">
				<input className="flex-1 rounded border px-2 py-1" value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask about demand, pricing, products..." />
				<button className="rounded bg-indigo-600 px-3 py-1 text-white" onClick={send}>Send</button>
			</div>
		</section>
	);
}
