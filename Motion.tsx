import "./motion.css";
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
function sparkle(event: MouseEvent) {
	if (reduced.matches || !(event.target instanceof Element)) return;
	const control = event.target.closest(
		'button, input, select, label, [role="button"]',
	);
	if (!control || control.matches(":disabled,label")) return;
	const rect = control.getBoundingClientRect();
	const x = event.detail ? event.clientX : rect.left + rect.width / 2;
	const y = event.detail ? event.clientY : rect.top + rect.height / 2;
	if (control.matches("button"))
		control.animate([{ scale: "0.96" }, { scale: "1.025" }, { scale: "1" }], {
			duration: 255,
			easing: "ease-out",
		});
	const burst = document.createElement("div");
	burst.className = "burst";
	burst.setAttribute("aria-hidden", "true");
	burst.style.left = x + "px";
	burst.style.top = y + "px";
	const size = control.matches(".primary,.row button") ? 47 : 29;
	for (let i = 0; i < 7; i++) {
		const star = document.createElement("i");
		const angle = (i * 2 * Math.PI) / 7;
		const r = size * (i % 2 ? 1 : 0.75);
		star.style.setProperty("--x", Math.cos(angle) * r + "px");
		star.style.setProperty("--y", Math.sin(angle) * r + "px");
		burst.appendChild(star);
	}
	document.body.appendChild(burst);
	setTimeout(() => burst.remove(), 570);
}
document.addEventListener("click", sparkle, true);
export function Motto({ l }: { l: (s: string) => string }) {
	return (
		<div className="motto">
			<div>
				<strong>{l("Faith|ایمان|ایمان")}</strong>
				<span aria-hidden="true">✦</span>
				<strong>{l("Unity|اتحاد|اتحاد")}</strong>
				<span aria-hidden="true">✦</span>
				<strong>{l("Discipline|نظم و ضبط|نظم و ضبط")}</strong>
			</div>
			<small>
				{l(
					"Quaid-e-Azam Muhammad Ali Jinnah|قائداعظم محمد علی جناح|قائداعظم محمد علی جناح",
				)}
			</small>
		</div>
	);
}
export function Storybook() {
	return (
		<div className="storybook" aria-hidden="true">
			<img src="./hills.svg" alt="" />
			<span>✦</span>
			<span>✧</span>
			<span>✦</span>
			<span>✧</span>
		</div>
	);
}
