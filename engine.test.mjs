import { test } from "node:test";
import assert from "node:assert/strict";
import { check, pick, stats } from "./engine.ts";
import data from "./public/pack.json" with { type: "json" };
const { bank } = data;
test("72 unique items and solutions", () => {
	assert.equal(new Set(bank.map((q) => q.id)).size, 72);
	for (const q of bank) {
		const [x, y] = q.visual || [];
		const n = q.p.split("\n")[1]?.match(/\d+/g)?.map(Number) || [];
		const [a, b, c, d] = n;
		if (q.t === 0) assert.equal(q.a, x + "/" + y);
		if (q.t === 1) assert.equal(q.a, q.choices[Number(x >= y)]);
		if (q.t === 2) assert.equal(+q.a, (a * c) / b);
		if (q.t === 3)
			assert.equal(q.a, a * d === b * c ? "=" : a * d > b * c ? ">" : "<");
		if (q.t === 4) {
			let m = a,
				k = b;
			while (k) [m, k] = [k, m % k];
			assert.equal(q.a, a / m + "/" + b / m);
		}
		if (q.t === 5)
			assert.ok(
				check(q, a * d + (q.p.includes("−") ? -1 : 1) * b * c + "/" + b * d),
			);
	}
});
test("fraction syntax and equality", () => {
	const q = { a: "1/2", t: 0 };
	assert.ok(check(q, "2/4"));
	for (const s of ["1/0", "2/", "1//2", "0/0"]) assert.equal(check(q, s), null);
	assert.equal(check({ ...q, t: 4 }, "2/4"), false);
});
test("adaptation and recovery", () => {
	const s = { ids: [], answers: [], topic: 2 },
		h = [];
	for (const d of [1, 1, 2, 2, 1, 1, 2, 2, 0]) {
		const q = bank[pick(bank, s, h)];
		assert.equal(q.d, d);
		const ok = ![2, 3].includes(h.length);
		s.ids.push(q.id);
		s.answers.push(ok ? q.a : "0");
		h.push({ t: 2, id: q.id, ok });
		if (h.length === 4) assert.ok(stats(h, 2).weak);
	}
	assert.equal(stats(h, 2).rank, 3);
	assert.equal(new Set(s.ids).size, 9);
});
