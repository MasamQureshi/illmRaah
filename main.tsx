import {
	PracticeMenu,
	Exam,
	Shelf,
	Course,
	Reader,
	units,
	subjects,
} from "./Courses";
import { Bookmark } from "lucide-react";
import { useState, useEffect, useCallback } from "react";
import { createRoot } from "react-dom/client";
import {
	House,
	BookOpen,
	ChartColumn,
	CloudDownload,
	Shapes,
	ArrowRight,
	Check,
	Settings,
	Wifi,
	WifiOff,
	Medal,
	GraduationCap,
	FlaskConical,
} from "lucide-react";
import {
	check,
	stats,
	pick,
	day,
	type Profile,
	type Q,
	type Session,
} from "./engine";
import "./style.css";
type Pack = { version: number; lessons: string[][]; bank: Q[] };
const faces = ["🦊", "🐼", "🐯", "🐨", "🐣", "🐸"];
const range = (n: number) => Array.from({ length: n }, (_, i) => i);
const topics = range(6);
const nav = [
	"Home|گھر|گھر",
	"Lessons|اسباق|سبق",
	"Practice|مشق|مشق",
	"Progress|پیش رفت|ترقی",
	"Downloads|ڈاؤن لوڈ|ڈاؤن لوڈ",
];
const icons = [House, BookOpen, Shapes, ChartColumn, CloudDownload];
const levels = [
	"Keep practising|مزید مشق|ہور مشق",
	"Review|دہرائیں|دہراؤ",
	"Developing|بہتری جاری|بہتری جاری",
	"Mastered|مہارت|مہارت",
];
function Bar({ a, b, hide = false }: { a: number; b: number; hide?: boolean }) {
	return (
		<div dir="ltr" className="diagram">
			{range(Math.max(1, Math.ceil(a / b))).map((j) => (
				<div className="bar" key={j}>
					{range(b).map((i) => (
						<i key={i} className={j * b + i < a ? "full" : ""} />
					))}
				</div>
			))}
			{!hide && (
				<strong>
					{a}/{b}
				</strong>
			)}
		</div>
	);
}
function Lab({ l, finish }: { l: (s: string) => string; finish: () => void }) {
	const [b, B] = useState(8),
		[sel, S] = useState<number[]>([]),
		[c, C] = useState(1),
		[f, F] = useState(2),
		[guess, G] = useState("");
	const a = sel.length,
		rel = a * f === b * c ? "=" : a * f > b * c ? ">" : "<";
	const toggle = (i: number) => {
		S(sel.includes(i) ? sel.filter((x) => x !== i) : [...sel, i]);
		G("");
		finish();
	};
	const point = (i: number) =>
		[
			100 + 96 * Math.sin((i * 2 * Math.PI) / b),
			100 - 96 * Math.cos((i * 2 * Math.PI) / b),
		].join(" ");
	return (
		<section>
			<h2>{l("Roti lab|روٹی کی تجربہ گاہ|روٹی دی مشق")}</h2>
			<p>
				{l(
					"Ayesha shares 3 of 8 pieces. Tap her share.|عائشہ نے 8 میں سے 3 ٹکڑے بانٹے۔ وہ چنیں۔|عائشہ نے 8 وچوں 3 ٹکڑے ونڈے۔ اوہ چنو۔",
				)}
			</p>
			<div className="grid">
				<div className="center">
					<svg width="210" viewBox="0 0 200 200">
						{range(b).map((i) => (
							<path
								key={i}
								role="button"
								tabIndex={0}
								aria-label={String(i + 1)}
								aria-pressed={sel.includes(i)}
								onClick={() => toggle(i)}
								onKeyDown={(e) => {
									if (["Enter", " "].includes(e.key)) {
										e.preventDefault();
										toggle(i);
									}
								}}
								d={
									"M100 100 L" +
									point(i) +
									" A96 96 0 0 1 " +
									point(i + 1) +
									"Z"
								}
								fill={sel.includes(i) ? "#65381f" : "#eac38a"}
								stroke="white"
								strokeWidth="3"
							/>
						))}
					</svg>
					<h2 dir="ltr">
						{a}/{b} {a === 3 && b === 8 ? "✓" : ""}
					</h2>
					{l("Pieces|ٹکڑے|ٹکڑے")}{" "}
					<select
						value={b}
						onChange={(e) => {
							B(+e.target.value);
							S([]);
							G("");
						}}
					>
						{range(11).map((i) => (
							<option key={i}>{i + 2}</option>
						))}
					</select>{" "}
					<button
						onClick={() => {
							B(8);
							S([]);
							G("");
						}}
					>
						{l("Reset|دوبارہ|فیر")}
					</button>
				</div>
				<div>
					<h3>{l("Equal shares|برابر حصے|برابر حصے")}</h3>
					{[1, 2, 3, 4].map((m) => (
						<Bar key={m} a={a * m} b={b * m} />
					))}
				</div>
			</div>
			<h3>{l("Compare your share|اپنا حصہ جانچیں|اپنا حصہ ویکھو")}</h3>
			<div dir="ltr">
				<Bar a={a} b={b} />
				<Bar a={c} b={f} />
				<input
					aria-label={l("Top|اوپر|اُتے")}
					type="range"
					min="0"
					max={f}
					value={c}
					onChange={(e) => {
						C(+e.target.value);
						G("");
					}}
				/>{" "}
				/{" "}
				<select
					aria-label={l("Bottom|نیچے|تھلے")}
					value={f}
					onChange={(e) => {
						F(+e.target.value);
						C(1);
						G("");
					}}
				>
					{range(11).map((i) => (
						<option key={i}>{i + 2}</option>
					))}
				</select>
				<p>
					{a}/{b}{" "}
					{["<", "=", ">"].map((x) => (
						<button key={x} onClick={() => G(x)}>
							{x}
						</button>
					))}{" "}
					{c}/{f}
				</p>
				{guess && (
					<b>
						{guess === rel ? "✓" : "✗"} {a * f}/{b * f} {rel} {c * b}/{b * f}
					</b>
				)}
			</div>
		</section>
	);
}
const key = "ilmraah.v1";
const get = () => JSON.parse(localStorage.getItem(key) || "[]") as Profile[];
const blank = (name: string, face: number, lang: number): Profile => ({
	name,
	face,
	lang,
	id: crypto.randomUUID(),
	done: [],
	lesson: 0,
	h: [],
	results: [],
	steps: {},
	lab: false,
});
const base = new URL("./", location.href);
const url = new URL("pack.json", base).href;
function App() {
	const [list, set] = useState(get),
		[id, I] = useState(localStorage.active || ""),
		[lang, L] = useState(0),
		[page, P] = useState(location.hash.slice(1) || "0"),
		[pack, K] = useState<Pack>(),
		[saved, D] = useState(0),
		[busy, U] = useState(false),
		[error, E] = useState(false),
		[online, O] = useState(navigator.onLine),
		[face, A] = useState(0);
	const p = list.find((r) => r.id === id),
		lng = p?.lang ?? lang;
	const l = (s: string) => s.split("|")[lng] ?? s;
	const go = (n: number) => {
		location.hash = String(n);
		P(String(n));
		window.scrollTo(0, 0);
	};
	function write(rows: Profile[]) {
		localStorage.setItem(key, JSON.stringify(rows));
		set(rows);
	}
	function update(change: Partial<Profile>) {
		write(list.map((r) => (r.id === id ? { ...r, ...change } : r)));
	}
	function select(r?: Profile) {
		localStorage.active = r?.id || "";
		I(localStorage.active);
		L(lng);
		A(0);
		go(0);
	}
	const load = useCallback(async (save = false) => {
		U(true);
		E(false);
		try {
			const cached = await window.caches?.match(url);
			const response = cached || (await fetch(url, { cache: "no-store" }));
			if (!response.ok) throw Error();
			const data = await response.clone().json();
			if (data.version !== 1) {
				await (await caches.open("ilmraah-lessons")).delete(url);
				throw Error();
			}
			K(data);
			if (save) {
				if (!navigator.serviceWorker?.controller) throw Error();
				await (await caches.open("ilmraah-lessons")).put(url, response);
			}
			if ((save || cached) && navigator.serviceWorker?.controller)
				D((await (await caches.match(url))!.blob()).size);
		} catch {
			E(true);
		} finally {
			U(false);
		}
	}, []);
	useEffect(() => {
		window.onhashchange = () => P(location.hash.slice(1) || "0");
		window.ononline = window.onoffline = () => O(navigator.onLine);
		if ("serviceWorker" in navigator && import.meta.env.PROD) {
			navigator.serviceWorker.oncontrollerchange = () => load();
			navigator.serviceWorker
				.register(new URL("sw.js", base))
				.catch(() => E(true));
		}
		load();
	}, [load]);
	document.documentElement.dir = lng ? "rtl" : "ltr";
	document.documentElement.lang = ["en", "ur", "pa-Arab"][lng];
	const language = (
		<select
			aria-label="Language / زبان"
			value={lng}
			onChange={(e) =>
				p ? update({ lang: +e.target.value }) : L(+e.target.value)
			}
		>
			{["English", "اردو", "پنجابی"].map((x, i) => (
				<option key={x} value={i}>
					{x}
				</option>
			))}
		</select>
	);
	const brand = (
		<b className="brand">
			<img width="42" src="./book.svg" alt="" />
			IlmRaah
		</b>
	);
	const status = !online && (
		<aside>
			{l(
				"Offline · Progress stays here|آف لائن · پیش رفت یہاں محفوظ ہے|آف لائن · ترقی ایتھے محفوظ اے",
			)}
		</aside>
	);
	const form = (
		<form
			onSubmit={(e) => {
				e.preventDefault();
				const name = String(new FormData(e.currentTarget).get("name")).trim();
				if (!name) return;
				if (p) {
					update({ name, face });
					go(0);
				} else {
					const r = blank(name, face, lng);
					write([...list, r]);
					select(r);
				}
			}}
		>
			<label>
				{l("Your nickname|آپ کا نام|تہاڈا ناں")}
				<input
					name="name"
					required
					pattern=".*\S.*"
					maxLength={24}
					defaultValue={p?.name}
				/>
			</label>
			<div className="row">
				{faces.map((x, i) => (
					<button
						type="button"
						key={x}
						aria-pressed={face === i}
						onClick={() => A(i)}
					>
						{x}
					</button>
				))}
			</div>
			<button className="primary">
				{p
					? l("Save|محفوظ کریں|سانبھ لو")
					: l("Start learning|سیکھنا شروع کریں|سکھنا شروع کرو")}
				<ArrowRight />
			</button>
		</form>
	);
	const demo = l("Demo learner|نمونہ طالب علم|نمونہ شاگرد");
	const privacy = l(
		"Anyone using this browser can open these profiles. Clearing site data erases progress.|یہ پروفائل ہر صارف کھول سکتا ہے۔ براؤزر کا ڈیٹا صاف کرنے سے پیش رفت مٹ جائے گی۔|ایہ پروفائل ہر کوئی کھول سکدا اے۔ ڈیٹا صاف کرن نال ترقی مٹ جائے گی۔",
	);
	if (!p)
		return (
			<main>
				<header>
					{brand}
					{language}
				</header>
				{status}
				<div className="welcome">
					<div>
						<small>
							{l(
								"GRADE 5    /    SIX SUBJECTS|جماعت پنجم   /   چھ مضامین|پنجویں جماعت   /   چھ مضمون",
							)}
						</small>
						<h1>
							{l(
								"Education Beyond Connectivity|انٹرنیٹ کے بغیر بھی تعلیم|انٹرنیٹ توں بناں وی تعلیم",
							)}
						</h1>
						<p>
							{l(
								"Learn at your own pace, in your language. Even offline.|اپنی رفتار اور زبان میں سیکھیں، انٹرنیٹ کے بغیر بھی۔|اپنی رفتار تے بولی وچ سکھو، نیٹ توں بناں وی۔",
							)}
						</p>
						<img src="./hills.svg" width="100%" alt="" />
					</div>
					<section>
						<h2>
							{l(
								"Who’s learning today?|آج کون سیکھ رہا ہے؟|اج کون سکھ ریا اے؟",
							)}
						</h2>
						{list.map((r) => (
							<button key={r.id} onClick={() => select(r)}>
								{faces[r.face]} {r.name} {r.id === "demo" && demo}
							</button>
						))}
						{form}
						{!list.some((r) => r.id === "demo") && (
							<button
								onClick={() => {
									const r = blank("Ayesha", 1, lng);
									r.id = "demo";
									r.done = [0, 1];
									r.lesson = 2;
									r.h = range(6).map((i) => ({
										t: i % 2,
										id: i,
										ok: i !== 3,
										date: day(1),
									}));
									r.results = [
										{ uid: "example", date: day(1), score: 5, size: 6 },
									];
									write([...list, r]);
									select(r);
								}}
							>
								{demo}
							</button>
						)}
						<p>{privacy}</p>
					</section>
				</div>
			</main>
		);
	const a = stats(p.h),
		data = topics.map((t) => stats(p.h, t)),
		weak = topics
			.filter((t) => data[t].weak)
			.sort((i, j) => data[i].hits - data[j].hits),
		master = data.filter((x) => x.rank === 3).length;
	const t = p.lesson,
		lesson = pack?.lessons[t],
		s = p.quiz,
		step = p.steps[t] || 0;
	const name = (i: number) => l(pack!.lessons[i][0]);
	const props = { p, l, go, update };
	const last = p.lastUnit;
	const open = (i: number) => {
		update({ lesson: i, lastUnit: undefined });
		go(5);
	};
	const start = (topic = -1) => {
		if (
			s &&
			!confirm(l("Replace unfinished quiz?|جاری مشق بدلیں؟|چلدی مشق بدلو؟"))
		)
			return;
		const fresh: Session = {
			topic,
			ids: [],
			answers: [],
			draft: "",
			size: topic < 0 ? 10 : 3,
		};
		fresh.ids.push(pick(pack!.bank, fresh, p.h));
		update({ quiz: fresh });
		go(6);
	};
	const quizButton = (
		<button className="primary" onClick={() => (s ? go(6) : start())}>
			{s
				? l("Resume quiz|مشق جاری رکھیں|مشق جاری رکھو")
				: l("Start quiz · 10|مشق شروع کریں · 10|مشق شروع کرو · 10")}
		</button>
	);
	const practice = (i: number) => (
		<button onClick={() => start(i)}>
			{l("Practise · 3|مشق · 3|مشق · 3")}
		</button>
	);
	const today = p.h.filter((r) => r.date === day()).length;
	const done = l("Lessons complete|مکمل اسباق|مکمل سبق"),
		accuracy = l("Accuracy|درست جواب|صحیح جواب"),
		mastered = l("Topics mastered|مہارت والے عنوان|سِکھے موضوع"),
		goal = l("Daily goal|آج کا ہدف|اج دا ٹِیچا");
	const numbers = (
		<div className="numbers">
			{[done, accuracy, mastered, goal].map((x, i) => (
				<section key={x}>
					<small>{x}</small>
					<h2>
						{
							[
								p.done.length + "/6",
								a.n ? a.rate + "%" : "—",
								master + "/6",
								today + "/5",
							][i]
						}
					</h2>
					<progress
						max={1}
						value={
							[
								p.done.length / 6,
								a.rate / 100,
								master / 6,
								Math.min(1, today / 5),
							][i]
						}
					/>
				</section>
			))}
		</div>
	);
	const downloads = l(
		saved
			? "Offline ready|آف لائن تیار|آف لائن تیار"
			: "Save for offline|آف لائن محفوظ کریں|آف لائن سانبھ لو",
	);
	const settings = l("Settings|ترتیبات|سیٹنگاں"),
		lab = l("Fraction studio|کسروں کی مشق|کسراں دی مشق"),
		review = l("Your revision|دہرائی|دہرائی");
	const revise = () => (
		<section>
			<h2>{review}</h2>
			{weak.length === 0 ? (
				<p>
					{l(
						"No repeated mistakes yet. Try a quiz.|ابھی بار بار غلطی نہیں ہوئی۔ مشق کریں۔|اجے بار بار غلطی نہیں ہوئی۔ مشق کرو۔",
					)}
				</p>
			) : (
				weak.map((i) => (
					<div key={i}>
						<h3>{name(i)}</h3>
						<p>
							{l("Recent correct answers|حالیہ درست جواب|حالیہ صحیح جواب")} ·{" "}
							{data[i].hits}/{Math.min(5, data[i].n)}
						</p>
						<button onClick={() => open(i)}>
							{l("Review lesson|سبق دہرائیں|سبق دہراؤ")}
						</button>
						{practice(i)}
					</div>
				))
			)}
			{quizButton}
		</section>
	);
	const library = () => (
		<section>
			<h2>{l("Fractions|کسریں|کسراں")}</h2>
			{topics.map((i) => (
				<div className="line" key={i}>
					<button className="topic" onClick={() => open(i)}>
						<span>{p.done.includes(i) ? <Check /> : "0" + (i + 1)}</span>
						{name(i)}
						<ArrowRight />
					</button>
					{practice(i)}
				</div>
			))}
		</section>
	);
	function content() {
		if (!p) return null;
		if (page === "8")
			return (
				<section>
					<h2>{settings}</h2>
					{language}
					{form}
					<p>{privacy}</p>
					<button onClick={() => select()}>
						{l("Switch learner|طالب علم بدلیں|شاگرد بدلو")}
					</button>
					<button
						onClick={() => {
							if (
								confirm(
									l(
										"Delete this profile and all its progress?|یہ پروفائل اور تمام پیش رفت مٹا دیں؟|ایہ پروفائل تے ساری ترقی مٹا دیئے؟",
									),
								)
							) {
								write(list.filter((r) => r.id !== id));
								select();
							}
						}}
					>
						{l("Delete profile|پروفائل مٹائیں|پروفائل مٹاؤ")}
					</button>
					<h2>IlmRaah · Debugging</h2>
					{l(
						"Education for every child. Inspired by Quaid-e-Azam’s emphasis on education, siblings can share one phone and learn offline in their own language.|قائداعظم کی تعلیم پر توجہ سے متاثر ہو کر بہن بھائی ایک فون پر اپنی زبان میں آف لائن سیکھ سکتے ہیں۔|قائداعظم دی تعلیم دی سوچ توں متاثر ہو کے بھین بھرا اک فون تے اپنی بولی وچ آف لائن سکھ سکدے نیں۔",
					)}
				</section>
			);
		if (page === "4" || !pack || !lesson)
			return (
				<section>
					<CloudDownload />
					<h2>
						{l(
							"Grade 5 · Six subjects|جماعت پنجم · چھ مضامین|پنجویں جماعت · چھ مضمون",
						)}{" "}
						· v1
					</h2>
					<p>
						{l(
							"26 lessons · 112 questions · 3 languages|26 اسباق · 112 سوال · 3 زبانیں|26 سبق · 112 سوال · 3 بولیاں",
						)}
					</p>
					{busy ? (
						<progress />
					) : saved ? (
						<>
							<h3>
								✓ {downloads} · {l("Maths pack|ریاضی پیک|حساب پیک")} {saved} B
							</h3>
							<button
								onClick={async () => {
									await (await caches.open("ilmraah-lessons")).delete(url);
									D(0);
									K(undefined);
									if (online) load();
								}}
							>
								{l("Remove download|ڈاؤن لوڈ ہٹائیں|ڈاؤن لوڈ ہٹاؤ")}
							</button>
						</>
					) : (
						<button className="primary" onClick={() => load(true)}>
							{error
								? l(
										"Connect and retry|انٹرنیٹ جوڑ کر دوبارہ کوشش کریں|نیٹ جوڑ کے فیر کوشش کرو",
									)
								: downloads}
						</button>
					)}
				</section>
			);
		if (page === "1")
			return (
				<>
					<Shelf {...props} search />
					{p.marks?.map((j) => (
						<button key={j} onClick={() => go(20 + j)}>
							<Bookmark />
							{l(units[j][0])}
						</button>
					))}
					{library()}
				</>
			);
		if (page === "10")
			return (
				<>
					<button onClick={() => go(1)}>← {l(nav[1])}</button>
					<h1>{l(subjects[0])}</h1>
					{quizButton}
					<button onClick={() => go(2)}>{lab}</button>
					{library()}
				</>
			);
		if (+page > 10 && +page <= 15) return <Course {...props} i={+page - 10} />;
		if ((+page >= 20 && +page < 40) || (+page >= 50 && +page < 70))
			return (
				<Reader
					key={page + id}
					{...props}
					j={+page - (+page >= 50 ? 50 : 20)}
					quiz={+page >= 50}
				/>
			);
		if (+page >= 71 && +page <= 75)
			return <Exam key={page + id} {...props} i={+page - 70} />;
		if (page === "2")
			return (
				<>
					{quizButton}
					<button onClick={() => go(9)}>{review}</button>
					<PracticeMenu {...props} />
					<Lab l={l} finish={() => update({ lab: true })} />
				</>
			);
		if (page === "9") return revise();
		if (page === "5") {
			const [n, b] = lesson[3].split(" ")[0].split("/").map(Number);
			const q = pack.bank[t + step * 6];
			return (
				<section>
					<small>
						{t + 1}/6 · {l(lesson[1])}
					</small>
					<h1>{name(t)}</h1>
					<p>{l(lesson[2])}</p>
					<Bar a={n} b={b} />
					<h2 dir="ltr">{lesson[3]}</h2>
					<button onClick={() => go(2)}>
						<FlaskConical />
						{lab}
					</button>
					{step < 2 ? (
						<div key={step}>
							<h3>
								{l(nav[2])} {step + 1}/2
							</h3>
							<Answer
								q={q}
								l={l}
								next={(ok) => {
									update({
										steps: { ...p.steps, [t]: step + 1 },
										lab: true,
										h: [...p.h, { id: q.id, t, ok, date: day() }],
									});
								}}
							/>
						</div>
					) : (
						<>
							<h3>{l(lesson[4])}</h3>
							<button
								className="primary"
								onClick={() => {
									update({
										done: [...new Set([...p.done, t])],
										lesson: (t + 1) % 6,
									});
									go(t === 5 ? 0 : 5);
								}}
							>
								{l(
									"Complete & continue|مکمل کریں اور آگے بڑھیں|مکاؤ تے اگے ودھو",
								)}
								<ArrowRight />
							</button>
							{quizButton}
						</>
					)}
				</section>
			);
		}
		if (page === "6" && s) {
			const j = s.ids.length - 1,
				q = pack.bank[s.ids[j]];
			return (
				<section key={j}>
					<small>
						{name(q.t)} ·{" "}
						{l(
							[
								"Easy|آسان|سوکھا",
								"Medium|درمیانہ|درمیانہ",
								"Challenge|مشکل|اوکھا",
							][q.d],
						)}{" "}
						· {j + 1}/{s.size}
					</small>
					<progress value={j + 1} max={s.size} />
					<Answer
						q={q}
						l={l}
						session={s}
						save={(quiz) => update({ quiz })}
						next={(ok) => {
							const h = [...p.h, { id: q.id, t: q.t, ok, date: day() }];
							if (s.ids.length === s.size) {
								const score = s.ids.filter((id, i) =>
									check(pack.bank[id], s.answers[i]),
								).length;
								update({
									h,
									quiz: undefined,
									results: [
										{
											uid: crypto.randomUUID(),
											score,
											date: day(),
											size: s.size,
										},
										...p.results,
									],
								});
								go(7);
							} else
								update({
									h,
									quiz: {
										...s,
										ids: [...s.ids, pick(pack.bank, s, h)],
										draft: "",
									},
								});
						}}
					/>
				</section>
			);
		}
		if (page === "7" && p.results.length)
			return (
				<>
					<section className="center">
						<Medal size={52} />
						<h1>
							{p.results[0].score}/{p.results[0].size}
						</h1>
						{l("Keep exploring!|سیکھتے رہیں!|سکھدے رہو!")}
					</section>
					{revise()}
				</>
			);
		if (page === "3") {
			const dates = [...new Set(p.h.map((r) => r.date))].sort().reverse();
			let streak = 0;
			const offset = dates.includes(day()) ? 0 : 1;
			while (dates.includes(day(streak + offset))) streak++;
			return (
				<>
					<Shelf {...props} />
					<section>
						<h2>{l("Course practice|مضامین کی مشق|مضموناں دی مشق")}</h2>
						{subjects.slice(1).map((x, i) => {
							const results = Object.entries(p.responses || {}).filter(
								([k]) => Math.floor(+k / 8) === i,
							);
							return (
								<button key={x} onClick={() => go(11 + i)}>
									{l(x)} · {results.filter(([, v]) => v).length}/
									{results.length || "—"}
								</button>
							);
						})}
					</section>
					<h2>{l(subjects[0])}</h2>
					{numbers}
					<section>
						<h2>
							{a.n} {l("answers|جوابات|جواب")} · {streak}{" "}
							{l("days in a row|مسلسل دن|لگاتار دن")}
						</h2>
						{!a.n && quizButton}
						{data.map((x, i) => (
							<div key={name(i)}>
								<h3>
									{name(i)} · {l(levels[x.rank])}
								</h3>
								<progress value={x.rate} max={100} />
								<p>
									{x.correct}/{x.n} · {x.last || "—"} {practice(i)}
								</p>
							</div>
						))}
					</section>
					{revise()}
					<section>
						<h2>{l("Achievements|کامیابیاں|کامیابیاں")}</h2>
						{[
							"First lesson|پہلا سبق|پہلا سبق",
							"Explorer|کھوجی|کھوجی",
							"Rising star|ابھرتا ستارہ|چڑھدا تارا",
							"Perfect ten|پورے دس|پورے دس",
							"Three days|تین دن|تن دن",
							"Champion|ماہر|ماہر",
						].map((x, i) => (
							<span className="badge" key={x}>
								<Medal
									color={
										[
											p.done.length,
											p.lab,
											p.results.some((r) => r.score / r.size >= 0.8),
											p.results.some((r) => r.score === 10),
											streak >= 3,
											master === 6,
										][i]
											? "#bd7200"
											: "#ccc"
									}
								/>
								{l(x)}
							</span>
						))}
					</section>
					<section>
						<h2>{l("Quiz history|سابقہ مشق|پچھلی مشق")}</h2>
						{p.results.slice(0, 8).map((r) => (
							<p key={r.uid}>
								{r.date} · {r.score}/{r.size}
							</p>
						))}
						<h3>{l("Daily answers|روزانہ جواب|روز دے جواب")}</h3>
						{dates.slice(0, 7).map((d) => (
							<p key={d}>
								{d} · {p.h.filter((x) => x.date === d).length}
							</p>
						))}
					</section>
				</>
			);
		}
		return (
			<>
				<div className="hero">
					<div>
						<small>
							<GraduationCap />{" "}
							{l("GRADE 5  /  |جماعت پنجم / |پنجویں جماعت / ")}
							{l(subjects[last === undefined ? 0 : Math.floor(last / 4) + 1])}
						</small>
						<h1>
							{l("Salaam|سلام|سلام")}, {p.name}!
						</h1>
						<p>{last === undefined ? name(t) : l(units[last][0])}</p>
						<button
							className="primary"
							onClick={() => (last === undefined ? open(t) : go(20 + last))}
						>
							{l(
								a.n || last !== undefined
									? "Continue learning|سیکھنا جاری رکھیں|سکھنا جاری رکھو"
									: "Start first lesson|پہلا سبق شروع کریں|پہلا سبق شروع کرو",
							)}
							<ArrowRight />
						</button>
					</div>
					<img src="./hills.svg" alt="" />
				</div>
				<Shelf {...props} />
				<div className="columns">
					{library()}
					<div>
						<section>
							<FlaskConical />
							<h2>{lab}</h2>
							<button onClick={() => go(2)}>
								{l("Share a roti|روٹی بانٹیں|روٹی ونڈو")}
								<ArrowRight />
							</button>
						</section>
						{weak.length ? revise() : quizButton}
						<button onClick={() => go(4)}>
							<CloudDownload />
							{downloads}
						</button>
					</div>
				</div>
			</>
		);
	}
	return (
		<main>
			<header>
				<button onClick={() => go(0)}>{brand}</button>
				<nav>
					{nav.map((n, i) => {
						const Icon = icons[i];
						return (
							<button key={n} aria-pressed={+page === i} onClick={() => go(i)}>
								<Icon />
								{l(n)}
							</button>
						);
					})}
				</nav>
				{online ? <Wifi /> : <WifiOff />}
				{language}
				<button
					aria-label={settings}
					onClick={() => {
						A(p.face);
						go(8);
					}}
				>
					{faces[p.face]}
					<Settings />
				</button>
			</header>
			{status}
			{id === "demo" && <small>{demo}</small>}
			{content()}
		</main>
	);
}
function Answer({
	q,
	l,
	session,
	save,
	next,
}: {
	q: Q;
	l: (s: string) => string;
	session?: Session;
	save?: (s: Session) => void;
	next: (ok: boolean) => void;
}) {
	const [v, V] = useState(""),
		[submitted, H] = useState(false),
		[invalid, J] = useState(false);
	const value = session?.draft ?? v,
		answered = session
			? session.answers.length === session.ids.length
			: submitted;
	function change(x: string) {
		J(false);
		if (session) save?.({ ...session, draft: x });
		else V(x);
	}
	const ok = check(q, value),
		[prompt, eq] = q.p.split("\n");
	return (
		<form
			onSubmit={(e) => {
				e.preventDefault();
				if (answered) next(!!ok);
				else if (ok === null) J(true);
				else if (session)
					save?.({ ...session, answers: [...session.answers, value] });
				else H(true);
			}}
		>
			<h2>{l(prompt)}</h2>
			{eq && <h2 dir="ltr">{eq}</h2>}
			{q.visual && (
				<Bar hide={q.t === 0 && !answered} a={q.visual[0]} b={q.visual[1]} />
			)}
			{q.choices ? (
				q.choices.map((x) => (
					<button
						type="button"
						key={x}
						disabled={answered}
						aria-pressed={value === x}
						onClick={() => change(x)}
					>
						{l(x)}
					</button>
				))
			) : (
				<input
					dir="ltr"
					disabled={answered}
					aria-label={l("Answer|جواب|جواب")}
					placeholder={q.a.includes("/") ? "a/b" : "?"}
					value={value}
					onChange={(e) => change(e.target.value)}
				/>
			)}
			{invalid && (
				<p>
					{l(
						"Enter a number or a fraction with a nonzero bottom.|عدد یا کسر لکھیں۔ نیچے صفر نہ ہو۔|عدد یا کسر لکھو۔ تھلے صفر نہ ہووے۔",
					)}
				</p>
			)}
			{answered && (
				<aside role="status">
					{l(
						ok ? "Correct!|درست!|صحیح!" : "Try this way|یوں سمجھیں|اینج سمجھو",
					)}{" "}
					· <bdi>{l(q.a)}</bdi>
					<h3 dir="ltr">{q.e}</h3>
				</aside>
			)}
			<div>
				<button className="primary" disabled={!value}>
					{l(
						answered ? "Next|اگلا|اگلا" : "Check answer|جواب جانچیں|جواب ویکھو",
					)}
				</button>
			</div>
		</form>
	);
}
createRoot(document.getElementById("root")!).render(<App />);
