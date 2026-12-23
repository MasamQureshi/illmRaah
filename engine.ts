export type Q = {
	id: number;
	t: number;
	d: number;
	p: string;
	a: string;
	e: string;
	choices?: string[];
	visual?: number[];
};
export type Attempt = { id: number; t: number; ok: boolean; date: string };
export type Session = {
	ids: number[];
	answers: string[];
	draft: string;
	topic: number;
	size: number;
};
export type Profile = {
	exams?: Record<number, { ids: number[]; pos: number; answers: number[] }>;
	read?: number[];
	marks?: number[];
	lastUnit?: number;
	responses?: Record<number, boolean>;
	drills?: Record<
		number,
		{ order: number[]; flip: boolean; picks: number[]; pos: number }
	>;
	id: string;
	name: string;
	face: number;
	lang: number;
	done: number[];
	lesson: number;
	h: Attempt[];
	results: { uid: string; date: string; score: number; size: number }[];
	quiz?: Session;
	lab: boolean;
	steps: Record<number, number>;
};
export const day = (n = 0) => {
	const d = new Date();
	d.setDate(d.getDate() - n);
	return [
		d.getFullYear(),
		String(d.getMonth() + 1).padStart(2, "0"),
		String(d.getDate()).padStart(2, "0"),
	].join("-");
};
export function check(q: Q, input: string) {
	const s = input.trim();
	if (q.choices) return s === q.a;
	if (!/^\d{1,6}(\/\d{1,6})?$/.test(s)) return null;
	const [a, b = 1] = s.split("/").map(Number),
		[c, d = 1] = q.a.split("/").map(Number);
	if (!b || (!q.a.includes("/") && s.includes("/"))) return null;
	return q.t === 4 ? s === q.a : a * d === b * c;
}
export function stats(h: Attempt[], t = -1) {
	const rows = h.filter((r) => t < 0 || r.t === t),
		n = rows.length,
		correct = rows.filter((r) => r.ok).length,
		rate = n ? Math.round((correct * 100) / n) : 0;
	const recent = rows.slice(-5),
		hits = recent.filter((r) => r.ok).length,
		score = hits / (recent.length || 1);
	return {
		n,
		correct,
		rate,
		hits,
		last: rows.at(-1)?.date,
		weak: recent.length - hits >= 2 && score < 0.8,
		rank: n < 3 ? 0 : score < 0.5 ? 1 : score < 0.8 ? 2 : 3,
	};
}
export function pick(bank: Q[], s: Session, h: Attempt[]) {
	const used = s.ids.map((i) => bank[i]),
		last = used.at(-1);
	let d = 1,
		streak = 0;
	used.forEach((q, i) => {
		const ok = check(q, s.answers[i]);
		streak = ok ? Math.max(0, streak) + 1 : Math.min(0, streak) - 1;
		if (Math.abs(streak) === 2) {
			d = Math.max(0, Math.min(2, q.d + Math.sign(streak)));
			streak = 0;
		}
	});
	const pool = bank.filter((q) => s.topic < 0 || q.t === s.topic);
	const cost = (q: Q) =>
		Number(s.ids.includes(q.id)) * 1000 +
		Math.abs(q.d - d) * 100 +
		Number(h.slice(-8).some((r) => r.id === q.id)) * 10 +
		used.filter((x) => x.t === q.t).length * 3 +
		Number(q.t === last?.t) -
		Number(stats(h, q.t).weak) * 2;
	return pool.sort((a, b) => cost(a) - cost(b))[0].id;
}
