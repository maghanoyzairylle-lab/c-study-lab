# CodeZario changelog and rollback checkpoints

All times below are Philippine time (UTC+8). The history is in newest-first order. A tag is an immutable point-in-time source snapshot, not a claim that every browser or learner scenario was tested. The current site before the multi-review rebuild was deployed successfully.

## 2026-12-26: Always-visible site navigation

- Main Study area, Playground and account header remains accessible while scrolling. Practice, lesson contents, resize controls and anchor positions respect the header height. Tested at five desktop, tablet and phone widths.

## 2026-12-26: Fix terminal caret alignment

- Replaced the painted end-of-field cursor with the genuine text caret. Left/right arrows, mid-string edits, backspace and submitting input tested on desktop and mobile; runner and grading are unchanged.

## 2026-12-26: Show the interactive console in examples

- Exercise sample runs, Tests and Help now show typed input and actual printed results on separate terminal lines where applicable; raw grader output remains available on request. Checked all 630 input cases.
- Added verified terminal transcripts to 67 lesson examples with input. The C runner, saved learner records and stdout grading are unchanged.
- Restore point: previous main commit `b59f5d61cf77d366e969501e335959ff185753cb`.

## 2026-12-24: Quick lesson navigation

- Previous and Next lesson controls now appear alongside Practice at the top; the bottom links remain for learners finishing a reading. The tutorial points directly to the header Next lesson control.

## 2026-12-24: Remember lesson Practice visibility

- Practice stays open for that lesson when returning from an exercise or reloading. Explicitly hiding it is remembered, and tutorial previews never alter the learner’s preference or saved code.

## 2026-12-24: Simplify the website tutorial

- Removed directional arrows and restored the previous unobstructed highlight layout.
- Removed the duplicate Playground coding task. The self-paced website walkthrough now has 68 steps; it explains how to use CodeZario rather than requiring another C program.
- Existing paused 69-step tutorials resume at the matching step, or at the Playground console if paused on the removed task.

## 2026-12-24: Directional tutorial pointers

- Added theme-matched arrows to highlighted controls and reading areas, including the exact New tab button, language choice and exercise title. The pointer tracks scroll, resize and the active step, avoids nearby controls and never intercepts clicks.
- On compact layouts, arrows use the reserved gap between the guide and highlighted panel. Centered introduction and explanation cards without a target do not display a pointer.
- Kept the full 69-step self-paced tutorial and previous verified learner-data behavior unchanged.

## 2026-12-24: Self-paced website tutorial and visual spotlight correction

- Removed the rushed 11-step Quick Start. The optional full 69-step Website tutorial remains, with chapter navigation, pause/resume, and learner-paced reading and practice.
- Corrected language-selection step 3: the guide occupies its own side column on wider screens, with all language-card titles and actions clear; compact screens reserve a separately scrollable language area.
- Corrected clipped exercise/lesson rows, reading and code-example spotlights, and search controls. Reading panels remain separate from the guide instead of being covered by it.
- Reverified all 69 tutorial steps in actual light-theme Chromium sessions at representative desktop, phone and compact sizes, inspected screenshot captures, and retested real C execution, grading, resume and saved-record safety.
- Previous verified restore point: [codezario-2026-12-24-beginner-verified](https://github.com/maghanoyzairylle-lab/c-study-lab/tree/codezario-2026-12-24-beginner-verified).

## 2026-12-24: Beginner-first navigation and five independent review loops

- Entry: language-neutral account creation, language choice before any C demo, optional Website tutorial and Quick Start, real Lesson 1-first path and contextual Continue learning. Only the most recently edited unfinished workspace is resumed; legacy drafts remain intact.
- Learning: original beginner-friendly language, clearly separated syntax concepts, safe example loading into separate editor tabs, clearer input/output and compiler error guidance, and honest completion/automatic versus manual checking.
- Workspace: truly inline lesson Practice, clearer current/previous output labels in Practice, Console and reopened terminal, mobile question and save visibility, keyboard focus and result navigation, responsive exercise search, and separate cold compiler loading from actual runtime limits.
- Full tutorial: 69 steps with seven searchable chapters, explicit optional actions, visible code references for both example programs, actual output and failure comparison, Edit code recovery, exact control/field labels, scroll guidance, and pause/resume by step number only. Quick Start remains 11 steps and never opens automatically. Tutorial drafts and assessment results remain temporary.
- Evaluation: the initial independent ten-persona audit plus five additional full feedback cycles, with the same ten simulated learner perspectives and a separate build critic. Actual browser tests included C compilation and interactive input, failed and corrected test checks, cross-tab and legacy saved records, independent desktop and touch-emulated phone/tablet/compact viewport review, and complete 69-step walkthrough navigation. Physical devices and Safari/WebKit were not independently verified.
- Inventory retained: 23 lessons, 134 original exercises, 18 themes, and five language listings (C available now). No monetization, payment, or real user records were altered.
- Previous verified release: [codezario-2026-12-24-verified-swarm](https://github.com/maghanoyzairylle-lab/c-study-lab/tree/codezario-2026-12-24-verified-swarm). The new release checkpoint will be `codezario-2026-12-24-beginner-verified` once Pages is confirmed.

## 2026-12-24: Independent review and verified rebuild

- Curriculum: 23 lessons, 120 topics, 80 complete examples with line-by-line explanations, optional self-checks, targeted reading references and two local projects. All original 134 exercise IDs, reference solutions and expected outputs retained.
- Workspace: mobile Practice docking and return to the example, visible Run controls, touch-sized resize handles, scrollable editor tabs, clearer contrast for all eighteen palettes, and keyboard navigation.
- Walkthrough: optional nine-step Quick Start with real C execution and checking, retained 69-step full tutorial, searchable direct jumps, clearer spotlight positioning and sidebar cleanup, and keyboard access.
- Data safety: isolated tutorial drafts and demonstrations, backward-compatible per-record storage, cross-tab conflict protection, legacy score and file handling, clean diagnostics and cancellation of stale batch runs.
- Verification before release: strict C11 builds of 214 programs and 723 expected-output runs; 34 parser checks; 32 resource links; 13 integrated technical regression checks; actual Chromium full and Quick Start tours, desktop/tablet and touch-emulated phone viewports down to 320 px, keyboard, downloads and saved-draft isolation. Tested with simulated learner accounts, not live personal data. Physical devices and Safari/WebKit have not been verified.
- Restore point before this release: `codezario-2026-12-24-pre-swarm`. The post-review landmark is `codezario-2026-12-24-verified-swarm` once GitHub Pages is verified.
- Monetization is research only; no payment or paywall was added.

## Named restore points

| Checkpoint | What it includes |
|---|---|
| [codezario-2026-12-24-pre-swarm](https://github.com/maghanoyzairylle-lab/c-study-lab/tree/codezario-2026-12-24-pre-swarm) | Verified 18 themes, 23 lessons, 134 exercises, 69 tutorial steps, adjustable Practice, fixed exercise highlights. |
| [codezario-2026-12-24-inline-practice](https://github.com/maghanoyzairylle-lab/c-study-lab/tree/codezario-2026-12-24-inline-practice) | Beginner-friendly lesson rewrite, inline C output and input, lesson progress bars. |
| [codezario-2026-12-24-guided-tutorial](https://github.com/maghanoyzairylle-lab/c-study-lab/tree/codezario-2026-12-24-guided-tutorial) | Improved 64-step guided tour, practice tabs, temporary Practice draft, help, responsive layout. |
| [codezario-2026-12-24-lesson-roadmap](https://github.com/maghanoyzairylle-lab/c-study-lab/tree/codezario-2026-12-24-lesson-roadmap) | Ground-up lesson roadmap, matched exercise library, side-by-side coding workspace. |

## How to recover safely

1. Identify the first problematic change in the table below. Review its commit diff and compare against a restore point.
2. Revert only the affected commit(s) with a new commit on a repair branch, or restore the relevant files from the known-good tag into a **new** commit. Avoid force-pushing, resetting shared history, or deleting learner data.
3. Test using an isolated test profile before merging, then confirm GitHub Pages deployed the repair. Tag the verified repair and add it to this log.
4. Repository rollback only restores website source. It does not restore a learner's browser-local code or account data. Never clear storage to fix a layout or release issue.

## Historical commits

| Local date/time | Change | Commit |
|---|---|---|
| 2026-12-24 04:49 | Add eight accessible dark and light appearance themes | [11b25d0](https://github.com/maghanoyzairylle-lab/c-study-lab/commit/11b25d05ddee044d56fb3f293bfd34c8d71148b2) |
| 2026-12-24 04:46 | Highlight complete challenge row and reveal unobstructed exercise sidebar in tour | [0e013be](https://github.com/maghanoyzairylle-lab/c-study-lab/commit/0e013bebf87a89a31d9b2b920a4ea57277deccc4) |
| 2026-12-24 04:37 | Polish lesson resize handles and explain them in tutorial | [ae90c26](https://github.com/maghanoyzairylle-lab/c-study-lab/commit/ae90c261a66a0f0d2eba36ecb0232f0427999ede) |
| 2026-12-24 04:31 | Add Reset layout to lesson Practice and clean saved terminal diagnostics | [9c7d1a5](https://github.com/maghanoyzairylle-lab/c-study-lab/commit/9c7d1a5149b4dc4051c4023e1ceac12d9bfc35f8) |
| 2026-12-24 04:27 | Make lesson practice width, height and output panel resizable | [3dcf7f8](https://github.com/maghanoyzairylle-lab/c-study-lab/commit/3dcf7f86612f32a4a1e6c0b952162684391a4bb8) |
| 2026-12-24 04:21 | Rewrite beginner lessons, add inline interactive practice and per-lesson progress | [0be1187](https://github.com/maghanoyzairylle-lab/c-study-lab/commit/0be1187634eed018963aab0c71966f4ea78682b0) |
| 2026-12-24 03:54 | Add searchable jump-to-step tutorial navigation | [272f916](https://github.com/maghanoyzairylle-lab/c-study-lab/commit/272f9167a575f2d7046bfd6d2d9c160393aba34a) |
| 2026-12-24 03:44 | Polish interactive beginner tutorial, practice tabs, help and responsive navigation | [1cfadc2](https://github.com/maghanoyzairylle-lab/c-study-lab/commit/1cfadc2cf2dc83ff34f03d2968a10ae898ae842e) |
| 2026-12-24 03:16 | Expand guided beginner tutorial across C learning tools and confirm downloads | [e15a7a8](https://github.com/maghanoyzairylle-lab/c-study-lab/commit/e15a7a8c18586af21c208ec9213f45beffb258b6) |
| 2026-12-24 03:06 | Advance tutorial only after a real language selection | [0961612](https://github.com/maghanoyzairylle-lab/c-study-lab/commit/096161286b9a2bc200790165c8afbf4b8b196d1d) |
| 2026-12-24 03:04 | Constrain tutorial spotlight to header and content boundaries | [4234e16](https://github.com/maghanoyzairylle-lab/c-study-lab/commit/4234e160523c558bbd59f9aac8d4140d8ea3227a) |
| 2026-12-24 03:03 | Introduce CodeZario before navigation tutorial | [1ee4171](https://github.com/maghanoyzairylle-lab/c-study-lab/commit/1ee41710aa01dd643c539ab9c5c04c67d3502060) |
| 2026-12-24 03:00 | Highlight entire language lounge in tutorial | [c6152b2](https://github.com/maghanoyzairylle-lab/c-study-lab/commit/c6152b2064558edfae38be79c086f0164a473740) |
| 2026-12-24 02:56 | Add first-time interactive CodeZario guided tour | [2e38cfc](https://github.com/maghanoyzairylle-lab/c-study-lab/commit/2e38cfc716aa4fa4ff14901db3cf4f85c6f6754f) |
| 2026-12-24 02:45 | Show first-time appearance picker inside the signed-in Study area | [6866939](https://github.com/maghanoyzairylle-lab/c-study-lab/commit/68669391ae5d7831947b4bf588a0732f20e88f4d) |
| 2026-12-24 02:41 | Format lesson and exercise C code and improve solution presentation | [80d46ce](https://github.com/maghanoyzairylle-lab/c-study-lab/commit/80d46ced5fc2ed52bb0705864bba40b23e64f1f1) |
| 2026-12-24 02:33 | Keep lesson exercise navigation in its source lesson and show completion | [05a3571](https://github.com/maghanoyzairylle-lab/c-study-lab/commit/05a357103d4ae0ae03c32ecf697f996831859a7e) |
| 2026-12-24 02:28 | Optically align the C badge to visible title letters | [a067b2c](https://github.com/maghanoyzairylle-lab/c-study-lab/commit/a067b2cabf587203326de4de540b581f4994a2c4) |
| 2026-12-24 02:25 | Align Back, C badge and heading on one centerline | [1ef54f6](https://github.com/maghanoyzairylle-lab/c-study-lab/commit/1ef54f6ddfa0e56ead84f7beaa1322f1fd698649) |
| 2026-12-24 02:23 | Align course language badge with the title | [db32f48](https://github.com/maghanoyzairylle-lab/c-study-lab/commit/db32f48513f68bb3906859455c3bd82daccfcf0a) |
| 2026-12-24 02:20 | Clarify C Programming Language course heading and description | [81dca27](https://github.com/maghanoyzairylle-lab/c-study-lab/commit/81dca273170237787ed762e142c1ea818cf895a1) |
| 2026-12-24 02:19 | Left-align the course title with its lesson list | [0ca5a28](https://github.com/maghanoyzairylle-lab/c-study-lab/commit/0ca5a2824e83fef8cc6f0875c7d8e56b4399f23a) |
| 2026-12-24 02:19 | Pull course heading and exercise tabs upward | [e9b9323](https://github.com/maghanoyzairylle-lab/c-study-lab/commit/e9b93239751fec8a91641478ba808b1a15fe8e72) |
| 2026-12-24 02:18 | Improve beginner-first C lessons and compact lesson header | [4528b05](https://github.com/maghanoyzairylle-lab/c-study-lab/commit/4528b05dfedcc6914b37db0c1026906e5a22437c) |
| 2026-12-24 02:12 | Anchor dropdowns below controls and animate expand-collapse arrows | [19e4655](https://github.com/maghanoyzairylle-lab/c-study-lab/commit/19e4655cd545ac1f42397e775d09811179565942) |
| 2026-12-24 02:08 | Order exercise topic dropdown by course progression | [0535d09](https://github.com/maghanoyzairylle-lab/c-study-lab/commit/0535d09576c1c5d6faeec5f2c7714bb1dcbd59b7) |
| 2026-12-24 02:04 | Remove obsolete setup link from signed-in account menu | [67cf7c7](https://github.com/maghanoyzairylle-lab/c-study-lab/commit/67cf7c78bf825214ccea8bee4ceaadf9fc7ddc59) |
| 2026-12-24 02:04 | Animate account chevron according to menu state | [b508217](https://github.com/maghanoyzairylle-lab/c-study-lab/commit/b508217d24447caf6a12d228e3cc2168f175bbf1) |
| 2026-12-24 02:01 | Simplify standalone Playground toolbar and center title | [8540a7f](https://github.com/maghanoyzairylle-lab/c-study-lab/commit/8540a7fb164cefe0b42e4a1045fe4b5f73d50a2e) |
| 2026-12-24 01:58 | Highlight read-only C lesson examples using Ace syntax tokens | [9aad83f](https://github.com/maghanoyzairylle-lab/c-study-lab/commit/9aad83f44f508fe71bdcc473d76b99757ec0e17f) |
| 2026-12-24 01:57 | Make value-based C lesson examples interactive with input prompts | [785599a](https://github.com/maghanoyzairylle-lab/c-study-lab/commit/785599aaf23a3386b42fde4e7a5d002c8e055487) |
| 2026-12-24 01:52 | Use high-contrast console placeholder in all themes | [9ba3e27](https://github.com/maghanoyzairylle-lab/c-study-lab/commit/9ba3e27f4d691c07cda3d6114709e5e4c593d76b) |
| 2026-12-24 01:51 | Fix practice console sizing and contrast | [9807ac8](https://github.com/maghanoyzairylle-lab/c-study-lab/commit/9807ac83fd83818bfd9cad1bfe189cc799bb39ad) |
| 2026-12-24 01:49 | Order related lesson exercises by difficulty | [43c6242](https://github.com/maghanoyzairylle-lab/c-study-lab/commit/43c624295f68626a45855176a025cb07b11277f8) |
| 2026-12-24 01:48 | Stack numbered lessons vertically throughout the C course | [824441f](https://github.com/maghanoyzairylle-lab/c-study-lab/commit/824441fa0c9fa3f0c3516bddd998bdeed7e5825d) |
| 2026-12-24 01:35 | Connect lessons to graded practice and add a side-by-side scratch workspace | [d0a3a66](https://github.com/maghanoyzairylle-lab/c-study-lab/commit/d0a3a66ff3e75a6100dcc207875edc3b6461074e) |
| 2026-12-24 01:28 | Guide complete beginners through numbered lesson roadmap | [f91bb31](https://github.com/maghanoyzairylle-lab/c-study-lab/commit/f91bb31a1edfbf1967174225758b9fd8794aa3b1) |
| 2026-12-24 01:22 | Expand C curriculum with 21 lessons and tested examples | [5f22234](https://github.com/maghanoyzairylle-lab/c-study-lab/commit/5f22234f600c552872b470ca2378901bd4639ef4) |
| 2026-12-24 01:10 | Remove redundant learning path label and tighten title spacing | [48e1b8e](https://github.com/maghanoyzairylle-lab/c-study-lab/commit/48e1b8efd3dd52a177f02b8b57f69c83b98c5e51) |
| 2026-12-24 01:08 | Align course Back navigation and center language heading | [62abd06](https://github.com/maghanoyzairylle-lab/c-study-lab/commit/62abd06a5a2cfb473d3e575145d45ede500425fc) |
| 2026-12-24 00:54 | Rename exercise add-file action to New tab | [fc358ff](https://github.com/maghanoyzairylle-lab/c-study-lab/commit/fc358ff419c0c2ffa21f87300a7ce68ebe7e0f36) |
| 2026-12-24 00:53 | Widen Battle Royal navigation targets | [0a3e74d](https://github.com/maghanoyzairylle-lab/c-study-lab/commit/0a3e74d6e2477ed2ac53a52767ca87d747f8b10a) |
| 2026-12-24 00:50 | Remove scratch sample checks and external hint prompts | [fd06efd](https://github.com/maghanoyzairylle-lab/c-study-lab/commit/fd06efde43175848087feec1cb1d6baf16a215d0) |
| 2026-12-24 00:49 | Remove workspace status and rename embedded Scratch Playground | [9b791fb](https://github.com/maghanoyzairylle-lab/c-study-lab/commit/9b791fb2788d5c4e0a339735d82d53a85e200107) |
| 2026-12-24 00:44 | Polish test result feedback and highlight Finish practice | [7f1af20](https://github.com/maghanoyzairylle-lab/c-study-lab/commit/7f1af20749d583782986ecbdaffd0dca0deca98a) |
| 2026-12-24 00:40 | Flush C terminal prompts before input | [56c5888](https://github.com/maghanoyzairylle-lab/c-study-lab/commit/56c5888a3191741d9c60f7dc465b801c39052bc8) |
| 2026-12-24 00:35 | Reuse compiled programs and show terminal startup phase | [2826cfd](https://github.com/maghanoyzairylle-lab/c-study-lab/commit/2826cfd89a6ba624b8b032a6e64033f4512033b5) |
| 2026-12-24 00:31 | Run and check selected C tab independently | [cf24610](https://github.com/maghanoyzairylle-lab/c-study-lab/commit/cf24610680a95f380178846102f3de32c7b90a62) |
| 2026-12-24 00:29 | Clarify all C exercise statements and sample interactions | [cb9ab14](https://github.com/maghanoyzairylle-lab/c-study-lab/commit/cb9ab14fe7a2a331ea2e2bdbea4952da476bb467) |
| 2026-12-24 00:16 | Simplify exercise sidebar with collapsible difficulty groups | [0c4a10d](https://github.com/maghanoyzairylle-lab/c-study-lab/commit/0c4a10d9998e2760aecad2cad3bca8f15ae609fe) |
| 2026-12-24 00:13 | Center Battle Royal title and reorder toolbar controls | [2b7029b](https://github.com/maghanoyzairylle-lab/c-study-lab/commit/2b7029bdf37b89d8e58747f2e669026f5acb96d5) |
| 2026-12-24 00:10 | Simplify Battle Royal workspace navigation labels | [dbf2184](https://github.com/maghanoyzairylle-lab/c-study-lab/commit/dbf21847f9b9af35b1e10394b39296fc8ae921c8) |
| 2026-12-24 00:08 | Remove mock exam practice shortcut from C course | [2b61270](https://github.com/maghanoyzairylle-lab/c-study-lab/commit/2b612703b60e3c723876df6b5ec5b9fb8ebfd0ae) |
| 2026-12-24 00:06 | Keep lesson and exercise tabs within the C programming course | [f656886](https://github.com/maghanoyzairylle-lab/c-study-lab/commit/f656886b3b2e7d1b4e3d8cd4e005ff5f4acb3a44) |
| 2026-12-24 00:02 | Use clear Back buttons in course and lesson pages | [320cc60](https://github.com/maghanoyzairylle-lab/c-study-lab/commit/320cc601b2d1518a21e66c6a1f77b3513688ba42) |
| 2026-12-24 00:01 | Remember independent Study and Playground destinations | [2a79a31](https://github.com/maghanoyzairylle-lab/c-study-lab/commit/2a79a317421df71aed6d77684d9fb8ad1c550c23) |
| 2026-12-23 23:55 | Simplify study and playground language chooser pages | [0fd7b0c](https://github.com/maghanoyzairylle-lab/c-study-lab/commit/0fd7b0c93d06854e62b88636ee5f393481ac57b8) |
| 2026-12-23 23:51 | Choose Playground language before opening the C workspace | [42fbe01](https://github.com/maghanoyzairylle-lab/c-study-lab/commit/42fbe01461bd8a9b4532da33a5cce0912e5eeb99) |
| 2026-12-23 23:46 | Add multi-language study lounge and progressive C learning path | [4e2102b](https://github.com/maghanoyzairylle-lab/c-study-lab/commit/4e2102b25e45b0bf8862b39a93ab275f31f9f328) |
| 2026-12-23 23:39 | Align the account panel with the top of terminal showcase | [8d0a71c](https://github.com/maghanoyzairylle-lab/c-study-lab/commit/8d0a71c026eebe43ffc5a6901496cca06b9a67c9) |
| 2026-12-23 23:37 | Use consistent versioned public-page navigation | [107f452](https://github.com/maghanoyzairylle-lab/c-study-lab/commit/107f452f0100b8013aa100e5e60746d7fc07b1c6) |
| 2026-12-23 23:36 | Version entry links to avoid cached old appearance | [25064f3](https://github.com/maghanoyzairylle-lab/c-study-lab/commit/25064f399350ccdbf352fe80b4de4f5b97fafa93) |
| 2026-12-23 23:34 | Align public information pages and logo navigation with entrance | [d0f2e5d](https://github.com/maghanoyzairylle-lab/c-study-lab/commit/d0f2e5d1f7dbdc303ab218219c9db634e7611f10) |
| 2026-12-23 23:33 | Default JavaScript preview to Graphite Coral | [f967a87](https://github.com/maghanoyzairylle-lab/c-study-lab/commit/f967a875802f19d04dade5acea44aa84dc9d9c1d) |
| 2026-12-23 23:33 | Enlarge cascading terminals while retaining ivory palette | [fcb6ae9](https://github.com/maghanoyzairylle-lab/c-study-lab/commit/fcb6ae9b22cd228dd0378c832b24474e270de318) |
| 2026-12-23 23:29 | Improve GitHub sign-in icon contrast | [17e45bb](https://github.com/maghanoyzairylle-lab/c-study-lab/commit/17e45bbe0058a4b2c4ea6b4a644503508ac39244) |
| 2026-12-23 23:27 | Refine CodeZario entrance with warm editorial art direction | [d13b002](https://github.com/maghanoyzairylle-lab/c-study-lab/commit/d13b0020e184605da92d3d4bb31a44c9afe43148) |
| 2026-12-23 23:25 | Use overlapping desktop editor windows in entry showcase | [2611f37](https://github.com/maghanoyzairylle-lab/c-study-lab/commit/2611f371c65916b75636fd51575e605ccc0e6d87) |
| 2026-12-23 23:21 | Show five themed programming editors at once on the entry screen | [7289e63](https://github.com/maghanoyzairylle-lab/c-study-lab/commit/7289e6394d0f84f573b45bb08e7f083d32dd35eb) |
| 2026-12-23 23:16 | Move account controls right and preview languages in a terminal | [9d855a7](https://github.com/maghanoyzairylle-lab/c-study-lab/commit/9d855a7e1e7cc2a53595dfac00f67db1f0e30d3b) |
| 2026-12-23 23:11 | Redesign CodeZario entrance with theme and language previews | [cd73c03](https://github.com/maghanoyzairylle-lab/c-study-lab/commit/cd73c0384dc9daf646f87468d41f34c9ca8e9f29) |
| 2026-12-23 18:22 | Add Google Search Console website ownership proof | [3e4a5ce](https://github.com/maghanoyzairylle-lab/c-study-lab/commit/3e4a5ce40837d94489cc6150e205eca6a0d43658) |
| 2026-12-23 17:18 | Add consistent CodeZario browser icon | [3a8eaa2](https://github.com/maghanoyzairylle-lab/c-study-lab/commit/3a8eaa2db7dd861a1c1201afc73dc0d3142d5e2d) |
| 2026-12-23 17:18 | Polish account entry and fix workspace QA issues | [7db9f24](https://github.com/maghanoyzairylle-lab/c-study-lab/commit/7db9f24a3a671f61d5b51b89e6b30f9fed2a4906) |
| 2026-12-23 16:53 | Add CodeZario public information and privacy pages | [ab81f1a](https://github.com/maghanoyzairylle-lab/c-study-lab/commit/ab81f1aa32d4bbd122fdec65a31ac60dd50fa2d1) |
| 2026-12-23 16:20 | Rebrand CodeZario and improve account entry | [671bdd6](https://github.com/maghanoyzairylle-lab/c-study-lab/commit/671bdd6c306d81b08402d5fb507bffc4c9bf8580) |
| 2026-12-23 15:16 | Add signed-in profile and appearance menu | [5ecd64b](https://github.com/maghanoyzairylle-lab/c-study-lab/commit/5ecd64b2dd3216c6fbe003042cf74e4b0786d2a4) |
| 2026-12-21 22:37 | Launch C Study Lab | [990b111](https://github.com/maghanoyzairylle-lab/c-study-lab/commit/990b11141df2b7f2c7e659f56676df4a939cf578) |
