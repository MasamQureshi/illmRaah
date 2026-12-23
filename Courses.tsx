import { useState } from "react";
import {
	Calculator,
	Languages,
	PenLine,
	Microscope,
	Globe2,
	MoonStar,
	ArrowRight,
	Check,
	Bookmark,
	Search,
} from "lucide-react";
import type { Profile } from "./engine";
import source from "./units.txt?raw";
const lines = source.trim().split(/\r?\n/);
export const units = Array.from({ length: 20 }, (_, i) =>
	lines.slice(i * 5, i * 5 + 5),
);
export const subjects = [
	"Mathematics|ریاضی|حساب",
	"English|انگریزی|انگریزی",
	"Urdu|اردو|اردو",
	"Science|سائنس|سائنس",
	"Social Studies|معاشرتی علوم|معاشرتی علوم",
	"Islamiat|اسلامیات|اسلامیات",
];
const icons = [Calculator, Languages, PenLine, Microscope, Globe2, MoonStar];
type Props = {
	p: Profile;
	l: (s: string) => string;
	go: (n: number) => void;
	update: (x: Partial<Profile>) => void;
};
const all = "My courses|میرے مضامین|میرے مضمون";
const practice = "Practice|مشق|مشق";
const count = (p: Profile, i: number) =>
	i
		? units.filter((_, j) => Math.floor(j / 4) + 1 === i && p.read?.includes(j))
				.length
		: p.done.length;
export function Shelf({
	p,
	l,
	go,
	search = false,
}: Props & { search?: boolean }) {
	const [query, Q] = useState("");
	const matches = subjects.flatMap((s, i) =>
		[
			s,
			...(i === 0
				? [
						"addition subtraction multiplication division number patterns perimeter|جمع تفریق ضرب تقسیم ترتیب محیط|جمع تفریق ضرب ونڈ گھیرا",
					]
				: units.slice(i * 4 - 4, i * 4).map((u) => u[0])),
		]
			.join(" ")
			.toLowerCase()
			.includes(query.trim().toLowerCase())
			? [i]
			: [],
	);
	return (
		<div className="shelf">
			<div className="between">
				<h2>{l(all)}</h2>
				{search ? (
					<label className="search">
						<Search />
						<input
							type="search"
							placeholder={l("Search subjects|مضمون تلاش کریں|مضمون لبھو")}
							value={query}
							onChange={(e) => Q(e.target.value)}
						/>
					</label>
				) : (
					<button onClick={() => go(1)}>
						{l("View all|سب دیکھیں|سارے ویکھو")}
						<ArrowRight />
					</button>
				)}
			</div>
			<div className="courses">
				{matches.map((i) => {
					const Icon = icons[i],
						n = count(p, i),
						total = i ? 4 : 6;
					return (
						<button key={subjects[i]} onClick={() => go(10 + i)}>
							<span className="cover">
								<Icon strokeWidth={1.6} />
							</span>
							<span>
								<strong>{l(subjects[i])}</strong>
								<small>
									{n}/{total} {l("lessons|اسباق|سبق")}
								</small>
								<progress max={total} value={n} />
							</span>
							<ArrowRight />
						</button>
					);
				})}
			</div>
			{!matches.length && (
				<p>{l("No matching subjects|مضمون نہیں ملا|مضمون نہیں لبھیا")}</p>
			)}
		</div>
	);
}
export function Course({ p, l, go, update, i }: Props & { i: number }) {
	const part = units.slice((i - 1) * 4, i * 4);
	const misses = Object.entries(p.responses || {}).filter(
		([k, v]) => Math.floor(+k / 8) === i - 1 && !v,
	);
	return (
		<>
			<button onClick={() => go(1)}>← {l(all)}</button>
			<section>
				<h1>{l(subjects[i])}</h1>
				<button className="primary" onClick={() => go(70 + i)}>
					{l("Subject quiz · 8|مشق · 8|مشق · 8")}
				</button>
				<progress max={4} value={count(p, i)} />
				{part.map((u, j) => {
					const idx = (i - 1) * 4 + j;
					return (
						<div className="line" key={u[0]}>
							<button
								className="topic"
								onClick={() => {
									update({ lastUnit: idx });
									go(20 + idx);
								}}
							>
								<span>{p.read?.includes(idx) ? <Check /> : "0" + (j + 1)}</span>
								<bdi>{l(u[0])}</bdi>
								{p.marks?.includes(idx) && <Bookmark />}
								<ArrowRight />
							</button>
							<button onClick={() => go(50 + idx)}>{l(practice)}</button>
						</div>
					);
				})}
			</section>
			{misses.length > 0 && (
				<section>
					<h2>{l("Try again|دوبارہ کوشش کریں|فیر کوشش کرو")}</h2>
					{misses.map(([k]) => (
						<button key={k} onClick={() => go(50 + Math.floor(+k / 2))}>
							{l(units[Math.floor(+k / 2)][2 + (+k % 2)])}
						</button>
					))}
				</section>
			)}
		</>
	);
}
export function Reader({
	p,
	l,
	go,
	update,
	j,
	quiz,
}: Props & { j: number; quiz: boolean }) {
	const i = Math.floor(j / 4) + 1,
		u = units[j],
		marks = p.marks || [],
		saved = marks.includes(j);
	const [state, set] = useState(
		p.drills?.[j] || {
			order: Math.random() < 0.5 ? [1, 0] : [0, 1],
			flip: Math.random() < 0.5,
			picks: [] as number[],
			pos: 0,
		},
	);
	const { order, flip, picks, pos } = state;
	const save = (x: typeof state) => {
		set(x);
		update({ lastUnit: j, drills: { ...p.drills, [j]: x } });
	};
	const correct = order[pos],
		answered = picks.length > pos;
	const choices = u[4].split(" / ");
	const title = <button onClick={() => go(10 + i)}>← {l(subjects[i])}</button>;
	if (quiz && pos === 2)
		return (
			<div className="reader">
				{title}
				<section>
					<h1>{picks.filter((v, n) => v === order[n]).length} / 2</h1>
					{order.map((v, n) => (
						<p key={v}>
							{picks[n] === v ? "✓" : "✗"} {l(u[2 + v])}{" "}
							<strong>{l(choices[v])}</strong>
						</p>
					))}
					<button
						onClick={() =>
							save({
								order: [order[1], order[0]],
								flip: !flip,
								picks: [],
								pos: 0,
							})
						}
					>
						{l("Retry|دوبارہ|فیر")}
					</button>
					<button
						className="primary"
						onClick={() => go(j % 4 === 3 ? 10 + i : 21 + j)}
					>
						{l("Continue|جاری رکھیں|اگے ودھو")}
						<ArrowRight />
					</button>
				</section>
			</div>
		);
	return (
		<div className="reader">
			{title}
			<section>
				<div className="between">
					<small>
						{l(subjects[i])} · {(j % 4) + 1}/4
					</small>
					<button
						aria-pressed={saved}
						aria-label={l("Bookmark|نشانی|نشانی")}
						onClick={() =>
							update({
								marks: saved ? marks.filter((v) => v !== j) : [...marks, j],
							})
						}
					>
						<Bookmark fill={saved ? "currentColor" : "none"} />
					</button>
				</div>
				<h1 dir={i === 2 ? "rtl" : undefined}>{l(u[0])}</h1>
				{!quiz ? (
					<>
						<p dir={i === 2 ? "rtl" : undefined}>{l(u[1])}</p>
						<button
							className="primary"
							onClick={() => {
								if (pos === 2) save({ order, flip: !flip, picks: [], pos: 0 });
								go(50 + j);
							}}
						>
							{l("Check your understanding|اپنی سمجھ جانچیں|اپنی سمجھ ویکھو")}
							<ArrowRight />
						</button>
					</>
				) : (
					<>
						<progress value={pos + 1} max={2} />
						<h2 dir="auto">{l(u[2 + correct])}</h2>
						{(flip ? [1, 0] : [0, 1]).map((v) => (
							<button
								className="choice"
								key={v}
								disabled={answered}
								aria-pressed={picks[pos] === v}
								onClick={() => {
									const x = { ...state, picks: [...picks, v] };
									set(x);
									update({
										lastUnit: j,
										drills: { ...p.drills, [j]: x },
										responses: {
											...p.responses,
											[j * 2 + correct]: v === correct,
										},
									});
								}}
							>
								{l(choices[v])}
								{answered && v === correct && <Check />}
							</button>
						))}
						{answered && (
							<>
								<aside>
									{picks[pos] === correct ? "✓" : "✗"} {l(choices[correct])}
									<p dir="auto">{l(u[1])}</p>
								</aside>
								<button
									className="primary"
									onClick={() => {
										const x = { ...state, pos: pos + 1 };
										set(x);
										update({
											drills: { ...p.drills, [j]: x },
											read:
												pos === 1
													? [...new Set([...(p.read || []), j])]
													: p.read,
										});
									}}
								>
									{l("Next|اگلا|اگلا")}
								</button>
							</>
						)}
					</>
				)}
			</section>
		</div>
	);
}
export function PracticeMenu({ p, l, go }: Props) {
	return (
		<section>
			<h2>{l("Subject quizzes|مضامین کے سوالات|مضموناں دے سوال")}</h2>
			<div className="exams">
				{subjects.slice(1).map((s, index) => (
					<button key={s} onClick={() => go(71 + index)}>
						{l(s)} <small>{p.exams?.[index + 1]?.pos ?? 0}/8</small>
						<ArrowRight />
					</button>
				))}
			</div>
		</section>
	);
}
export function Exam({ p, l, go, update, i }: Props & { i: number }) {
	function fresh() {
		return {
			ids: Array.from({ length: 8 }, (_, k) => 8 * (i - 1) + k).sort(
				() => Math.random() - 0.5,
			),
			pos: 0,
			answers: [] as number[],
		};
	}
	const [state, set] = useState(p.exams?.[i] || fresh());
	const { ids, pos, answers } = state;
	const options = (k: number) => units[Math.floor(k / 2)][4].split(" / ");
	const answer = (k: number) => l(options(k)[k % 2]);
	function save(x: typeof state) {
		set(x);
		update({
			exams: { ...p.exams, [i]: x },
			responses: {
				...p.responses,
				...Object.fromEntries(
					x.answers.map((v, n) => [x.ids[n], v === x.ids[n]]),
				),
			},
		});
	}
	const k = ids[pos],
		u = units[Math.floor(k / 2)],
		done = answers.length > pos;
	const errors = ids.filter((id, n) => answers[n] !== id);
	return (
		<div className="reader">
			<button onClick={() => go(10 + i)}>← {l(subjects[i])}</button>
			<section>
				{pos === 8 ? (
					<>
						<h1>{8 - errors.length}/8</h1>
						{errors.map((id) => (
							<div className="line" key={id}>
								<button
									className="topic"
									onClick={() => go(20 + Math.floor(id / 2))}
								>
									{l(units[Math.floor(id / 2)][2 + (id % 2)])} · {answer(id)}
									<ArrowRight />
								</button>
							</div>
						))}
						<button className="primary" onClick={() => save(fresh())}>
							{l("Try again|دوبارہ کوشش کریں|فیر کوشش کرو")}
						</button>
					</>
				) : (
					<>
						<small>
							{l(subjects[i])} · {pos + 1}/8
						</small>
						<progress max={8} value={pos + 1} />
						{[3, 7, 12].includes(Math.floor(k / 2)) && (
							<p dir="auto">{l(u[1])}</p>
						)}
						<h2 dir="auto">{l(u[2 + (k % 2)])}</h2>
						{[k - (k % 2), k - (k % 2) + 1]
							.sort((a, b) => (ids[0] % 2 ? b - a : a - b))
							.map((v) => (
								<button
									className="choice"
									disabled={done}
									aria-pressed={answers[pos] === v}
									key={v}
									onClick={() => save({ ...state, answers: [...answers, v] })}
								>
									{answer(v)}
									{done && v === k && <Check />}
								</button>
							))}
						{done && (
							<>
								<aside>
									{answers[pos] === k ? "✓" : "✗"} {answer(k)}
									<p dir="auto">{l(u[1])}</p>
								</aside>
								<button
									className="primary"
									onClick={() => save({ ...state, pos: pos + 1 })}
								>
									{l("Next|اگلا|اگلا")}
								</button>
							</>
						)}
					</>
				)}
			</section>
		</div>
	);
}
