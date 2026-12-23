import { chromium } from "@playwright/test";
import assert from "node:assert/strict";
import data from "./public/pack.json" with { type: "json" };
const { bank } = data;
const browser = await chromium.launch({ channel: "msedge" });
try {
	const ctx = await browser.newContext({
		viewport: { width: 1280, height: 850 },
	});
	let p = await ctx.newPage();
	const base = process.argv[2] || "http://127.0.0.1:4173/";
	const errors = [];
	function watch() {
		p.on("requestfailed", (r) => console.log(r.url()));
		p.setDefaultTimeout(12000);
		p.on("pageerror", (e) => errors.push(e.message));
		p.on("console", (m) => {
			if (m.type() === "error") errors.push(m.text());
		});
	}
	watch();
	const click = (text) => p.getByText(text, { exact: true }).first().click();
	const profile = () =>
		p.evaluate(() =>
			JSON.parse(localStorage.getItem("ilmraah.v2")).find(
				(x) => x.id === localStorage.active,
			),
		);
	const shot = async (name) => {
		assert.ok(await p.evaluate(() => document.body.scrollWidth <= innerWidth));
		await p.screenshot({ path: name + ".png" });
	};
	const create = async (name) => {
		await p.locator("[name=name]").fill(name);
		await click("Start learning");
	};
	await p.goto(base);
	await p.locator(".motto").waitFor();
	await p.locator(".row button").nth(1).click();
	await p.locator(".burst").first().waitFor({ state: "attached" });
	await p.waitForTimeout(700);
	await p.emulateMedia({ reducedMotion: "reduce" });
	await p.locator(".row button").first().click();
	assert.equal(await p.locator(".burst").count(), 0);
	await p.emulateMedia({ reducedMotion: "no-preference" });
	await shot("welcome");
	await p.setViewportSize({ width: 375, height: 812 });
	await p.waitForTimeout(800);
	await shot("welcome-mobile");
	await p.setViewportSize({ width: 1280, height: 850 });
	await create("Ali");
	await shot("home");
	await p.waitForFunction(() => !!navigator.serviceWorker.controller);
	await click("Downloads");
	await click("Save for offline");
	await p.getByText(/Offline ready/).waitFor();
	await ctx.setOffline(true);
	await p.reload();
	await p.waitForTimeout(500);
	console.log(p.url(), await p.locator("body").innerText(), errors);
	await click("Lessons");
	await p.getByText("Addition").first().click();
	for (let i = 0; i < 2; i++) {
		await p.locator("form input").fill(bank[i * 6].a);
		await click("Check answer");
		await click("Next");
	}
	await click("Complete & continue");
	await click("Practice");

	await click("Start quiz · 10");
	await p.setViewportSize({ width: 375, height: 812 });
	for (let i = 0; i < 10; i++) {
		const s = (await profile()).quiz,
			q = bank[s.ids.at(-1)];
		if (q.choices) await click(q.a.split("|")[0]);
		else await p.locator("form input").fill(q.a);
		if (!i) {
			for (const lang of ["1", "2", "0"]) {
				await p.locator("header select").selectOption(lang);
				assert.equal((await profile()).quiz.draft, q.a);
				assert.equal(
					await p.locator("html").getAttribute("dir"),
					lang === "0" ? "ltr" : "rtl",
				);
				await shot("quiz" + lang);
			}
			await p.reload();
		}
		await click("Check answer");
		await click("Next");
	}
	await click("10/10");
	await p.close();
	p = await ctx.newPage();
	watch();
	await p.setViewportSize({ width: 375, height: 812 });
	await p.goto(base);
	await shot("mobile");
	assert.equal((await profile()).results[0].score, 10);
	const settings = async () => {
		await p.getByLabel("Settings").click();
		await click("Switch learner");
	};
	await settings();
	await create("Sara");
	assert.equal((await profile()).h.length, 0);
	await click("Lessons");
	await p.getByText("Multiplication").first().click();
	await p
		.getByText("Practise · 3")
		.first()
		.waitFor({ timeout: 100 })
		.catch(() => {});
	await click("Lessons");
	await p.getByText("Practise · 3").nth(2).click();
	for (let i = 0; i < 3; i++) {
		await p.locator("form input").fill("0");
		await click("Check answer");
		await click("Next");
	}
	await click("Review lesson");
	assert.equal((await profile()).lesson, 2);
	await settings();
	await p.getByRole("button", { name: /Ali/ }).first().click();
	await p.reload();
	assert.equal((await profile()).h.length, 12);
	await click("Home");
	for (let i = 1; i < 6; i++) {
		await p.locator(".courses button").nth(i).click();
		await p.locator(".topic").first().click();
		await p.getByLabel("Bookmark").click();
		await click("Check your understanding");
		for (let j = 0; j < 2; j++) {
			await p.locator(".choice").first().click();
			if (!j) await p.reload();
			await click("Next");
		}
		assert.ok((await profile()).read.includes((i - 1) * 4));
		await click("Home");
	}
	await click("Practice");
	await p.locator(".exams button").nth(2).click();
	for (let j = 0; j < 8; j++) {
		await p.locator(".choice").first().click();
		if (j === 2) await p.reload();
		await click("Next");
	}
	assert.equal((await profile()).exams[3].pos, 8);
	await click("Lessons");
	await p.locator("input[type=search]").fill("water");
	assert.equal(await p.locator(".courses button").count(), 1);
	await click("Progress");
	await shot("progress");
	console.log("PASS all subjects, offline practice, search and science quiz");
	assert.deepEqual(errors, []);
	console.log(
		"PASS offline reload, lessons, quiz, RTL, persistence, revision, isolation",
	);
} finally {
	await browser.close();
}
