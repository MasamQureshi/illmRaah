# How data moves
React renders hash routes from main.tsx. The language selector chooses one of three strings and sets document direction. Equations stay left to right. The SVG lab draws sectors at equal angles and uses cross-products to compare shares.

curriculum.mjs generates public/pack.json. Run node curriculum.mjs after editing. Keep item IDs stable. Increment the pack version and update the loader together for incompatible changes.

After Vite builds, cache.mjs generates sw.js with the output filenames. Installation precaches shell files. Downloads explicitly copies the pack response to Cache Storage. Removing it leaves progress alone. A fresh browser needs connectivity once.

Each localStorage profile contains its own attempts, unfinished quiz, lesson steps, completed IDs, language and scores. The active ID selects one record. This synchronous model suits a small prototype. Multiple tabs can overwrite stale state. There is no account protection or cross-device recovery.

engine.ts compares integer products and enforces reduced answers when requested. The picker penalizes repeats, then difficulty distance, recent exposure and topic imbalance. It favours weak topics. A pair of like outcomes shifts difficulty one step. An exhausted tier allows unused alternatives. After three attempts mastery uses the latest five or fewer answers, with thresholds at 50% and 80%. Two recent errors below 80% trigger revision. Activity dates count submitted practice advanced with Next.
Courses.tsx loads units.txt as text within the shell. Each five-line record contains a title, reading, two prompts and paired answers. Profile fields read, marks, drills, exams and responses keep these subjects separate from adaptive Maths history.
