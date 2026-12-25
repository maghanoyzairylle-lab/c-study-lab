'use strict';

const accountStorageKey = key => 'account:' + window.studyLabAccountId + ':' + key;
const view = document.querySelector('#view');
const dialog = document.querySelector('#dialog');
const dialogForm = document.querySelector('#dialogForm');
const starter = '#include <stdio.h>\n\nint main(void) {\n    \n    return 0;\n}\n';
const allItems = modules.flatMap((module, m) => module.items.map((exercise, i) => ({
  ...exercise,
  required: exercise.required || ({ 'For Loops': 'for', 'While Loops': 'while',
    'Do-While Loops': 'do-while', 'Digit Problems': 'while' })[module.name],
  module: module.name, id: (m + 1) + '-' + (i + 1), m, i
})));
const get = id => document.getElementById(id);

function read(key, fallback) {
  try { return JSON.parse(localStorage.getItem(accountStorageKey(key))) ?? fallback; }
  catch { return fallback; }
}

function write(key, value) {
  if (window.CodeZarioTour?.active) return;
  try { localStorage.setItem(accountStorageKey(key), JSON.stringify(value)); }
  catch { get('announcement').textContent = 'Browser storage is unavailable.'; }
}

function escape(text) {
  return String(text).replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[char]);
}

const legacyRecordsKey = 'csit121.study.records.v1';
const recordPrefix = legacyRecordsKey + ':';
const legacyOutputFormatKey = 'csit121.study.outputFormat';
let legacyRecords = read(legacyRecordsKey, {});
let legacyOutputFormat = read(legacyOutputFormatKey, 1);
const learnerRecords = new Map();
let latestExerciseActivity = 0;
const tutorialResumeKey = accountStorageKey('codezario.tour.origin');
let learnerRoute = '#study';
let learnerRouteInitialized = false;
let tutorialState;

const preferences = { size: 14, wrap: false, tab: 4, editorTheme: 'lab', ...read('csit121.study.editor', {}) };
const themes = LAB_THEMES.map(([id]) => id);
const themeGroups = new Map();
for (const [id, name, group] of LAB_THEMES) {
  if (!themeGroups.has(group)) {
    const node = document.createElement('optgroup');
    node.label = group;
    themeGroups.set(group, node);
    get('theme').append(node);
  }
  themeGroups.get(group).append(new Option(name, id));
}
let currentTheme = localStorage.getItem(accountStorageKey('csit121-theme'));
if (!themes.includes(currentTheme)) currentTheme = 'pine';
function applyTheme(theme) {
  currentTheme = theme;
  document.body.dataset.theme = get('theme').value = theme;
  get('themeSwatch').dataset.swatch = theme;
  get('theme').codeZarioSync?.();
}
applyTheme(currentTheme);
get('theme').onchange = () => {
  const theme = get('theme').value;
  applyTheme(theme);
  if (window.CodeZarioTour?.active) return;
  try { localStorage.setItem(accountStorageKey('csit121-theme'), theme); }
  catch { get('announcement').textContent = 'Browser storage is unavailable.'; }
  LabAuth.saveProfile(window.studyLabAccountId, theme, 'c').catch(error => { get('announcement').textContent = error.message; });
};

const customKey = 'csit121.study.custom.v1';
const customStart = allItems.length;
let customItems = read(customKey, []);
allItems.push(...customItems);

function replaceCustomItems(items) {
  allItems.splice(customStart, customItems.length, ...items);
  customItems = items;
}
const finalsModule = modules.length + 1;
allItems.push(...finalsExercises.map((item, index) => ({
  ...item, id: 'finals-' + (index + 1), module: 'Finals practice', m: finalsModule, custom: true, bundled: true
})));

allItems.push(...intermediateExercises.map((item, i) => ({
  ...item, track: '122', custom: true, m: finalsModule + 1, i
})));

allItems.push(...lessonPracticeExercises.map(item=>({...item,module:studyLessons[item.lessonIndex].title})));

const difficulties = ['Beginner', 'Easy', 'Medium', 'Hard', 'Unrated'];
const difficultyByModule = [
  'BBEEE', 'BBEEM', 'BBEEMMM', 'BEEEMMM', 'EEMMMMM', 'EEEEE',
  'EEEEEMMMMMEEMEEMMMMH', 'BEEME', 'BEEME', 'BEEEE', 'MMMHM'
];
const finalsDifficulties = ['Easy', 'Easy', 'Medium', 'Easy', 'Easy', 'Easy', 'Medium', 'Beginner', 'Medium', 'Hard'];
const catalog = { query: '', filter: 'all', topic: 'all', expanded: new Set(), scroll: 0, track: '121' };
const sidebarState = { open: Boolean(read('csit121.study.sidebar', false)), query: '', expanded: new Set() };
let scratchOpen = Boolean(read('csit121.study.scratchOpen', false));
const paneSizeKey = 'csit121.study.paneSizes';
let paneSizes = read(paneSizeKey, {});
const battleSeen = { '121': new Set(), '122': new Set() };
let workspace;
let terminalOwner;
let terminalPendingRun = false;
let serverReady = false;
dialog.addEventListener('close', () => {
  if (dialog.open) return;
  terminalPendingRun = false;
  dialog.classList.remove('terminal-fullscreen');
  if (terminalOwner?.terminal) request('/api/stop', { id: terminalOwner.terminal }).catch(() => {});
});
async function refreshRunnerStatus() {
  if (location.protocol === 'file:') {
    serverReady = false;
    return false;
  }
  try {
    const data = await request('/api/status');

    serverReady = data?.interactive === true;
  } catch {
    serverReady = false;
  }
  return serverReady;
}
if (location.protocol !== 'file:') {
  refreshRunnerStatus();
  window.setInterval(async () => {
    const wasReady = serverReady;
    if (await refreshRunnerStatus() && !wasReady && dialog.open && get('runnerUnavailable') && terminalOwner) {
      const pending = terminalPendingRun;
      const owner = terminalOwner;
      openTerminal(owner, pending);
      if (pending) interactiveRun(owner);
    }
  }, 2500);
}
if (window.ace) ace.config.set('basePath', 'vendor');

function storedRecord(id) {
  const raw = localStorage.getItem(accountStorageKey(recordPrefix + id));
  if (raw !== null || !Object.hasOwn(legacyRecords, id)) return raw;
  const data = legacyRecords[id];
  if (id === 'playground' || legacyOutputFormat === 2) return JSON.stringify(data);
  // Keep the old output-format migration lazy so opening the app never rewrites legacy records.
  const migrated = { ...data, score: null };
  delete migrated.results;
  return JSON.stringify(migrated);
}

function recordState(id, tutorialDraft) {
  const records = tutorialState?.records || learnerRecords;
  if (records.has(id)) return records.get(id);
  let raw = null;
  let data = tutorialDraft;
  if (!tutorialState) {
    try {
      raw = storedRecord(id);
      data = JSON.parse(raw);
    } catch {}
  }
  data ??= { score: null, history: [] };
  data.history ??= [];
  for (const entry of data.history) {
    if (entry.output != null) entry.output = plainTerminalText(entry.output);
  }
  for (const result of Object.values(data.results || {})) {
    for (const field of ['output', 'diagnostic', 'transcript']) {
      if (result[field] != null) result[field] = plainTerminalText(result[field]);
    }
  }
  const state = { id, data, raw, ephemeral: Boolean(tutorialState) };
  records.set(id, state);
  return state;
}

function record(id) {
  return recordState(id).data;
}

function draftLabel(w) {
  const state = w.recordState;
  if (state.ephemeral) return 'Tutorial draft';
  if (state.conflict) return state.unsaved ?
    'Draft not saved. Copy your changes before reloading.' : 'Draft changed in another tab. Reload to edit.';
  if (state.error) return 'Draft not saved. Browser storage is unavailable.';
  if (state.unsaved) return 'Saving draft…';
  return w.data.files ? 'Draft saved' : 'Starter code';
}

function refreshDraftStatus(state) {
  if (workspace?.recordState === state) get('draftStatus').textContent = draftLabel(workspace);
  if (workspace?.scratch?.recordState === state) refreshRunView(workspace.scratch);
}

function persistRecord(state) {
  if (state.ephemeral) return;
  state.unsaved = true;
  state.pending = true;
  refreshDraftStatus(state);
  if (state.saving) return;

  const key = accountStorageKey(recordPrefix + state.id);
  const commit = () => {
    state.pending = false;
    if (state.conflict || storedRecord(state.id) !== state.raw) {
      state.conflict = true;
      get('announcement').textContent = 'This draft changed in another tab. Copy your changes before reloading.';
      return;
    }
    // Only actual learner record writes count as activity, never passive navigation or a tour.
    // Keep the timestamp on each independent exercise record, so concurrent distinct drafts
    // do not have to race over a shared list. The existing stale-record guard runs first.
    if (allItems.some(item => item.id === state.id)) {
      latestExerciseActivity = Math.max(Date.now(), latestExerciseActivity + 1);
      state.data.lastActivityAt = latestExerciseActivity;
    }
    const raw = JSON.stringify(state.data);
    localStorage.setItem(key, raw);
    state.raw = raw;
    state.error = false;
    state.unsaved = false;
  };
  const failed = () => {
    state.error = true;
    get('announcement').textContent = 'Browser storage is unavailable.';
  };
  // Different exercises use different keys. Web Locks serialize competing writes to the same key.
  if (window.navigator?.locks) {
    state.saving = window.navigator.locks.request(key, commit).catch(failed).finally(() => {
      state.saving = null;
      refreshDraftStatus(state);
      if (state.pending && !state.error) persistRecord(state);
    });
  } else {
    try { commit(); } catch { failed(); }
    refreshDraftStatus(state);
  }
}

window.addEventListener('storage', event => {
  if (event.storageArea !== localStorage) return;
  const prefix = accountStorageKey(recordPrefix);
  const changesLegacy = !event.key || event.key === accountStorageKey(legacyRecordsKey) ||
    event.key === accountStorageKey(legacyOutputFormatKey);
  if (changesLegacy) {
    legacyRecords = read(legacyRecordsKey, {});
    legacyOutputFormat = read(legacyOutputFormatKey, 1);
  }
  if (!changesLegacy && !event.key.startsWith(prefix)) return;
  for (const [id, state] of learnerRecords) {
    if ((!changesLegacy && event.key !== prefix + id) || storedRecord(id) === state.raw) continue;
    if (state.unsaved || workspace?.recordState === state || workspace?.scratch?.recordState === state) {
      state.conflict = true;
      refreshDraftStatus(state);
    } else learnerRecords.delete(id);
  }
  if (!tutorialState) {
    if (get('moduleList')) renderModules();
    if (typeof refreshCourseResumeLinks === 'function') refreshCourseResumeLinks();
  }
});

function status(item) {
  const r = record(item.id);
  if (r?.score?.passed === r?.score?.total && r?.score?.total && r.score.requirement !== false &&
      r.score.total === casesFor(item).length) return 'Complete';
  return r?.files || r?.history?.length ? 'In progress' : 'Not started';
}

function exerciseResumeOrigin(id) {
  const origin = record(id).lessonOrigin;
  if (Number.isInteger(origin) && studyLessons[origin]?.practice?.includes(id)) return origin;
  const origins = courseLessonOrder.filter(index => studyLessons[index].practice?.includes(id));
  return origins.length === 1 ? origins[0] : null;
}

function exerciseResumeHref(item) {
  return lessonExerciseHref(item, exerciseResumeOrigin(item.id));
}

function exerciseDraftRecency(item) {
  const state = recordState(item.id);
  if (state.ephemeral || !state.raw) return 0;
  try {
    const saved = JSON.parse(state.raw);
    if (Number.isFinite(saved.lastActivityAt) && saved.lastActivityAt > 0) return saved.lastActivityAt;
    // Old drafts did not record edit times. A saved run/check history is a useful
    // legacy approximation; if none exists, the course uses its existing fallback.
    return (Array.isArray(saved.history) ? saved.history : []).reduce(
      (latest, entry) => Math.max(latest, Date.parse(entry?.date) || 0), 0);
  } catch { return 0; }
}

function difficulty(item) {
  if (item.bundled) return finalsDifficulties[Number(item.id.split('-')[1]) - 1] || 'Unrated';
  if (item.custom) return item.difficulty || 'Unrated';
  return ({ B: 'Beginner', E: 'Easy', M: 'Medium', H: 'Hard' })[difficultyByModule[item.m]?.[item.i]] || 'Unrated';
}

function trackItems() {
  return catalog.track === 'all' ? allItems : allItems.filter(item => (item.track || '121') === catalog.track);
}

function matchingItems() {
  const query = catalog.query.trim().toLowerCase();
  return trackItems().filter(item => (
    (!query || [item.title, item.question, item.module, difficulty(item)].some(value => String(value ?? '').toLowerCase().includes(query))) &&
    (catalog.filter === 'all' || status(item) === catalog.filter) &&
    (catalog.topic === 'all' || catalog.topic === item.module)
  ));
}

function openExercise(item) {
  catalog.expanded.add(difficulty(item));
  if (!workspace) catalog.scroll = window.scrollY;
  location.hash = '#exercise/' + item.id;
}

function nextBattle(track, current) {
  const eligible = allItems.filter(item => (item.track || '121') === track && casesFor(item).length).map(item => item.id);
  const seen = battleSeen[track];
  let pool = eligible.filter(id => !seen.has(id) && id !== current);
  if (!pool.length) {
    seen.clear();
    pool = eligible.filter(id => id !== current);
  }
  const next = pool[Math.floor(Math.random() * pool.length)] || eligible[0];
  const base = track === '122' ? '#battle/122' : '#battle';
  if (!next) {
    location.replace('#language/c/exercises');
    return;
  }
  const target = base + '/' + next;
  if (!current) location.replace(target);
  else location.hash = target;
}

function renderCatalog() {
  const items = trackItems();
  const intermediate = catalog.track === '122';
  const complete = items.filter(item => status(item) === 'Complete').length;
  const next = intermediate ? items.find(item => status(item) === 'In progress') ||
    items.find(item => status(item) === 'Not started') : null;
  const topics = [...new Set(items.map(item => item.module))];
  view.innerHTML = '<section class="catalog course-catalog"><nav class="lounge-crumb" aria-label="Course navigation"><a class="quiet" href="#language/c">← Back</a></nav><div class="course-hero">' +
    '<div><p class="course-kicker">CODEZARIO · ' + (intermediate ? 'SEMESTER 2 PREVIEW' : 'SEMESTER 1 REVIEW') + '</p>' +
    '<h1>' + (intermediate ? 'Intermediate Programming' : 'C Foundations') + '</h1>' +
    '<p class="muted">' + (intermediate ? 'Start with a focused set of intermediate C programs and check exact output. This is a practice preview, not an official syllabus.' :
    'Review the first-semester lessons and exercises, from conditions through arrays.') + '</p></div>' +
    '<div class="course-meter"><strong>' + complete + ' / ' + items.length + '</strong><span>exercises complete</span></div></div>' +
    '<div class="course-tools-row"><nav class="course-tabs" aria-label="Course tracks">' +
    '<a href="#c-foundations"' + (!intermediate ? ' aria-current="page"' : '') + '>CSIT 121 · Review</a>' +
    '<a href="#csit122"' + (intermediate ? ' aria-current="page"' : '') + '>CSIT 122 · Practice</a></nav>' +
    '<div class="catalog-actions course-shortcuts"><a class="quiet" href="' +
    (intermediate ? '#battle/122' : '#battle') + '">C Battle Royal</a>' +
    (!intermediate ? '<a class="quiet" href="#lessons">Lessons</a><button class="quiet" id="addProblem">Create exercise</button>' : '') +
    '</div></div>' +
    (intermediate ? '<section class="course-next"><div><p class="course-kicker">' + (next ? 'NEXT IN THE TRACK' : 'TRACK COMPLETE') + '</p>' +
      '<h2>' + (next ? escape(next.title) : 'All starter exercises complete') + '</h2><p class="muted">Strings &amp; functions → pointers → structs &amp; arrays</p></div>' +
      (next ? '<a class="quiet primary" href="#exercise/' + next.id + '">' + (status(next) === 'In progress' ? 'Continue draft' : 'Start exercise') + '</a>' : '') +
      '</section>' : '') +
    '<div class="catalog-tools"><label class="search"><span class="sr-only">Search exercises</span>' +
    '<input type="search" id="search" placeholder="Search exercises" autocomplete="off"></label>' +
    '<label class="sr-only" for="topicFilter">Topic</label><select id="topicFilter"><option value="all">All topics</option>' +
    topics.map(topic => '<option>' + escape(topic) + '</option>').join('') + '</select>' +
    '<label class="sr-only" for="filter">Exercise status</label><select id="filter">' +
    '<option value="all">All statuses</option><option>Not started</option><option>In progress</option><option>Complete</option></select>' +
    '<span class="progress-note" id="catalogCount"></span></div><div id="moduleList"></div></section>';
  get('search').value = catalog.query;
  get('filter').value = catalog.filter;
  get('topicFilter').value = catalog.topic;
  get('search').oninput = e => { catalog.query = e.target.value; renderModules(); };
  get('filter').onchange = e => { catalog.filter = e.target.value; renderModules(); };
  get('topicFilter').onchange = e => { catalog.topic = e.target.value; renderModules(); };
  if (get('addProblem')) get('addProblem').onclick = () => editCustom();
  renderModules();
  requestAnimationFrame(() => window.scrollTo(0, catalog.scroll));
}

function renderModules() {
  const visible = matchingItems().sort(practiceSort);
  get('catalogCount').textContent = visible.length + ' of ' + trackItems().length + ' exercises shown';
  get('moduleList').innerHTML = difficulties.map(level => {
    const items = visible.filter(item => difficulty(item) === level);
    if (!items.length) return '';
    return '<details class="module difficulty-group" data-level="' + level + '"' +
      (catalog.track === '122' || catalog.query || catalog.expanded.has(level) ? ' open' : '') +
      '><summary><strong>' + level + '</strong><span class="module-total">' + items.length +
      (items.length === 1 ? ' exercise' : ' exercises') + '</span><span class="module-arrow" aria-hidden="true"></span></summary>' +
      '<div class="item-table" role="table" aria-label="' + level + ' exercises"><div class="table-head" role="row">' +
      '<span role="columnheader">Exercise</span><span role="columnheader">Status</span><span role="columnheader">Tests</span></div>' +
      items.map(item => {
        const label = status(item);
        const score = record(item.id).score;
        return '<div class="item-row" role="row"><span role="cell"><a data-open="' + item.id +
          '" href="#exercise/' + item.id + '">' + escape(item.title) + '</a><small>' + escape(item.module) +
          '</small></span><span role="cell" class="status ' + (label === 'Complete' ? 'passed' : '') + '">' +
          label + '</span><span role="cell">' + (score ? score.passed + ' / ' + score.total : '—') + '</span></div>';
      }).join('') + '</div></details>';
  }).join('') || '<p class="blank">No exercises match your search.</p>';
  get('moduleList').querySelectorAll('details').forEach(section => {
    section.ontoggle = () => {
      if (!catalog.query && section.isConnected) {
        if (section.open) catalog.expanded.add(section.dataset.level);
        else catalog.expanded.delete(section.dataset.level);
      }
    };
  });
  get('moduleList').querySelectorAll('[data-open]').forEach(link => {
    link.onclick = () => { catalog.scroll = window.scrollY; };
  });
}

const rowPrompt = 'Enter the number of rows: ';

function casesFor(item) {
  return item.custom && !item.bundled ? item.cases : builtInTestCases(item);
}

function inlineCode(text) {
  return text.split(String.fromCharCode(96)).map((part, i) => i % 2
    ? '<code>' + escape(part) + '</code>' : escape(part)).join('');
}

function caseDisplay(item, test, printed) {
  const raw = String(printed ?? '');
  const transcript = formatCaseTranscript(item, test, raw);
  return { raw, text: transcript, includesInput: normalizeOutput(transcript) !== normalizeOutput(raw) };
}

// The terminal includes typed input; the checker compares only what C prints.
function checkerOutput(display) {
  return display.includesInput
    ? '<details class="example-transcript"><summary>Printed output only (used by the checker)</summary>' +
      '<p class="muted">The values typed into the console are not extra printf statements.</p>' + codeBlock(display.raw) + '</details>'
    : '';
}

function expectedCaseOutput(item, test, sample = false) {
  const display = caseDisplay(item, test, test.expected);
  const label = display.includesInput ? 'Expected console output (with typed input)' : 'Expected program output';
  const heading = sample ? '<p class="muted sample-input-label">' + label + '</p>' : '<h3>' + label + '</h3>';
  const note = display.includesInput ? '<p class="muted console-input-note">Typed input is shown here as it appears in the terminal. You do not need to print it yourself.</p>' : '';
  return heading + codeBlock(display.text) + note + checkerOutput(display);
}

function actualCaseOutput(item, test, result, emptyMessage) {
  if (!result?.output) return '<h3>Your program output</h3><p class="muted">' + emptyMessage + '</p>';
  const display = caseDisplay(item, test, result.output);
  return '<h3>' + (display.includesInput ? 'Your console output (with typed input)' : 'Your program output') + '</h3>' +
    codeBlock(display.text) + checkerOutput(display);
}

function renderQuestion(item, cases) {
  const authored = item.custom && !item.bundled && !item.track;
  const samples = authored ? cases : cases.slice(0, 3);
  const technique = item.skill || ({
    'for': 'For loop', 'while': 'While loop', 'do-while': 'Do-while loop',
    'break': 'Break statement', 'continue': 'Continue statement', 'switch': 'Switch statement'
  }[item.required]) || item.required || (item.pattern ? 'Nested loops' : '');
  const examples = samples.map((test, i) => {
    return '<figure class="sample-run"><figcaption>Sample run ' + (i + 1) + '</figcaption>' +
      '<p class="muted sample-input-label">Input</p>' + codeBlock(test.input || '(No input)') +
      expectedCaseOutput(item, test, true) + '</figure>';
  }).join('');
  const heading = '<h1>' + escape(item.title) + '</h1><p class="question-task">' + escape(item.question) + '</p>';
  const required = technique ? '<h3>Required technique</h3><p>' + escape(technique) + '</p>' : '';
  if (item.custom) return heading + required +
    '<section class="question-format"><h3>Input</h3><p>' + escape(item.inputNotes) +
    '</p><h3>Output instructions</h3><p>' + escape(item.outputNotes) + '</p></section>' +
    '<section class="question-examples"><h3>Sample runs</h3>' + examples + '</section>';
  const diamond = item.pattern === 'diamond' || item.pattern === 'hollowDiamond';
  const [input, rules] = item.pattern ? [
    diamond ? 'One integer N. A valid total row count is odd and between 3 and 11, inclusive.'
      : 'One integer N from 3 through 12.',
    [patternOutputRules[item.pattern],
      ...(diamond ? ['If N is even, below 3, or above 11, print `Enter an odd number of rows from 3 to 11.` instead of the pattern.'] : []),
      item.pattern === 'timesGrid' ? 'Use a three-character right-aligned field for each product and one additional separator space between fields.'
        : (item.pattern === 'numPyramid' || item.pattern === 'palNumber') ? 'Place one separator space between padded numbers. Indent each row by (cell width + 1) × (N − row number) spaces.'
        : 'Use one space between positions or values. Preserve intentional leading and interior spaces.',
      'Print each row on its own line, without trailing spaces.']
  ] : questionFormats[item.id];
  const prompts = item.pattern ? [rowPrompt] : Object.keys(questionPrompts[item.id]);
  const repeated = ['3-3','3-6','4-1','4-2','4-3','4-4','4-5','4-6','4-7','11-1'].includes(item.id);
  const promptText = repeated ? 'Print the appropriate prompt every time the program asks for another value, following the rules below.' : 'Print the following prompt before reading input:';
  return heading + required +
    '<section class="question-format"><h3>Input</h3><p>' + escape(input) + '</p>' +
    '<h3>Output instructions</h3><p>' + promptText + '</p>' +
    '<ul class="prompt-lines">' + prompts.map(prompt => '<li><code>' + escape(prompt.trimEnd()) + '</code></li>').join('') +
    '</ul><p>Include one space after the colon in each prompt. Match what the program prints: the prompts, result text, capitalization, spaces, and line breaks. The console also shows the input you type; do not print that input just to copy the sample display.</p><ul>' +
    rules.map(rule => '<li>' + inlineCode(rule) + '</li>').join('') + '</ul></section>' +
    '<section class="question-examples"><h3>Sample runs</h3><p>The checker supplies the input and compares only what your program prints, including prompts.</p>' +
    examples + '</section>';
}

function formatWorkedSolution(code) {
  return String(code).replace(/\r\n/g, '\n').trimEnd() + '\n';
}

function button(label, id, classes = '') {
  return '<button type="button" class="' + classes + '" id="' + id + '">' + label + '</button>';
}

const paneDividers = {
  'question-width': { label: 'Question width', pane: 'detailsPane', area: 'panes', min: 17, max: 36 },
  'results-width': { label: 'Results width', pane: 'resultsPane', area: 'panes', min: 17, max: 40, reverse: true },
  'rail-width': { label: 'Question and Results width', pane: 'detailsPane', area: 'panes', min: 26, max: 63 },
  'rail-height': { label: 'Question height', pane: 'detailsPane', area: 'panes', min: 28, max: 66, rows: true },
  'compact-width': { label: 'Question width', pane: 'detailsPane', area: 'panes', min: 34, max: 64 },
  'compact-height': { label: 'Code height', pane: 'codePane', area: 'panes', min: 42, max: 64, rows: true, reverse: true },
  'phone-question': { label: 'Question height', pane: 'detailsPane', min: 200, max: 900, rows: true },
  'phone-code': { label: 'Code height', pane: 'codePane', min: 240, max: 900, rows: true },
  'phone-results': { label: 'Results height', pane: 'resultsPane', min: 200, max: 900, rows: true },
  'phone-playground': { label: 'Playground height', pane: 'scratchPane', min: 350, max: 1100, rows: true },
  'playground-width': { label: 'Playground width', pane: 'scratchPane', area: 'workspacePanes', min: 32, max: 54, reverse: true },
  'output-height': { label: 'Practice output height', pane: 'scratchNotes', area: 'scratchBody', min: 18, max: 53, rows: true, reverse: true },
  'sidebar-width': { label: 'Exercises sidebar width', pane: 'workspaceSidebar', min: 180, max: 370 }
};

function divider(name) {
  const { label, pane, rows } = paneDividers[name];
  return '<div class="grip" data-grip="' + name + '" role="separator" tabindex="0" aria-label="Resize ' +
    label + '" aria-controls="' + pane + '" aria-orientation="' + (rows ? 'horizontal' : 'vertical') +
    '" title="Drag to resize or double-click to reset"></div>';
}

function codeBlock(text) {
  return '<pre class="transcript"><span>' + escape(text) + '</span></pre>';
}

function renderWorkspace(item, battle = false, lessonOrigin = null) {
  // Fetch the local browser compiler's support files while the learner reads the question.
  request('/api/prewarm').catch(()=>{});
  const isLab = !item;
  const inLesson = Boolean(item&&!battle&&Number.isInteger(lessonOrigin));
  const id = item?.id || 'playground';
  const state = recordState(id);
  const { data, ephemeral } = state;
  const files = { ...(data.files || { 'main.c': starter }) };
  const previousRun=data.history.find(entry=>String(entry.label).startsWith('Terminal run')&&typeof entry.output==='string');
  const w = workspace = {
    consoleOutput:plainTerminalText(previousRun?.output||''),
    outputSource:previousRun?.selectedFile&&previousRun.files?{file:previousRun.selectedFile,files:previousRun.files}:null,
    item, battle, lessonOrigin:inLesson?lessonOrigin:null, id, data, ephemeral, recordState: state, files, file: Object.hasOwn(files, data.file) ? data.file : 'main.c',
    input: data.input ?? item?.input ?? '', cases: item ? casesFor(item) : [],
    results: (data.resultsFile || 'main.c') === (Object.hasOwn(files, data.file) ? data.file : 'main.c') ? { ...data.results } : {},
    requirement: (data.resultsFile || 'main.c') === (Object.hasOwn(files, data.file) ? data.file : 'main.c') ?
      (Object.hasOwn(data, 'resultsRequirement') ? data.resultsRequirement :
        (data.score?.file || 'main.c') === (data.file || 'main.c') ? data.score?.requirement : undefined) : undefined,
    openCases: new Set([0]), subtab: 'tests', job: null, terminal: null, dirty: Boolean(data.files)
  };
  const moduleItems = inLesson ? lessonExerciseItems(lessonOrigin) : item ? allItems.filter(x => item.track === '122' ? x.track === '122' : x.module === item.module && (x.track||'121')==='121') : [];
  const position = moduleItems.findIndex(x => x.id === id);
  const nextItem = !battle && position >= 0 ? moduleItems[position + 1] : null;
  const nextHref = nextItem ? lessonExerciseHref(nextItem, w.lessonOrigin) : '';
  w.nextHref = nextHref;
  view.innerHTML =
    '<section class="workbench' + (isLab ? ' stand-alone' : '') + (battle ? ' battle-workspace' : '') + '" aria-label="C workspace">' +
    '<div class="work-top">' +
    (battle ?
      '<div class="battle-left"><a class="back" href="#language/c">← Back</a>' + button('Show exercises', 'workspaceSidebarToggle', 'quiet small') + '</div>' +
      '<span class="crumb battle-title">C Battle Royal</span>' +
      '<div class="battle-right"><div class="workspace-actions" role="group" aria-label="Layout controls">' +
      button('Scratch Playground', 'tab-playground', 'quiet small') + button('Reset layout', 'resetLayout', 'quiet small') + '</div>' +
      button('Next', 'battleNext', 'primary small') + '</div>' :
      (isLab ? '<a class="back" href="#playground">← Playground languages</a><span class="crumb playground-title">C Playground</span>' +
        button('Reset layout', 'resetLayout', 'quiet small') :
        '<div class="exercise-left">' + (inLesson?'<a class="back" href="#lesson/'+lessonOrigin+'/practice">← Back to lesson</a>':'<a class="back" href="#language/c/exercises">← Back</a>' + button('Show exercises', 'workspaceSidebarToggle', 'quiet small')) + '</div><span class="crumb exercise-title">' +
        (inLesson?'<a href="#lesson/'+lessonOrigin+'/practice">Lesson '+lessonNumber(lessonOrigin)+': '+escape(studyLessons[lessonOrigin].title)+'</a>':linkedLesson(item)?'<a href="#lesson/'+linkedLessonIndex(item)+'">'+escape(linkedLesson(item))+'</a>':escape(item.module)) + '</span>' +
        '<div class="workspace-actions" role="group" aria-label="Layout controls">' + button('Scratch Playground', 'tab-playground', 'quiet small') + button('Reset layout', 'resetLayout', 'quiet small') + '</div>')) + '</div>' +
    '<div class="work-layout" id="workLayout">' + (item && !inLesson ? '<aside class="workspace-sidebar pane" id="workspaceSidebar" hidden>' +
    '<div class="pane-bar"><h2>Exercises</h2>' + button('Close', 'closeWorkspaceSidebar', 'small quiet') +
    '</div><div class="sidebar-controls"><label class="sr-only" for="sidebarSearch">Search workspace exercises</label>' +
    '<input id="sidebarSearch" type="search" placeholder="Find an exercise">' +
    '</div><nav id="sidebarItems" class="pane-scroll sidebar-items" aria-label="Exercises"></nav></aside>' +
    divider('sidebar-width') : '') + '<div class="workspace-panes" id="workspacePanes"><div class="panes" id="panes">' +
    (item ? '<section class="pane details-pane" id="detailsPane"><header class="pane-bar"><h2>Question</h2></header>' +
      '<div class="pane-scroll question">' + renderQuestion(item, w.cases) +
      (item.pattern ? '<div class="pattern-control"><label for="patternRows">Pattern rows</label><output id="rowCount">5</output></div>' +
        '<input id="patternRows" type="range" min="3" max="12" value="5"><pre class="transcript pattern" id="patternPreview">' +
        escape(renderPattern(item.pattern, 5)) + '</pre>' : '') + '</div>' +
      '<footer class="pane-actions">' + (item.custom && !item.bundled && !item.track ? button('Edit exercise', 'editProblem', 'quiet') : '') +
      (item.code ? button('View solution', 'solutionOpen', 'quiet full') : '') + '</footer></section>' +
      divider('question-width') : '') +
    '<section class="pane code-pane" id="codePane"><header class="pane-bar editor-bar">' +
    (isLab ? '<div class="file-tab-strip"><div id="fileTabs" class="file-tabs"></div>' +
      '<button id="addFile" type="button" class="small quiet file-add" title="Add an empty C source or header" aria-label="New tab">New tab</button></div>' :
      '<div id="fileTabs" class="file-tabs"></div>' + button('New tab', 'addFile', 'small quiet')) +
    '<div class="editor-tools">' + button('Settings', 'settings', 'small quiet') +
    button('Download', 'download', 'small quiet') + '</div></header>' +
    '<div id="editor" class="code-surface"></div>' + editorShortcut('editorRunHint') + '<footer class="pane-actions editor-actions">' +
    '<span class="editor-meta">C <span id="draftStatus">' + escape(draftLabel(w)) + '</span></span>' +
    button('Run code', 'run', isLab ? 'primary' : 'quiet') + (item ? button('Check code', 'check', 'primary') : '') + '</footer></section>' +
    divider('results-width') +
    '<section class="pane results-pane" id="resultsPane">' +
    '<div class="results-tabs" aria-label="Result views">' +
    (item ? '<button data-result="tests">Tests</button>' : '') +
    '<button data-result="console">Console</button><button data-result="history">History</button>' +
    (item ? '<button data-result="help">Help</button>' : '') + '</div><div class="pane-scroll results-body" id="resultsBody"></div>' +
    (item ? '<div class="result-footer" id="resultFooter"></div>' : '') + '</section>' +
    (item ? '<dialog id="solutionPane" class="solution-pane" aria-labelledby="solutionTitle">' +
      '<header class="pane-bar"><h2 id="solutionTitle">Worked solution</h2>' + button('Close', 'solutionClose', 'small quiet') + '</header>' +
      '<div class="solution-file"><span>main.c</span><span>C · Read only</span></div>' +
      '<div class="pane-scroll"><div id="solutionEditor" class="solution-code"></div>' +
      (item.explanation ? '<section class="solution-explanation"><h3>How it works</h3><p>' +
        escape(item.explanation) + '</p></section>' : '') + '</div><footer class="pane-actions">' +
      button('Copy code', 'copy', 'quiet') + button('Load into editor', 'loadSolution', 'quiet') +
      '</footer></dialog>' +
      ['rail-width', 'rail-height', 'compact-width', 'compact-height', 'phone-question', 'phone-code', 'phone-results'].map(divider).join('') : '') +
    '</div>' + (item ? divider('playground-width') + renderScratchPane() + divider('phone-playground') : '') + '</div></div>' +
    (item ? '<footer class="work-bottom"><span>' + (battle ? 'Random practice · ' + difficulty(item) :
      'Exercise ' + (position + 1) + ' of ' + moduleItems.length) + '</span><div>' +
      button('Finish practice', 'finish', 'primary') + (!battle && position > 0 ? '<a class="quiet" href="' + escape(lessonExerciseHref(moduleItems[position - 1],inLesson?lessonOrigin:null)) + '">Previous</a>' : '') +
      (nextHref ? '<a class="quiet" id="nextExercise" href="' + escape(nextHref) + '">Next exercise</a>' : '') +
      '</div></footer>' : '') + '</section>';

  w.installEditor = makeEditor(get('editor'), files[w.file], false, () => {
    w.files[w.file] = w.installEditor.value();
    draftChanged(w);
  }, 'run', 'editorRunHint');
  get('run').onclick = () => startTerminal(w);
  get('addFile').onclick = () => addFile(w);
  get('settings').onclick = () => settings(w);
  get('download').onclick = () => download(w);
  renderFiles(w);
  if (isLab) { w.subtab = 'console'; }
  else {
    if (item.code) bindQuestion(w);
    if (item.custom && !item.bundled && !item.track) get('editProblem').onclick = () => editCustom(item);
    get('tab-playground').onclick = () => {
      scratchOpen = !scratchOpen;
      write('csit121.study.scratchOpen', scratchOpen);
      showScratchPane(w, scratchOpen);
      if (scratchOpen && matchMedia('(max-width: 850px)').matches) {
        get('scratchPane').scrollIntoView({ block: 'start' });
      }
    };
    get('scratchClose').onclick = () => {
      get('tab-playground').click();
      get('tab-playground').focus();
    };
    showScratchPane(w, scratchOpen);
    get('check').onclick = () => checkCode(w, w.cases.map((_, n) => n), true);
    get('finish').onclick = () => finishPractice(w);
    if (battle) get('battleNext').onclick = () => nextBattle(item.track || '121', item.id);
  }
  switchMobile(w, isLab ? 'code' : 'details', false);
  renderResults(w);
  enableResizing(w);
  if (item && !inLesson) bindWorkspaceSidebar(w);
  window.scrollTo(0, 0);
}

function bindWorkspaceSidebar(w) {
  const toggle = get('workspaceSidebarToggle');
  const aside = get('workspaceSidebar');
  const search = get('sidebarSearch');
  const paint = () => {
    const query = sidebarState.query.trim().toLowerCase();
    const found = allItems.filter(item => [item.title, item.module, difficulty(item)]
      .some(text => text.toLowerCase().includes(query))).sort(practiceSort);
    get('sidebarItems').innerHTML = difficulties.map(level => {
      const group = found.filter(item => difficulty(item) === level);
      if (!group.length) return '';
      const open = Boolean(query) || sidebarState.expanded.has(level);
      const groupId = 'sidebarGroup-' + level.toLowerCase();
      return '<section class="sidebar-group"><button type="button" class="sidebar-group-toggle" data-sidebar-level="' + level +
        '" aria-controls="' + groupId + '" aria-expanded="' + open + '"><span>' + level + 
        ' Exercises</span><span class="sidebar-group-count">' + group.length + '</span><span class="sidebar-chevron" aria-hidden="true"></span></button>' +
        '<div id="' + groupId + '"' + (open ? '' : ' hidden') + '>' + group.map(item => '<a href="#exercise/' + item.id + '"' +
        (w.id === item.id ? ' aria-current="page"' : '') + '><span>' + escape(item.title) +
        '</span><small>' + escape(item.module) + '</small></a>').join('') + '</div></section>';
    }).join('') || '<p class="muted">No matching exercises.</p>';
  };
  const show = (open, focus = false) => {
    sidebarState.open = open;
    aside.hidden = !open;
    get('workLayout').classList.toggle('with-sidebar', open);
    toggle.setAttribute('aria-expanded', open);
    toggle.textContent = open ? 'Hide exercises' : 'Show exercises';
    if (focus) write('csit121.study.sidebar', open);
    if (open && focus) search.focus();
    if (!open && focus) toggle.focus();
    resizeWorkspaceEditors(w);
  };
  search.value = sidebarState.query;
  search.oninput = e => { sidebarState.query = e.target.value; paint(); };
  toggle.setAttribute('aria-controls', aside.id);
  toggle.onclick = () => show(!sidebarState.open, true);
  get('closeWorkspaceSidebar').onclick = () => show(false, true);
  aside.onkeydown = e => { if (e.key === 'Escape') show(false, true); };
  aside.onclick = e => {
    const groupButton = e.target.closest('[data-sidebar-level]');
    if (groupButton) {
      const level = groupButton.dataset.sidebarLevel;
      const open = groupButton.getAttribute('aria-expanded') !== 'true';
      groupButton.setAttribute('aria-expanded', String(open));
      get(groupButton.getAttribute('aria-controls')).hidden = !open;
      if (!sidebarState.query.trim()) {
        if (open) sidebarState.expanded.add(level);
        else sidebarState.expanded.delete(level);
      }
      return;
    }
    if (e.target.closest('a') && matchMedia('(max-width: 850px)').matches) {
      show(false);
      write('csit121.study.sidebar', false);
    }
  };
  paint();
  show(sidebarState.open);
}

function editorShortcut(id) {
  return '<p class="muted editor-keyboard-hint" id="' + id + '"' +
    (matchMedia('(any-pointer: fine)').matches ? '' : ' hidden') + '>' + (window.CodeZarioTour?.active?'Press Esc or F6 to return to tutorial controls.':'Press Esc or F6 to move focus to the Run button.') + '</p>';
}

function makeEditor(element, code, readOnly, changed, runId, hintId) {
  const bindEscapeToRun = input => {
    if (!runId) return;
    if (!get(hintId).hidden) input.setAttribute('aria-describedby', hintId);
    input.addEventListener('keydown', event => {
      if (window.CodeZarioTour?.active || event.altKey || event.ctrlKey || event.metaKey ||
          !['Escape', 'F6'].includes(event.key)) return;
      const run = get(runId);
      event.preventDefault();
      event.stopImmediatePropagation();
      if (run.disabled) {
        const actions = run.closest('footer');
        actions.tabIndex = -1;
        actions.focus();
      } else run.focus();
    }, true);
  };
  if (!window.ace) {
    const area = document.createElement('textarea');
    area.value = code;
    area.readOnly = readOnly;
    area.spellcheck = false;
    area.setAttribute('aria-label', readOnly ? 'Worked C solution' : 'C code editor');
    element.append(area);
    area.oninput = changed;
    bindEscapeToRun(area);
    return { value: () => area.value, set: value => { area.value = value; }, resize() {}, apply() {}, destroy() {},
      focus: () => area.focus() };
  }
  const editor = ace.edit(element);
  editor.session.setMode('ace/mode/c_cpp');
  editor.session.setUseWorker(false);
  editor.setOptions({ readOnly, showPrintMargin: false, highlightActiveLine: !readOnly, useSoftTabs: true });
  const input = editor.textInput.getElement();
  input.setAttribute('aria-label', readOnly ? 'Worked C solution' : 'C code editor');
  bindEscapeToRun(input);
  editor.setValue(code, -1);
  let updating = false;
  if (changed) editor.on('change', () => { if (!updating) changed(); });
  const apply = () => {
    editor.setTheme('ace/theme/' + preferences.editorTheme);
    editor.setFontSize(preferences.size);
    editor.session.setUseWrapMode(preferences.wrap);
    editor.session.setTabSize(preferences.tab);
  };
  apply();
  return {
    value: () => editor.getValue(),
    set(value) { updating = true; editor.setValue(value, -1); updating = false; },
    resize: () => editor.resize(),
    focus: (line, column) => {
      editor.focus();
      if (line) editor.gotoLine(line, column - 1, true);
    },
    apply, destroy: () => editor.destroy()
  };
}

function saveDraft(w) {
  w.dirty = true;
  const checkedFile = w.data.score?.file || 'main.c';
  if (w.data.score && JSON.stringify(filesForRun({ file: checkedFile, files: w.files })) !==
    JSON.stringify(filesForRun({ file: checkedFile, files: w.data.files || { 'main.c': starter } }))) {
    w.data.score = null;
  }
  w.data.files = { ...w.files };
  w.data.file = w.file;
  w.data.input = w.input;
  if (Number.isInteger(w.lessonOrigin)) w.data.lessonOrigin = w.lessonOrigin;
  persistRecord(w.recordState);
  refreshDraftStatus(w.recordState);
}

function clearResults(w) {
  w.lastCheck = null;
  w.requirement = undefined;
  w.results = {};
  w.data.results = {};
  w.data.resultsFile = w.file;
  delete w.data.resultsRequirement;
}

function draftChanged(w) {
  if (w.item && !w.owner) clearResults(w);
  saveDraft(w);
  if (!w.owner) renderResults(w);
}

function finishPractice(w) {
  const fromLesson=Number.isInteger(w.lessonOrigin);
  const destination=fromLesson?'#lesson/'+w.lessonOrigin+'/practice':'#language/c/exercises';
  if(fromLesson&&status(w.item)==='Complete'){location.hash=destination;return;}
  const score = w.data.score;
  const summary = score ? 'Last full check: ' + score.passed + ' of ' + score.total + ' tests passed.' :
    'You have not run a full check for this exercise.';
  showDialog('Finish practice', '<p>' + escape(summary) + '</p><p>Your draft and run history stay in this browser.</p>',
    fromLesson?'Back to lesson':'Back to study area', () => { location.hash = destination; });
}

function renderFiles(w) {
  const row = get(w.owner?'scratchFileTabs':'fileTabs');
  row.replaceChildren();
  Object.keys(w.files).forEach(name => {
    const tab = document.createElement('button');
    tab.type = 'button';
    tab.textContent = name;
    tab.setAttribute('aria-pressed', name === w.file);
    tab.onclick = () => {
      if (w.file === name) return;
      w.file = name;
      w.installEditor.set(w.files[name]);
      if (w.item && !w.owner) {
        clearResults(w);
        renderResults(w);
      }
      renderFiles(w);
      if (w.dirty || w.owner) saveDraft(w);
      if (!w.item && !w.owner) renderResults(w);
    };
    row.append(tab);
    if (name !== 'main.c' && name === w.file) {
      const remove = document.createElement('button');
      remove.type = 'button';
      remove.textContent = '×';
      remove.title = 'Remove ' + name;
      remove.setAttribute('aria-label', 'Remove ' + name);
      remove.onclick = () => showDialog('Remove ' + name + '?',
        '<p>This removes the file from the current draft.</p>', 'Remove file', () => {
          delete w.files[name];
          w.file = 'main.c';
          w.installEditor.set(w.files[w.file]);
          draftChanged(w);
          renderFiles(w);
        });
      row.append(remove);
    }
  });
}

function bindQuestion(w) {
  get('solutionOpen').onclick = () => {
    const pane = get('solutionPane');
    pane.showModal();
    if (!w.solutionEditor) w.solutionEditor = makeEditor(get('solutionEditor'), formatWorkedSolution(w.item.code), true);
    w.solutionEditor.resize();
    get('solutionClose').focus();
  };
  get('solutionClose').onclick = () => {
    get('solutionPane').close();
  };
  get('copy').onclick = async () => {
    try {
      await navigator.clipboard.writeText(formatWorkedSolution(w.item.code));
      get('copy').textContent = 'Copied';
      setTimeout(() => { if (workspace === w) get('copy').textContent = 'Copy code'; }, 1200);
    } catch {
      get('announcement').textContent = 'Copy is unavailable. Select the solution text to copy it.';
    }
  };
  get('loadSolution').onclick = () => showDialog('Load the worked solution?', '<p>This replaces the current main.c. Other files stay in your draft.</p>', 'Load solution', () => {
    w.files['main.c'] = formatWorkedSolution(w.item.code);
    w.file = 'main.c';
    w.installEditor.set(w.files[w.file]);
    draftChanged(w);
    renderFiles(w);
    get('solutionPane').close();
    switchMobile(w, 'code');
  });
  if (w.item.pattern) {
    get('patternRows').oninput = e => {
      const n = Number(e.target.value);
      get('rowCount').textContent = n;
      get('patternPreview').textContent = renderPattern(w.item.pattern, n);
    };
  }
}

function switchMobile(w, name, reveal = true) {
  resizeWorkspaceEditors(w);
  if (reveal && (scratchOpen || matchMedia('(max-width: 850px)').matches)) {
    get(name + 'Pane')?.scrollIntoView({ block: 'nearest' });
  }
}

function showScratchPane(w, open) {
  const pane = get('scratchPane');
  const toggle = get('tab-playground');
  pane.hidden = !open;
  toggle.setAttribute('aria-expanded', open);
  toggle.setAttribute('aria-controls', pane.id);
  get('workspacePanes').classList.toggle('with-scratch', open);
  if (open) initScratch(w);
  resizeWorkspaceEditors(w);
}

function resizeWorkspaceEditors(w) {
  if (w.resizeFrame) return;
  w.resizeFrame = requestAnimationFrame(() => {
    w.resizeFrame = null;
    if (workspace !== w) return;
    w.installEditor.resize();
    w.solutionEditor?.resize();
    w.scratch?.installEditor.resize();
  });
}

function renderScratchPane(lessonMode = false) {
  return '<section class="pane scratch-pane" id="scratchPane" aria-label="Scratch Playground" hidden>' +
    '<header class="pane-bar scratch-bar"><div class="scratch-title"><h2>' + (lessonMode?'Practice':'Scratch Playground') + '</h2></div>' +
    '<span class="editor-meta" id="scratchStatus" hidden></span>' +
    button('Close', 'scratchClose', 'small quiet') + '</header>' +
    '<div class="scratch-file-row"><div class="file-tabs" id="scratchFileTabs" aria-label="Practice files"></div>'+button('New tab','scratchAddFile','quiet small')+'</div>' +
    '<div class="scratch-body" id="scratchBody"><div class="scratch-editor-area">' +
    '<div id="scratchEditor" class="code-surface"></div>' + editorShortcut('scratchRunHint') +
    (lessonMode ? '<p id="lessonExampleStatus" class="muted" role="status" hidden></p>' : '') + '</div>' +
    divider('output-height') +
    '<aside class="scratch-notes" id="scratchNotes"><h3>Practice output</h3><p id="scratchOutputContext" class="muted scratch-output-context" role="status" hidden></p><pre class="transcript" id="scratchOutput" role="log" data-empty>'+(lessonMode?'Run code to see what your program prints. To start with an example, use the load button beside the lesson code.':'Run scratch to see output here.')+'</pre>' +
    (lessonMode?'<div class="scratch-inline-entry" id="scratchInlineEntry" hidden><label class="sr-only" for="scratchInput">Program input</label><input id="scratchInput" type="text" placeholder="Type input and press Enter" autocomplete="off" autocapitalize="off" spellcheck="false" disabled><button type="button" id="scratchSend" class="quiet small" disabled>Enter</button></div>':'<button type="button" id="scratchReopen" class="quiet small" hidden>Reopen terminal</button>') +
    '</aside></div>' +
    '<footer class="pane-actions scratch-actions">' +
    button(lessonMode?'Run code':'Run scratch', 'scratchRun', 'quiet') + (lessonMode?'<button type="button" class="quiet small" id="scratchStop" hidden>Stop</button>':button('Use in Code', 'scratchTransfer', 'quiet')) +
    '</footer></section>';
}

function initScratch(w) {
  if (w.scratch) return;
  const id = 'scratch:' + w.id;
  const temporary = w.lessonPractice && window.CodeZarioTour?.scratchDraft;
  const state = recordState(id, temporary || undefined);
  const { data, ephemeral } = state;
  const files = { ...(data.files || { 'main.c': temporary ? '' : starter }) };
  if (!Object.hasOwn(files, 'main.c')) files['main.c'] = temporary ? '' : starter;
  const previousRun=data.history.find(entry=>!String(entry.label).startsWith('Scratch sample')&&typeof entry.output==='string');
  const scratch = w.scratch = {
    owner: w, id, data, item: w.item, files, ephemeral, recordState: state, inline:Boolean(w.lessonPractice), inlineRun:null,
    file: Object.hasOwn(files,data.file)?data.file:'main.c', input: data.input ?? w.cases[0]?.input ?? '',
    consoleOutput: plainTerminalText(previousRun?.output || ''),
    outputSource: previousRun?.selectedFile&&previousRun.files?{file:previousRun.selectedFile,files:previousRun.files}:null,
    job: null, terminal: null
  };
  scratch.installEditor = makeEditor(get('scratchEditor'), scratch.files[scratch.file], false, () => {
    scratch.files[scratch.file] = scratch.installEditor.value();
    saveDraft(scratch);
  }, 'scratchRun', 'scratchRunHint');
  renderFiles(scratch);
  get('scratchAddFile').onclick=()=>addFile(scratch);
  get('scratchRun').onclick = () => scratch.inline ? runLessonPractice(scratch) : startTerminal(scratch);
  if(scratch.inline){
    get('scratchStop').onclick=()=>stopLessonPractice(scratch);
    get('scratchSend').onclick=()=>sendLessonInput(scratch);
    get('scratchInput').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();sendLessonInput(scratch);}};
  }else get('scratchReopen').onclick = () => openTerminal(scratch);
  if(get('scratchTransfer')) get('scratchTransfer').onclick = () => showDialog('Use scratch code in your answer?',
    '<p>This replaces the exercise’s main.c with your scratch code. Your scratch draft and any other answer files stay available.</p>',
    'Replace main.c', () => {
      w.files['main.c'] = scratch.installEditor.value();
      w.file = 'main.c';
      w.installEditor.set(w.files['main.c']);
      draftChanged(w);
      renderFiles(w);
      switchMobile(w, 'code');
      get('tab-code')?.focus();
    });
  refreshRunView(scratch);
}

async function loadLessonPracticeExample(owner, { code }) {
  if (owner !== workspace || !owner?.lessonPractice || get('scratchPane').hidden || typeof code !== 'string') {
    return { error: 'Open lesson Practice before loading this example.' };
  }
  const w = owner.scratch;
  if (w.recordState.conflict) return { error: 'Practice changed in another tab. Reload before loading an example.' };
  const existing = Object.keys(w.files).find(name => /^example(?:-\d+)?\.c$/.test(name) && w.files[name] === code);
  if (!existing && Object.keys(w.files).length >= 10) {
    return { error: 'All ten tabs are in use. Copy this example or remove a tab you no longer need.' };
  }

  let name = existing || 'example.c';
  if (!existing) {
    for (let suffix = 2; Object.hasOwn(w.files, name); suffix++) name = 'example-' + suffix + '.c';
    w.files[name] = code;
  }
  if (w.file !== name) {
    w.file = name;
    w.installEditor.set(code);
    saveDraft(w);
    renderFiles(w);
    await w.recordState.saving;
  }
  if (w.recordState.conflict || w.recordState.error) {
    return { error: name + ' is open in this tab. Copy it before reloading because it could not be saved.' };
  }
  return { filename: name };
}

// The explicit load button in the updated lesson view owns its own feedback.
view.addEventListener('click', async event => {
  const button = event.target.closest('[data-try-lesson-example]');
  const owner = workspace;
  if (!button || !owner?.lessonPractice || view.querySelector('[data-load-lesson-example]')) return;
  const index = Number(owner.id.slice('lesson:'.length));
  const code = studyLessons[index]?.topics[Number(button.dataset.tryLessonExample)]?.code;
  const result = await loadLessonPracticeExample(owner, { code });
  if (workspace !== owner) return;
  const status = get('lessonExampleStatus');
  status.hidden = false;
  status.textContent = result.error || result.filename + ' is ready. Select Run code to try the example.';
});

function isActiveRun(w) {
  return workspace === (w.owner || w);
}

function outputContextText(w) {
  if(!w.consoleOutput)return '';
  const source=w.outputSource;
  if(!source)return 'Previous output. Run the current file to see its result.';
  const stale=source.file!==w.file||
    JSON.stringify(filesForRun({file:source.file,files:source.files}))!==JSON.stringify(filesForRun(w));
  return stale?'Previous run: '+source.file+'. '+(source.file!==w.file?'You are editing '+w.file+'.':'The code has changed.')+' Run code to refresh.':
    (w.job?'Running '+source.file:'Last run: '+source.file);
}
function syncTerminalContext(w) {
  const label=terminalOwner===w&&dialog.open?get('terminalRunContext'):null;
  if(!label)return;
  const text=outputContextText(w);
  label.hidden=!text;
  if(label.textContent!==text)label.textContent=text;
}
function refreshRunView(w) {
  if (!isActiveRun(w)) return;
  syncTerminalContext(w);
  if (!w.owner) { renderResults(w); return; }
  get('scratchRun').disabled = Boolean(w.job);
  if(w.inline){
    const run=w.inlineRun,accepting=Boolean(run?.ready&&!run.stopRequested);
    get('scratchInlineEntry').hidden=!accepting;
    get('scratchInput').disabled=!accepting||Boolean(run?.sending);
    get('scratchSend').disabled=!accepting||Boolean(run?.sending);
    get('scratchStop').hidden=!w.job;
    get('scratchStop').disabled=Boolean(run?.stopRequested);
  }else get('scratchReopen').hidden = !w.terminal;
  const status = get('scratchStatus');
  const currentStatus = w.job || (w.data.files || w.recordState.unsaved || w.recordState.conflict || w.ephemeral ? draftLabel(w) : '');
  const output = get('scratchOutput');
  const context=get('scratchOutputContext');
  const outputLabel=outputContextText(w);
  context.hidden=!outputLabel;
  if(context.textContent!==outputLabel)context.textContent=outputLabel;
  const text = w.consoleOutput || (w.inline?'Run code to see what your program prints. To start with an example, use the load button beside the lesson code.':'Run scratch to see output here.');
  status.hidden = !currentStatus;
  if (status.textContent !== currentStatus) status.textContent = currentStatus;
  output.toggleAttribute('data-empty', !w.consoleOutput);
  if (output.textContent !== text){
    const atBottom=output.scrollHeight-output.clientHeight-output.scrollTop<30;
    output.textContent=text;
    if(w.inline&&atBottom)output.scrollTop=output.scrollHeight;
  }
}

function showDialog(title, content, submitLabel, handle) {
  if (dialog.open) dialog.close();
  const terminal = dialog.classList.contains('terminal-fullscreen');
  dialogForm.innerHTML = terminal ?
    '<header class="terminal-titlebar"><div class="terminal-title"><span class="terminal-mark" aria-hidden="true">&lt; &gt;</span>' +
    '<h2 id="dialogTitle">C Terminal</h2></div><div class="terminal-title-actions">' +
    '<button type="button" class="terminal-close" id="cancelDialog" aria-label="Close terminal" title="Close terminal">×</button></div></header>' +
    content :
    '<h2 id="dialogTitle">' + escape(title) + '</h2>' + content +
    '<p id="formError" role="alert"></p><div class="dialog-actions">' + button(submitLabel ? 'Cancel' : 'Close', 'cancelDialog', 'quiet') +
    (submitLabel ? '<button type="submit" class="primary">' + escape(submitLabel) + '</button>' : '') + '</div>';
  get('cancelDialog').onclick = () => dialog.close();
  dialogForm.onsubmit = e => {
    e.preventDefault();
    if (!handle) return;
    const error = handle(new FormData(dialogForm));
    if (error) get('formError').textContent = error;
    else dialog.close();
  };
  dialog.showModal();
  enhanceCodeZarioSelects(dialogForm);
}

function editCustom(item) {
  let rows = item?.cases.map(test => ({ ...test })) || [{ input: '', expected: '' }];
  const fields = '<label>Title<input name="title" maxlength="100" required value="' + escape(item?.title || '') +
    '"></label><label>Difficulty<select name="difficulty">' + difficulties.map(level =>
      '<option' + (level === (item?.difficulty || 'Unrated') ? ' selected' : '') + '>' + level + '</option>'
    ).join('') + '</select></label><label>Question<textarea name="question" rows="3" required>' + escape(item?.question || '') +
    '</textarea></label><label>Input instructions<textarea name="inputNotes" rows="2">' + escape(item?.inputNotes || '') +
    '</textarea></label><label>Output instructions<textarea name="outputNotes" rows="2">' + escape(item?.outputNotes || '') +
    '</textarea></label><label>Required construct or function<input name="required" maxlength="250" value="' +
    escape(item?.required || '') + '"></label><h3>Test cases</h3><p class="muted">Expected stdout includes text printed by printf, including prompts. Put anything you type in Input.</p>' +
    '<div id="caseFields"></div>' + button('Add test case', 'addCustomCase', 'quiet') +
    '<details class="optional-answer"><summary>Optional worked solution</summary><label>C code<textarea name="code" rows="4">' +
    escape(item?.code || '') + '</textarea></label><label>Explanation<textarea name="explanation" rows="2">' +
    escape(item?.explanation || '') + '</textarea></label></details>';
  const readCases = () => Array.from(get('caseFields').querySelectorAll('fieldset'), field => ({
    input: field.querySelector('[data-input]').value,
    expected: field.querySelector('[data-expected]').value
  }));
  const drawCases = () => {
    get('caseFields').innerHTML = rows.map((test, index) => '<fieldset><legend>Case ' + (index + 1) +
      '</legend><label>Input<textarea rows="2" data-input>' + escape(test.input) +
      '</textarea></label><label>Expected stdout<textarea rows="2" data-expected>' + escape(test.expected) +
      '</textarea></label>' + (rows.length > 1 ? '<button class="quiet small" type="button" data-remove="' + index +
      '">Remove case</button>' : '') + '</fieldset>').join('');
    get('caseFields').querySelectorAll('[data-remove]').forEach(el => el.onclick = () => {
      rows = readCases();
      rows.splice(Number(el.dataset.remove), 1);
      drawCases();
    });
    get('addCustomCase').disabled = rows.length >= 12;
  };
  showDialog(item ? 'Edit exercise' : 'Create your own C exercise', fields, 'Save exercise', form => {
    const value = name => String(form.get(name) || '').trim();
    const cases = readCases();
    if (!value('title') || !value('question')) return 'Enter a title and a question.';
    if (cases.some(test => new TextEncoder().encode(caseInput(test.input)).length > 7000))
      return 'Test input must fit in 7,000 UTF-8 bytes, including its final newline.';
    if (cases.some(test => new TextEncoder().encode(test.expected).length > 32768))
      return 'Expected output must fit in 32,768 UTF-8 bytes.';
    const entry = {
      id: item?.id || 'my-' + (globalThis.crypto?.randomUUID?.() || Date.now().toString(36)),
      title: value('title'), question: value('question'), inputNotes: value('inputNotes') || 'Use the inputs in the sample cases.',
      outputNotes: value('outputNotes') || 'Print the output shown for the sample cases.',
      code: value('code'), explanation: value('explanation'), required: value('required'), cases, custom: true,
      difficulty: value('difficulty'),
      module: 'My exercises', m: modules.length
    };
    replaceCustomItems(item ? customItems.map(custom => custom.id === item.id ? entry : custom) : [...customItems, entry]);
    if (item) {
      const state = recordState(item.id);
      state.data.score = null;
      state.data.results = {};
      delete state.data.resultsRequirement;
      persistRecord(state);
    }
    write(customKey, customItems);
    catalog.expanded.add(difficulty(entry));
    if (item) queueMicrotask(route);
    else if (window.CodeZarioTour?.active) renderModules();
    else openExercise(entry);
  });
  drawCases();
  get('addCustomCase').onclick = () => {
    rows = readCases();
    rows.push({ input: '', expected: '' });
    drawCases();
  };
}

function addFile(w) {
  showDialog('Add a C source or header', '<p>Each C tab is a separate runnable program. Header files can be included from any C tab.</p><label>Filename<input name="filename" required placeholder="practice.c" maxlength="46"></label>', 'Add file', fields => {
    const name = String(fields.get('filename')).trim();
    if (!/^[a-zA-Z0-9_-]{1,44}\.[ch]$/.test(name)) return 'Use a filename of up to 46 characters ending in .c or .h, without spaces.';
    if (Object.hasOwn(w.files, name)) return 'That file already exists.';
    if (Object.keys(w.files).length >= 10) return 'This workspace supports up to ten files.';
    w.files[name] = '';
    w.file = name;
    w.installEditor.set('');
    renderFiles(w);
    draftChanged(w);
  });
}

function settings(w) {
  showDialog('Editor settings',
    '<label>Font size<input type="number" name="size" min="12" max="24" value="' + preferences.size + '" required></label>' +
    '<label>Indent width<select name="tab"><option value="2"' + (preferences.tab === 2 ? ' selected' : '') +
    '>2 spaces</option><option value="4"' + (preferences.tab === 4 ? ' selected' : '') + '>4 spaces</option></select></label>' +
    '<label>Editor colors<select name="editorTheme"><option value="lab"' + (preferences.editorTheme === 'lab' ? ' selected' : '') +
    '>Match site theme</option><option value="tomorrow_night"' + (preferences.editorTheme === 'tomorrow_night' ? ' selected' : '') +
    '>Tomorrow Night</option><option value="monokai"' + (preferences.editorTheme === 'monokai' ? ' selected' : '') +
    '>Monokai</option></select></label>' +
    '<label class="check-label"><input type="checkbox" name="wrap" ' + (preferences.wrap ? 'checked' : '') + '> Wrap long lines</label>',
    'Apply', fields => {
      preferences.size = Number(fields.get('size'));
      preferences.tab = Number(fields.get('tab'));
      preferences.wrap = fields.has('wrap');
      preferences.editorTheme = fields.get('editorTheme');
      write('csit121.study.editor', preferences);
      w.installEditor.apply();
      w.solutionEditor?.apply();
      w.scratch?.installEditor.apply();
    });
}

function download(w) {
  const filename=w.file;
  showDialog('Download code?', '<p>Download <strong>'+escape(filename)+'</strong> to your device?</p><p class="muted">'+(w.ephemeral?'This is a temporary tutorial file. The download stays on your device; the demo itself is not saved.':'Your saved draft will stay in CodeZario.')+'</p>', 'Download file', () => {
    if(workspace!==w || !Object.hasOwn(w.files,filename))return 'The selected file is no longer available.';
    const url = URL.createObjectURL(new Blob([w.files[filename]], { type: 'text/plain' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
}

function enableResizing(w) {
  const workbench = get('workLayout').closest('.workbench');
  const saveSizes = () => write(paneSizeKey, paneSizes);
  const updateEditors = () => resizeWorkspaceEditors(w);
  const sizeObserver = w.sizeObserver = new ResizeObserver(updateEditors);

  for (const grip of workbench.querySelectorAll('[data-grip]')) {
    const name = grip.dataset.grip;
    const { pane, area, min, max, rows, reverse } = paneDividers[name];
    const panel = get(pane);
    const container = area ? get(area) : null;
    const axis = rows ? 'height' : 'width';
    const coordinate = rows ? 'clientY' : 'clientX';
    const direction = reverse ? -1 : 1;
    const unit = container ? '%' : 'px';
    const property = '--size-' + name;
    const measure = () => panel.getBoundingClientRect()[axis];
    const scale = () => container ? 100 / Math.max(1, container.getBoundingClientRect()[axis]) : 1;
    const clamp = value => Math.min(max, Math.max(min, Math.round(value * 10) / 10));
    const apply = () => {
      if (Number.isFinite(paneSizes[name])) workbench.style.setProperty(property, clamp(paneSizes[name]) + unit);
      else workbench.style.removeProperty(property);
    };
    const announceSize = () => {
      if (!grip.getClientRects().length) return;
      const value = Math.round(measure() * scale());
      grip.setAttribute('aria-valuemin', Math.min(min, value));
      grip.setAttribute('aria-valuemax', Math.max(max, value));
      grip.setAttribute('aria-valuenow', value);
      grip.setAttribute('aria-valuetext', value + (container ? ' percent' : ' pixels'));
    };
    const set = value => {
      paneSizes[name] = clamp(value);
      apply();
    };
    const observer = new ResizeObserver(announceSize);
    observer.observe(panel);
    if (container) observer.observe(container);
    w.dividerObservers ??= [];
    w.dividerObservers.push(observer);
    apply();

    let drag;
    grip.onpointerdown = event => {
      if (event.button !== 0 || !event.isPrimary) return;
      event.preventDefault();
      grip.focus({ preventScroll: true });
      grip.setPointerCapture(event.pointerId);
      drag = { start: event[coordinate], size: measure(), moved: false };
      grip.classList.add('dragging');
    };
    grip.onpointermove = event => {
      if (!drag || !grip.hasPointerCapture(event.pointerId)) return;
      const delta = event[coordinate] - drag.start;
      if (!delta && !drag.moved) return;
      drag.moved = true;
      set((drag.size + delta * direction) * scale());
    };
    grip.onlostpointercapture = () => {
      if (drag?.moved) saveSizes();
      drag = null;
      grip.classList.remove('dragging');
    };
    grip.ondblclick = () => {
      delete paneSizes[name];
      apply();
      saveSizes();
    };
    grip.onkeydown = event => {
      const [back, forward] = rows ? ['ArrowUp', 'ArrowDown'] : ['ArrowLeft', 'ArrowRight'];
      if (![back, forward, 'Home', 'End'].includes(event.key)) return;
      event.preventDefault();
      const step = (event.key === forward ? 1 : -1) * direction * (event.shiftKey ? 40 : 16);
      set(event.key === 'Home' ? min : event.key === 'End' ? max : (measure() + step) * scale());
      saveSizes();
    };
  }
  for (const id of ['editor', 'scratchEditor', 'solutionEditor']) {
    const editor = get(id);
    if (editor) sizeObserver.observe(editor);
  }
  get('resetLayout').onclick = () => {
    paneSizes = {};
    for (const name of Object.keys(paneDividers)) workbench.style.removeProperty('--size-' + name);
    saveSizes();
    get('announcement').textContent = 'Panel sizes reset.';
  };
}

function diagnosticLocation(text) {
  const match = String(text || '').match(/^([^:\n]+\.[ch]):(\d+):(\d+): (?:fatal )?error: (.*)$/m);
  if (!match) return null;
  const [, file, line, column, message] = match;
  return { file: file.replace(/^\.?(?:\/)+/, ''), line: Number(line), column: Number(column), message };
}

function diagnosticHelp(result) {
  if (result.outcome === 'compile') {
    const location = diagnosticLocation(result.diagnostic);
    const where = location ? ' Check ' + location.file + ', line ' + location.line + '.' : '';
    if (location?.message.includes("expected ';'")) return 'The compiler expects a semicolon.' + where + ' Look at the end of that line and the line above it.';
    if (/undeclared|implicit declaration|unknown type|undefined symbol/i.test(location?.message || result.diagnostic)) return 'The compiler does not recognize a name.' + where + ' Check the spelling and whether you included its header or declared it.';
    return 'The compiler could not build this program.' + where + ' Start with the first diagnostic below.';
  }
  if (result.outcome === 'runtime') return result.exit === 124 ?
    'The program ran out of time. Check whether it is waiting for input or a loop never ends.' :
    'The program started and then ended with an error. Review its output and diagnostics.';
  if (result.outcome === 'unavailable') {
    if (/compiler download did not finish/i.test(result.diagnostic || '')) return 'The compiler could not finish downloading. Check your internet connection and try again. The first run may take longer on a slow connection.';
    if (/compiler preparation timed out/i.test(result.diagnostic || '')) return 'The compiler itself took too long to prepare the program. This is not an infinite loop in your C code. Try again.';
    return 'The runner could not finish. Read the details and try again.';
  }
  return '';
}

function checkFeedback(w) {
  const check = w.lastCheck;
  if (!check || check.outputMatched && check.outcome !== 'technique') return '';
  const first = w.results[check.firstFailure];
  const printedNothing=check.outcome==='mismatch'&&first?.output===''&&String(w.cases[check.firstFailure]?.expected||'').length>0;
  const advice = check.outcome === 'mismatch' ? (printedNothing
    ? 'Your program printed nothing. Add a print instruction such as printf inside main, or open Help for a hint.'
    : 'Compare what your program printed with the expected output, including punctuation and spaces.') :
    check.outcome === 'technique' ? 'The output matched. The automatic source check did not find the required construct.' :
    diagnosticHelp(first || check);
  const title = ({ compile: 'Fix a compiler error', runtime: 'Review the program error',
    mismatch: 'Review the output differences', technique: 'Review the required technique', unavailable: 'Check could not finish' })[check.outcome];
  return '<section class="check-feedback" id="checkFeedback" tabindex="-1" role="region" aria-label="Check results">' +
    '<h3>' + title + '</h3><p>' + escape(advice) + '</p>' +
    button('Review code', 'reviewCheckCode', 'quiet small') + ' ' + button('Open help', 'reviewCheckHelp', 'quiet small') + '</section>';
}

function renderResults(w) {
  if (workspace !== w) return;
  for (const tab of view.querySelectorAll('[data-result]')) {
    tab.setAttribute('aria-pressed', tab.dataset.result === w.subtab);
    tab.onclick = () => { w.subtab = tab.dataset.result; renderResults(w); };
  }
  const body = get('resultsBody');
  if (w.subtab === 'tests') {
    const requiredName = w.item.skill || ({ while: 'While Loop', 'do-while': 'Do-While Loop', for: 'For Loop',
      switch: 'Switch Statement', break: 'Break Statement', continue: 'Continue Statement' })[w.item.required] || w.item.required;
    const requirement = (w.item.skill || w.item.required) ? '<section class="minimum-requirements" aria-label="Minimum Requirements">' +
      '<h3>Minimum Requirements <span class="requirement-info" title="The checker looks for a source-code pattern. Review how your code uses the technique." aria-label="The checker looks for a source-code pattern. Review how your code uses the technique.">?</span></h3>' +
      '<div class="requirement-card"><span class="requirement-status ' +
      (w.requirement === true ? 'is-passed' : w.requirement === false ? 'is-missing' : 'is-pending') + '" aria-hidden="true">' +
      (w.requirement === true ? '✓' : w.requirement === false ? '!' : '›') + '</span><span><strong>Should use:</strong> ' +
      escape(requiredName) + '</span>' + (w.requirement == null ? '<small>' + (w.requirement === null ? 'Review manually' : 'Not checked') + '</small>' :
        '<small>' + (w.requirement ? 'Found' : 'Missing') + '</small>') + '</div></section>' : '';
    const passed = Object.values(w.results).filter(testResult => testResult.passed).length;
    body.innerHTML = checkFeedback(w) + requirement + '<div class="test-heading"><h3>Test cases</h3><span class="muted">' +
      passed + ' / ' + w.cases.length + ' passed</span></div>' +
      w.cases.map((test, i) => renderTestCase(w, test, i)).join('');
    const review = get('reviewCheckCode');
    if (review) review.onclick = () => {
      const detail = diagnosticLocation(w.results[w.lastCheck.firstFailure]?.diagnostic);
      switchMobile(w, 'code');
      w.installEditor.focus(detail?.file === w.file ? detail.line : undefined, detail?.column);
    };
    const help=get('reviewCheckHelp');
    if(help)help.onclick=()=>{w.subtab='help';renderResults(w);get('resultsBody').scrollTop=0;};
    for (const control of body.querySelectorAll('[data-case]')) {
      control.querySelector('summary').onclick = () => {
        const index = Number(control.dataset.case);
        if (control.open) w.openCases.delete(index);
        else w.openCases.add(index);
      };
    }
    for (const control of body.querySelectorAll('[data-run-case]')) {
      control.onclick = () => {
        const index = Number(control.dataset.runCase);
        w.openCases.add(index);
        checkCode(w, [index], false);
      };
    }
  } else if (w.subtab === 'history') {
    body.innerHTML = w.data.history.length ? w.data.history.map((entry, i) =>
      '<article class="history-entry"><strong>' + escape(entry.label) + '</strong><time datetime="' +
      escape(entry.date) + '">' + escape(new Date(entry.date).toLocaleString()) + '</time><p>' +
      escape(entry.summary) + '</p><button class="quiet small" type="button" data-history="' + i + '">View run</button></article>'
    ).join('') : '<p class="blank">Runs and checks will appear here.</p>';
    body.querySelectorAll('[data-history]').forEach(node => node.onclick = () => historyDetail(w, Number(node.dataset.history)));
  } else if (w.subtab === 'help') {
    const sample=w.cases[0];
    const technique=String(w.item.skill||w.item.required||'').toLowerCase();
    const needsInput=Boolean(w.cases.some(c=>String(c.input||'').trim()));
    const topicHint=technique.includes('printf')||!needsInput&&w.item.lessonPractice&&w.item.lessonIndex===22?
      'Start with #include <stdio.h> and int main(void). Put the exact text inside double quotes in printf. Use \\n for a new line and finish each statement with a semicolon.':
      technique.includes('while')?'Decide which value changes each time and what condition should end the loop. Make sure that value changes inside the loop so it eventually stops.':
      technique.includes('for')?'Choose the starting value, the stopping condition, and how the counter changes. Trace the first two repetitions by hand.':
      technique.includes('if')||technique.includes('condition')?'Write down the possible conditions and which output belongs to each. Test a value below, at, and above a boundary.':
      technique.includes('array')?'Think about how many values are stored. Arrays use indexes starting at zero; the last valid index is one less than the length.':
      technique.includes('function')?'Identify what the function receives, what it computes, and whether it should return a value or print a result.':
      'Break the question into small steps. Identify the values, decide what calculation or decision is required, then print the result in the format requested.';
    const hints=Array.isArray(w.item.hints)?w.item.hints.filter(Boolean):[];
    body.innerHTML='<section class="practice-help"><h3>How to approach this exercise</h3><ol><li><strong>Read the question.</strong> Identify exactly what the program must do.</li><li><strong>Plan the inputs.</strong> '+(needsInput?'Use the Input example to see the values the program receives. Read them in the order shown.':'This exercise has no input, so do not add scanf or input prompts unless the question asks for them.')+'</li><li><strong>Work out the steps.</strong> '+escape(topicHint)+'</li><li><strong>Compare your output.</strong> Match the requested words, case, punctuation, spaces and line breaks. The checker accepts one optional final newline.</li><li><strong>Run, then check.</strong> Try the sample yourself, fix any errors, then use Check code to run the complete tests.</li></ol>'+
      (sample?'<section class="help-sample"><h3>Walk through the first test</h3><p><strong>Input:</strong> '+(String(sample.input||'').trim()?'These are the values the test supplies.':'No input is entered for this test.')+'</p>'+codeBlock(sample.input||'(No input)')+expectedCaseOutput(w.item,sample,true)+'<p>Predict the result on paper, then run your program and compare the two.</p></section>':'')+
      (hints.length?'<h3>Hints specific to this exercise</h3>'+hints.map((hint,i)=>'<details class="test-case"><summary>Reveal hint '+(i+1)+'</summary><p class="test-content">'+escape(hint)+'</p></details>').join(''):'')+
      '<h3>If you see an error</h3><p>Read the first error message. For example, <code>main.c:5:12: error: expected ;</code> refers to the file, line 5 and column 12. Look at that line and the one before it. Fix the missing semicolon or other problem, then run again. If the program runs but a test fails, compare Your console output with Expected console output. If the printed text differs, expand Printed output only to see what the checker compares.</p><p class="muted">Still stuck? Read the worked solution after trying the exercise yourself.</p>'+
      (w.item.code?'<button type="button" class="quiet full" id="helpSolution">Open worked solution</button>':'')+'</section>';
    if (get('helpSolution')) get('helpSolution').onclick = () => {
      switchMobile(w, 'details');
      get('solutionOpen').click();
    };
  } else {
    const context=outputContextText(w);
    body.innerHTML = '<h3>Program output</h3>' + (context?'<p class="muted" id="consoleOutputContext" role="status">'+escape(context)+'</p>':'') + codeBlock(w.consoleOutput || 'Run code to open the terminal.') +
      (w.consoleOutput ? '<button type="button" class="quiet full" id="reopenTerminal">Open terminal</button>' : '');
    if (get('reopenTerminal')) get('reopenTerminal').onclick = () => openTerminal(w, true);
  }
  if (w.item) get('resultFooter').textContent = w.job ? w.job :
    w.data.score ? 'Last full check: ' + w.data.score.passed + ' / ' + w.data.score.total + ' passed' +
      (w.data.score.total !== w.cases.length ? ' · previous case set' : '') +
      (w.data.score.requirement === false ? ' · construct missing' : '') : 'No full check yet';
  get('run').disabled = Boolean(w.job);
  if (get('check')) get('check').disabled = Boolean(w.job);
  const next = get('nextExercise');
  if (next) next.className = status(w.item) === 'Complete' ? 'primary' : 'quiet';
}


function renderTestCase(w, test, index) {
  const result = w.results[index];
  const title = test.label || 'Test case ' + (index + 1);
  const label = !result ? 'Ready' : result.passed ? 'Passed' : ({
    compile: 'Compiler error', runtime: 'Program error', unavailable: 'Unavailable'
  })[result.outcome] || (result.error ? 'Error' : 'Mismatch');
  const guidance = result ? diagnosticHelp(result) : '';
  const output = !result ? 'Run this test to see what your program prints.' :
    result.outcome === 'compile' ? 'The program could not run.' : 'Your program printed nothing.';
  return '<article class="case-card"><details data-case="' + index + '"' + (w.openCases.has(index) ? ' open' : '') +
    '><summary><span>' + escape(title) + '</span><small class="' + (result ? result.passed ? 'passed' : 'failed' : 'muted') +
    '">' + label + '</small></summary><div class="case-inspector">' +
    '<h3>Input supplied to the program</h3>' + codeBlock(test.input || '(No input)') +
    actualCaseOutput(w.item, test, result, output) +
    expectedCaseOutput(w.item, test) +
    (guidance ? '<p class="case-tip">' + escape(guidance) + '</p>' : '') +
    (result?.diagnostic ? '<details><summary>Diagnostics</summary>' + codeBlock(result.diagnostic) + '</details>' : '') +
    (result && !result.passed && !result.error && test.tip ? '<p class="case-tip">' + escape(test.tip) + '</p>' : '') +
    (result && !result.passed && !result.error ? '<details class="difference"><summary>See output differences</summary>' +
      outputDiff(test.expected, result.output) + '</details>' : '') +
    '</div></details>' +
    '<button class="quiet small case-run" type="button" data-run-case="' + index + '" aria-label="Run ' +
    escape(title.toLowerCase()) + '"' + (w.job ? ' disabled' : '') + '>Run</button></article>';
}

function normalizeOutput(value) {
  return value.replace(/\r\n/g, '\n').replace(/\n$/, '');
}

function outputDiff(expected, actual) {
  const want = normalizeOutput(expected).split('\n');
  const got = normalizeOutput(actual).split('\n');
  const visible = value => escape(value.replace(/ /g, '·').replace(/\t/g, '→'));
  function renderLine(line, other, className) {
    if (line === undefined) return '<code>—</code>';
    if (line === other) return '<code>' + visible(line) + '</code>';
    const comparison = other ?? '';
    const shared = Math.min(line.length, comparison.length);
    let start = 0;
    let end = 0;
    while (start < shared && line[start] === comparison[start]) start++;
    while (end < shared - start && line.at(-end - 1) === comparison.at(-end - 1)) end++;
    const changed = line.slice(start, line.length - end);
    return '<code>' + visible(line.slice(0, start)) +
      (changed || other === undefined ? '<mark class="' + className + '">' + (visible(changed) || '↵') + '</mark>' : '') +
      visible(line.slice(line.length - end)) + '</code>';
  }
  return '<p class="muted">· space · → tab · ↵ blank line</p>' +
    '<div class="diff-legend"><span class="diff-extra">Extra output</span><span class="diff-missing">Missing output</span></div>' +
    '<div class="diff-grid"><strong>Your output</strong><strong>Expected output</strong>' +
    Array.from({ length: Math.min(100, Math.max(want.length, got.length)) }, (_, i) => {
      return renderLine(got[i], want[i], 'diff-extra') + renderLine(want[i], got[i], 'diff-missing');
    }).join('') + '</div>';
}

function addHistory(w, entry) {
  w.data.history.unshift({ date: new Date().toISOString(), ...entry, output: plainTerminalText(entry.output ?? '') });
  w.data.history = w.data.history.slice(0, 12);
  if (Number.isInteger(w.lessonOrigin)) w.data.lessonOrigin = w.lessonOrigin;
  persistRecord(w.recordState);
}

function historyDetail(w, index) {
  const entry = w.data.history[index];
  const files = Object.entries(entry.files).map(([filename, text]) =>
    '<details><summary>' + escape(filename) + '</summary>' + codeBlock(text) + '</details>').join('');
  showDialog(entry.label, '<p>' + escape(entry.summary) + '</p>' + codeBlock(entry.output ?? '') +
    '<h3>Code snapshot</h3>' + files, 'Restore files', () => {
      w.files = { ...entry.files };
      w.file = Object.hasOwn(w.files, entry.selectedFile) ? entry.selectedFile : 'main.c';
      w.installEditor.set(w.files[w.file]);
      draftChanged(w);
      renderFiles(w);
    });
}

async function request(path, body) {
  const runner = await window.studyLabBrowserRunner;
  return runner.request(path, body);
}

const delay = ms => new Promise(resolve => setTimeout(resolve, ms));

function caseInput(input) {
  return input + (input && !input.endsWith('\n') ? '\n' : '');
}

async function batch(files, filename, input, signal) {
  return request('/api/batch', { files, filename, input: caseInput(input), signal });
}

function approveOnline(w, next) {
  if (serverReady) { next(); return; }
  showDialog('Browser runner unavailable',
    '<p>Use an up-to-date desktop browser and reload this tab. Your code has not been sent anywhere.</p>',
    '', null);
}

function checkCode(w, indexes, full) {
  if (w.job || !isActiveRun(w)) return;
  approveOnline(w, () => runCheck(w, indexes, full));
}


async function runCheck(w, indexes, full) {
  const selected = w.file;
  const files = filesForRun(w);
  if (!files) {
    showDialog('Select a C file', '<p>Header files cannot run by themselves. Select a .c tab before checking your code.</p>', '', null);
    return;
  }
  const snapshot = { ...w.files };
  const source = JSON.stringify(files);
  const unchangedRun = () => w.file === selected && source === JSON.stringify(filesForRun(w));
  const controller = w.checkController = new AbortController();
  const { signal } = controller;
  w.lastCheck = null;
  if (full) w.requirement = undefined;
  w.subtab = 'tests';
  w.job = 'Checking ' + indexes.length + (indexes.length === 1 ? ' case…' : ' cases…');
  renderResults(w);
  if (full) switchMobile(w, 'results');
  let passed = 0;
  let errors = 0;
  const checked = {};
  try {
    for (const index of indexes) {
      const test = w.cases[index];
      try {
        const result = await batch(files, selected, test.input, signal);
        if (signal.aborted || !isActiveRun(w)) return;
        const matches = result.exit === 0 && normalizeOutput(result.output) === normalizeOutput(test.expected);
        if (result.outcome === 'unavailable') errors++;
        checked[index] = { ...result, output: plainTerminalText(result.output), error: result.exit !== 0,
          passed: matches, outcome: result.exit === 0 ? (matches ? 'passed' : 'mismatch') : result.outcome || 'runtime' };
        if (matches) passed++;
      } catch (error) {
        if (signal.aborted || !isActiveRun(w)) return;
        errors++;
        checked[index] = { passed: false, error: true, outcome: 'unavailable', output: '', diagnostic: plainTerminalText(error.message) };
      }
      if (unchangedRun()) Object.assign(w.results, checked);
      renderResults(w);
    }
    const summary = passed + ' / ' + indexes.length + ' passed' + (errors ? ' · ' + errors + ' unavailable' : '');
    const unchanged = unchangedRun();
    const outputMatched = passed === indexes.length && indexes.length > 0;
    const hasTechnique = Boolean(w.item.required || w.item.skill);
    const manual = techniqueSelfCheck(w.item);
    const requirement = full && outputMatched && hasTechnique ? studyTechniqueCheck(files, w.item) ?? null : undefined;
    const firstFailure = indexes.find(index => !checked[index].passed);
    const outcome = checked[firstFailure]?.outcome || (requirement === false ? 'technique' :
      (requirement === null || manual) ? 'manual' : 'passed');
    const check = { outcome, passed, total: indexes.length, outputMatched,
      complete: full && outputMatched && requirement !== false, firstFailure };
    if (unchanged) {
      if (full) {
        w.lastCheck = check;
        w.requirement = requirement;
        w.data.resultsRequirement = requirement;
        if (!errors) w.data.score = { passed, total: indexes.length, requirement, file: selected };
        if (firstFailure !== undefined) w.openCases.add(firstFailure);
      }
      w.data.results = { ...w.results };
      w.data.resultsFile = selected;
    }
    addHistory(w, { label: (full ? 'Full check' : 'Case ' + (indexes[0] + 1)) + ' · ' + selected, summary,
      check, files: snapshot, selectedFile: selected,
      output: indexes.map(i => 'Case ' + (i + 1) + '\n' + ([checked[i].output, checked[i].diagnostic].filter(Boolean).join('\n') || '(empty)')).join('\n\n') });
  } finally {
    w.checkController = null;
    w.job = null;
    renderResults(w);
  }
  if (!full || !w.lastCheck || dialog.open || !isActiveRun(w)) return;
  if (w.lastCheck.complete) showCheckSummary(w);
  else get('checkFeedback')?.focus();
}

function techniqueSelfCheck(item) {
  return item.selfCheck || item.question.match(/(?:^|\n)Self-check:\s*([^\n]+)/i)?.[1] ||
    (item.pattern ? 'Check that one loop builds each row and a nested loop fills its positions.' : '');
}

function showCheckSummary(w) {
  const { passed, total, outcome } = w.lastCheck;
  const manual = techniqueSelfCheck(w.item);
  const content = '<section class="check-result-card success"><div class="check-result-hero">' +
    '<span class="check-result-icon" aria-hidden="true">✓</span>' +
    '<div><p class="check-result-topic">' + escape(w.item.title) + '</p>' +
    '<p class="check-result-message">Your program produced the expected output for every test.</p></div></div>' +
    '<div class="check-result-score"><span><strong>' + passed + '</strong><span class="check-result-total"> / ' + total +
    '</span></span><span class="muted">Tests passed</span></div>' +
    '<div class="check-result-meter" role="progressbar" aria-label="Test cases passed" aria-valuemin="0" aria-valuemax="' +
    total + '" aria-valuenow="' + passed + '"><span style="width:100%"></span></div>' +
    '<div class="check-result-counts"><span class="passed">✓ ' + passed + ' passed</span></div>' +
    (w.requirement === true ? '<p>The automatic source check found the required construct.</p>' : '') +
    (outcome === 'manual' ? '<p><strong>Self-check the method.</strong> ' +
      escape(manual || 'Review how your code uses the technique named in the question.') +
      ' Verify the method by reading your code.</p>' : '') + '</section>';
  showDialog('All test outputs match', content, '', null);
  const close = get('cancelDialog');
  close.textContent = 'Review results';
  const actions = close.parentElement;
  if (window.CodeZarioTour?.active) {
    close.className = 'primary';
    close.onclick=()=>{dialog.close();requestAnimationFrame(()=>window.CodeZarioTour?.restoreActionFocus?.());};
    return;
  }
  close.onclick=()=>{
    dialog.close();
    requestAnimationFrame(()=>{
      if(!isActiveRun(w)||dialog.open)return;
      const heading=view.querySelector('.test-heading h3');
      if(heading){heading.tabIndex=-1;heading.focus();}
      else view.querySelector('[data-result="tests"]')?.focus();
    });
  };
  if (w.nextHref) {
    actions.insertAdjacentHTML('beforeend', '<a class="primary" id="checkNext" href="' + escape(w.nextHref) + '">Next exercise</a>');
    get('checkNext').onclick = () => dialog.close();
    actions.insertAdjacentHTML('beforeend', button('Finish practice', 'checkFinish', 'quiet'));
  } else {
    actions.insertAdjacentHTML('beforeend', button('Finish practice', 'checkFinish', 'primary'));
  }
  get('checkFinish').onclick = () => {dialog.close(); finishPractice(w);};
}

function openTerminal(w, runWhenReady = false) {
  terminalOwner = w;
  if (dialog.open) dialog.close();
  dialog.classList.add('terminal-fullscreen');
  const unavailable = !serverReady;
  terminalPendingRun = unavailable && runWhenReady;
  const content = unavailable ?
    '<div id="runnerUnavailable" class="terminal-console terminal-unavailable"><p>Live terminal unavailable.</p>' +
      '<p>The browser C runner needs an isolated page. Use an up-to-date desktop browser and reload this tab.</p>' +
      button('Check runner', 'runnerRetry', 'primary') + '</div>' :
    '<div class="terminal-console terminal-console-context"><p id="terminalRunContext" class="muted terminal-run-context" hidden></p><pre id="terminalOutput" class="terminal-output" aria-live="polite">' +
      '<span id="terminalTranscript">' + escape(w.consoleOutput || 'Ready to run.') + '</span>' +
      '<span id="terminalEntry" class="terminal-entry" hidden><input id="terminalInput" type="text" aria-label="Type input in the terminal"' +
      ' autocomplete="off" autocapitalize="off" spellcheck="false" disabled></span></pre></div>';
  showDialog(w.owner ? 'Scratch Playground terminal' : 'C terminal', content, '', null);
  get('cancelDialog')?.focus({preventScroll:true});
  syncTerminalContext(w);
  if (unavailable) {
    get('runnerRetry').onclick = async () => {
      get('runnerRetry').disabled = true;
      const ready = await refreshRunnerStatus();
      if (ready && isActiveRun(w) && terminalOwner === w && dialog.open) {
        const start = runWhenReady || terminalPendingRun;
        terminalPendingRun = false;
        openTerminal(w, start);
        if (start) interactiveRun(w);
      }
      else {
        const retry = get('runnerRetry');
        if (retry) retry.disabled = false;
      }
    };
    return;
  }
  if (get('terminalInput')) get('terminalInput').onkeydown = async e => {
    if (e.key !== 'Enter' || !w.terminal) return;
    e.preventDefault();
    const line = e.target.value;
    const input = e.target;
    input.disabled = true;
    try {
      await request('/api/input', { id: w.terminal, line });
      input.value = '';
      input.style.width = '1ch';
    } catch (error) {
      paintTerminal(w, w.consoleOutput + '\n' + error.message);
    } finally {
      if (w.terminal && isActiveRun(w) && !input.closest('[hidden]')) {
        input.disabled = false;
        input.focus();
      }
    }
  };
  get('terminalInput').oninput = e => {
    e.target.style.width = Math.max(1, e.target.value.length + 1) + 'ch';
  };
}

function plainTerminalText(text) {
  return String(text)
    .replace(/(?:\x1b\]|\x9d)[^\x07\x1b\x9c]*(?:\x07|\x1b\\|\x9c)/g, '')
    .replace(/(?:\x1b[PX^_]|[\x90\x98\x9e\x9f])[^\x1b\x9c]*(?:\x1b\\|\x9c)/g, '')
    .replace(/(?:\x1b\[|\x9b)[0-?]*[ -/]*[@-~]|\x1b[ -/]*[@-Z\\-_]/g, '');
}

// Lesson Practice is self-contained. Other C workspaces retain their existing terminal.
async function sendLessonInput(w){
  const run=w.inlineRun;
  if(!run?.id||!run.ready||run.sending||run.stopRequested||!isActiveRun(w))return;
  const input=get('scratchInput'),line=input.value;
  run.sending=true;refreshRunView(w);
  try{
    await request('/api/input',{id:run.id,line});
    if(isActiveRun(w)&&w.inlineRun===run)input.value='';
  }catch(error){if(isActiveRun(w)&&w.inlineRun===run)paintTerminal(w,w.consoleOutput+'\n'+error.message);}
  finally{
    run.sending=false;
    if(isActiveRun(w)&&w.inlineRun===run){refreshRunView(w);if(run.ready&&!run.stopRequested)input.focus({preventScroll:true});}
  }
}
function stopLessonPractice(w){
  const run=w?.inlineRun;if(!run||run.stopRequested)return;
  run.stopRequested=true;run.ready=false;
  if(run.id)request('/api/stop',{id:run.id}).catch(()=>{});
  if(isActiveRun(w)){w.job='Stopping…';refreshRunView(w);}
}
async function runLessonPractice(w){
  if(w.job||!isActiveRun(w))return;
  const files=filesForRun(w),selected=w.file,snapshot={...w.files};
  if(!files){w.outputSource=null;paintTerminal(w,'This is a header file. Select a .c program tab, then run it.');return;}
  w.outputSource={file:selected,files:snapshot};
  const run=w.inlineRun={id:null,ready:false,sending:false,stopRequested:false,focused:false};
  w.job='Preparing compiler…';paintTerminal(w,'Preparing the C compiler…');refreshRunView(w);
  const input=get('scratchInput');input.value='';
  try{
    const ready=await refreshRunnerStatus();
    if(!isActiveRun(w)||run.stopRequested)return;
    if(!ready){paintTerminal(w,'The C runner is unavailable in this browser. Reload the page in a current browser and try again.');return;}
    const handle=await request('/api/start',{files,filename:selected});
    run.id=w.terminal=handle.id;
    if(!isActiveRun(w)||run.stopRequested){await request('/api/stop',{id:handle.id}).catch(()=>{});return;}
    while(isActiveRun(w)&&w.inlineRun===run){
      const state=await request('/api/run/'+handle.id);
      if(!isActiveRun(w)||w.inlineRun!==run)return;
      run.ready=!state.done&&!run.stopRequested&&(state.phase==='running'||!state.phase);
      const phase=({loading:'Loading the C compiler… First run may take a few minutes on a slow connection.',compiling:'Compiling the selected C file…',linking:'Preparing your program…',running:'Program running. Type input below if it asks for any.'})[state.phase]||'Running…';
      w.job=run.stopRequested?'Stopping…':phase;
      paintTerminal(w,state.done?completedRunText(state):state.transcript||phase);
      if(run.ready&&!run.focused&&!get('scratchPane').hidden){run.focused=true;input.focus({preventScroll:true});}
      if(state.done){
        addHistory(w,{label:'Practice run · '+selected,summary:'Exit status '+state.exit,output:w.consoleOutput,files:snapshot,selectedFile:selected});
        break;
      }
      await delay(130);
    }
  }catch(error){if(isActiveRun(w)&&w.inlineRun===run)paintTerminal(w,error.message);}
  finally{
    if(w.inlineRun===run){
      if(run.stopRequested&&isActiveRun(w)&&!w.consoleOutput.includes('[Program exited:'))paintTerminal(w,'Program stopped.');
      w.terminal=null;w.job=null;w.inlineRun=null;
      if(isActiveRun(w)){
        const focused=document.activeElement;
        const restore=focused===document.body||focused===input||focused===get('scratchSend')||focused===get('scratchStop');
        input.value='';refreshRunView(w);
        // Hiding the completed run's input should not strand keyboard focus on BODY.
        // Never move a learner who has already deliberately focused another control.
        if(restore&&!get('scratchPane').hidden){if(window.CodeZarioTour?.active)window.CodeZarioTour.restoreActionFocus?.();else get('scratchRun')?.focus({preventScroll:true});}
      }
    }
  }
}

function completedRunText(state) {
  const guidance = state.outcome === 'exit' && !state.output ?
    'Your program finished successfully. It did not print anything. Add a printf statement if you want to display a message.' :
    state.outcome === 'exit' && !state.output.trim() ? 'Your program finished successfully. It printed only whitespace.' :
    state.outcome === 'exit' ? 'Your program finished successfully.' :
    state.outcome === 'stopped' ? 'Program stopped.' : diagnosticHelp(state);
  return [guidance, state.transcript, '[Program exited: ' + state.exit + ']'].filter(Boolean).join('\n');
}

function paintTerminal(w, text) {
  text=plainTerminalText(text);
  w.consoleOutput = text;
  syncTerminalContext(w);
  const out = get('terminalOutput');
  const transcript = get('terminalTranscript');
  if (w.owner && isActiveRun(w)) refreshRunView(w);
  if (isActiveRun(w) && terminalOwner === w && dialog.open && out) {
    if (transcript) transcript.textContent = text;
    else out.textContent = text;
    out.scrollTop = out.scrollHeight;
  }
}

async function startTerminal(w) {
  if (w.job || !isActiveRun(w)) return;
  w.job = 'Preparing compiler…';
  refreshRunView(w);
  const ready = await refreshRunnerStatus();
  w.job = null;
  if (!isActiveRun(w)) return;
  refreshRunView(w);
  openTerminal(w, true);
  if (ready) interactiveRun(w);
}

async function interactiveRun(w) {
  if (w.job || !isActiveRun(w)) return;
  terminalPendingRun = false;
  const selected = w.file;
  const files = filesForRun(w);
  const snapshot = { ...w.files };
  if (!files) {
    w.outputSource=null;
    paintTerminal(w, 'Header files cannot run by themselves. Select a .c tab to run that source file.');
    return;
  }
  w.outputSource={file:selected,files:snapshot};
  const input = terminalOwner === w && dialog.open ? get('terminalInput') : null;
  const entry = terminalOwner === w && dialog.open ? get('terminalEntry') : null;
  if (input) {
    input.value = '';
    input.style.width = '1ch';
    input.disabled = true;
  }
  if (entry) entry.hidden = true;
  w.job = 'Program running…';
  if (!w.owner) w.subtab = 'console';
  refreshRunView(w);
  paintTerminal(w, 'Compiling…');
  try {
    const handle = await request('/api/start', { files, filename: selected });
    if (!isActiveRun(w) || terminalOwner !== w || !dialog.open) {
      request('/api/stop', { id: handle.id }).catch(() => {});
      return;
    }
    w.terminal = handle.id;
    let entered = false;
    for (;;) {
      if (!isActiveRun(w)) return;
      const state = await request('/api/run/' + handle.id);
      if (!isActiveRun(w)) return;
      const line = terminalOwner === w && dialog.open ? get('terminalInput') : null;
      const entry = terminalOwner === w && dialog.open ? get('terminalEntry') : null;
      const running = !state.done && (state.phase === 'running' || !state.phase);
      if (line) line.disabled = !running;
      if (entry) entry.hidden = !running;
      if (line && !entered && running) { line.focus(); entered = true; }
      const phase = ({loading:'Loading the C compiler… First run may take a few minutes on a slow connection.', compiling:'Compiling the selected C file…', linking:'Linking your program…', running:'Program running. Type input here if needed.\n'})[state.phase] || 'Running…';
      paintTerminal(w, state.done ? completedRunText(state) : state.transcript || phase);
      if (state.done) {
        addHistory(w, { label: 'Terminal run · ' + selected, summary: 'Exit status ' + state.exit, output: w.consoleOutput, files: snapshot, selectedFile: selected });
        break;
      }
      await delay(130);
    }
  } catch (error) {
    paintTerminal(w, error.message);
  } finally {
    w.terminal = null;
    w.job = null;
    const input = terminalOwner === w && dialog.open ? get('terminalInput') : null;
    const entry = terminalOwner === w && dialog.open ? get('terminalEntry') : null;
    const restore=dialog.open&&terminalOwner===w&&(document.activeElement===document.body||document.activeElement===input);
    if (input && isActiveRun(w)) input.disabled = true;
    if (entry) entry.hidden = true;
    refreshRunView(w);
    if(restore&&dialog.open&&terminalOwner===w)get('cancelDialog')?.focus({preventScroll:true});
  }
}

function renderFinals() {
  const exercises = allItems.filter(item => item.bundled);
  view.innerHTML = '<section class="catalog"><div class="catalog-head"><div><a class="back" href="#language/c/exercises">← C exercises</a>' +
    '<h1>Finals practice</h1><p class="muted">Original questions that review core C programming skills.</p></div>' +
    '</div>' +
    (exercises.length ? '<ol class="finals-list">' + exercises.map(item =>
      '<li><a href="#exercise/' + item.id + '">' + escape(item.title) + '</a><span class="muted">' +
      escape(item.required || 'C') + ' · ' + item.cases.length + ' cases</span></li>').join('') + '</ol>'
      : '<p class="blank">' + 'No finals exercises are available.' + '</p>') +
    '<h2>What to check before submitting</h2><p class="muted">Use the specified construct, match prompts and labels, and check spaces and line breaks.</p></section>';
  window.scrollTo(0, 0);
}

function renderLessons() {
  view.innerHTML = '<nav class="lounge-crumb course-backbar" aria-label="Course navigation"><a class="quiet" href="#language/c">← Back to C course</a></nav><section class="catalog lounge lesson-focus"><div class="lounge-heading"><div><h1>C lessons</h1><p class="muted">Explore '+studyLessons.length+' lessons, from programming foundations to advanced C.</p></div></div><div class="stage-list lesson-index">'+courseLessonOrder.map((index,position)=>{const lesson=studyLessons[index];return '<article class="stage-card"><span class="stage-number">'+String(position+1).padStart(2,'0')+'</span><div class="stage-copy"><h2><a href="#lesson/'+index+'">'+escape(lesson.title)+'</a></h2><p class="muted">'+escape(lesson.overview)+'</p></div><a class="quiet" href="#lesson/'+index+'">Lesson '+String(position+1)+' →</a></article>'}).join('')+'</div></section>';
  window.scrollTo(0,0);
}

function lessonOriginForRoute(parts,id){
  if(parts[0]!=='exercise'||parts.length!==4||parts[2]!=='lesson'||!/^\d+$/.test(parts[3]))return null;
  const index=Number(parts[3]);
  return studyLessons[index]?.practice?.includes(id)?index:null;
}
function validStudyDestination(hash) {
  if(typeof hash !== 'string'||!hash.startsWith('#'))return '#study';
  const path=hash.slice(1),parts=path.split('/');
  if(path==='study'||path==='lessons'||path==='finals')return hash;
  if(parts[0]==='language'&&parts.length===2&&languageCourses.some(course=>course.id===parts[1]))return hash;
  if(parts[0]==='language'&&parts[1]==='c'&&parts[2]==='exercises'){
    if(parts.length===3)return hash;
    try{if(allItems.some(item=>item.module===decodeURIComponent(parts.slice(3).join('/'))))return hash;}catch{}
  }
  if(parts[0]==='lesson'&&(parts.length===2||(parts.length===3&&parts[2]==='practice'))&&/^\d+$/.test(parts[1])&&studyLessons[Number(parts[1])])return hash;
  if(parts[0]==='exercise'&&allItems.some(item=>item.id===parts[1])&&(parts.length===2||lessonOriginForRoute(parts,parts[1])!==null))return hash;
  if(parts[0]==='battle'){
    const track=parts[1]==='122'?'122':'121',id=track==='122'?parts[2]:parts[1];
    if(id&&allItems.some(item=>item.id===id&&(item.track||'121')===track))return hash;
  }
  if(parts[0]==='c-foundations'||parts[0]==='csit122'){
    if(parts.length===1)return hash;
    try{
      const target=decodeURIComponent(parts.slice(1).join('/'));
      const track=parts[0]==='csit122'?'122':'121';
      if(allItems.some(item=>(item.track||'121')===track&&item.module===target))return hash;
    }catch{}
  }
  return '#study';
}
function validPlaygroundDestination(hash) {
  return hash==='#playground/c'||hash==='#playground'?hash:'#playground';
}
const navigationState={
  study:validStudyDestination(read('codezario.navigation.study.v1','#study')),
  playground:validPlaygroundDestination(read('codezario.navigation.playground.v1','#playground'))
};
function rememberAreaNavigation(path,playgroundRoute) {
  if(window.CodeZarioTour?.active)return;
  const area=playgroundRoute?'playground':'study';
  const destination=playgroundRoute?validPlaygroundDestination('#'+path):validStudyDestination('#'+path);
  navigationState[area]=destination;
  write('codezario.navigation.'+area+'.v1',destination);
  get('studyLink').href=navigationState.study;
  get('playgroundLink').href=navigationState.playground;
}

function recoverTutorialOrigin() {
  try {
    const origin = sessionStorage.getItem(tutorialResumeKey);
    if (!origin) return false;
    const path = origin.startsWith('#playground') ? validPlaygroundDestination(origin) : validStudyDestination(origin);
    history.replaceState(null, '', path);
    sessionStorage.removeItem(tutorialResumeKey);
    return true;
  } catch { return false; }
}

function syncTutorialWorkspace() {
  const active = Boolean(window.CodeZarioTour?.active);
  if (active && !tutorialState) {
    tutorialState = {
      records: new Map(), customItems, preferences: { ...preferences }, theme: currentTheme,
      paneSizes, scratchOpen, sidebar: { ...sidebarState, expanded: new Set(sidebarState.expanded) },
      battle: { '121': new Set(battleSeen['121']), '122': new Set(battleSeen['122']) }
    };
    replaceCustomItems([]);
    paneSizes = { ...paneSizes };
    try { sessionStorage.setItem(tutorialResumeKey, learnerRoute); } catch {}
  } else if (!active && tutorialState) {
    replaceCustomItems(tutorialState.customItems);
    Object.assign(preferences, tutorialState.preferences);
    applyTheme(tutorialState.theme);
    Object.assign(sidebarState, tutorialState.sidebar);
    Object.assign(battleSeen, tutorialState.battle);
    ({ paneSizes, scratchOpen } = tutorialState);
    tutorialState = null;
    try { sessionStorage.removeItem(tutorialResumeKey); } catch {}
    return true;
  }
  return false;
}

function route(event) {
  closeCodeZarioSelect();
  if (workspace) {
    workspace.sizeObserver?.disconnect();
    workspace.dividerObservers?.forEach(observer => observer.disconnect());
    for (const runner of [workspace, workspace.scratch]) {
      runner?.checkController?.abort();
      if (runner?.terminal) request('/api/stop', { id: runner.terminal }).catch(() => {});
    }
    workspace.scratch?.installEditor?.destroy();
    workspace.installEditor?.destroy();
    workspace.solutionEditor?.destroy();
    workspace = null;
  }
  if (dialog.open) dialog.close();
  const recovering = !learnerRouteInitialized && recoverTutorialOrigin();
  learnerRouteInitialized = true;
  const leavingTutorial = syncTutorialWorkspace();
  if (!tutorialState) learnerRoute = location.hash || '#study';
  const path = location.hash.slice(1);
  const parts = path.split('/');
  const battle = parts[0] === 'battle';
  const battleTrack = battle && parts[1] === '122' ? '122' : '121';
  const id = battleTrack === '122' ? parts[2] : parts[1];
  const item = parts[0] === 'exercise' || battle ? allItems.find(x =>
    x.id === id && (!battle || ((x.track || '121') === battleTrack && casesFor(x).length))) : null;
  if (battle && !item) {
    nextBattle(battleTrack);
    return;
  }
  if (battle) battleSeen[battleTrack].add(item.id);
  const playgroundRoute = parts[0] === 'playground';
  const cPlayground = path === 'playground/c';
  if (!recovering && !leavingTutorial) rememberAreaNavigation(path,playgroundRoute);
  get('studyLink').href = navigationState.study;
  get('playgroundLink').href = navigationState.playground;
  get('studyLink').setAttribute('aria-current', playgroundRoute ? 'false' : 'page');
  get('playgroundLink').setAttribute('aria-current', playgroundRoute ? 'page' : 'false');
  document.body.classList.toggle('in-workspace', Boolean(item || cPlayground));
  if (item || cPlayground) renderWorkspace(item, battle, lessonOriginForRoute(parts,item?.id));
  else if (playgroundRoute) renderPlaygroundLounge();
  else if (parts[0] === 'language') renderLanguagePath(parts[1],parts[2],parts.slice(3).join('/'));
  else if (parts[0] === 'lesson' && /^\d+$/.test(parts[1] || '')) renderIndividualLesson(Number(parts[1]),parts[2]==='practice');
  else if (path === 'lessons') renderLessons();
  else if (path === 'finals') renderFinals();
  else if (parts[0] === 'c-foundations' || parts[0] === 'csit122') {
    const nextTrack = parts[0] === 'csit122' ? '122' : '121';
    let requestedTopic = 'all';
    try {if(parts[1]) requestedTopic=decodeURIComponent(parts.slice(1).join('/'));} catch {}
    if(!allItems.some(x=>(x.track||'121')===nextTrack&&x.module===requestedTopic))requestedTopic='all';
    if (catalog.track !== nextTrack || catalog.topic !== requestedTopic) {
      Object.assign(catalog, { track: nextTrack, query: '', filter: 'all', topic: requestedTopic, scroll: 0 });
    }
    renderCatalog();
  } else renderLanguageLounge();
  enhanceCodeZarioSelects(document);
  if(event?.type==='hashchange'&&!window.CodeZarioTour?.active&&!leavingTutorial){
    const heading=view.querySelector('h1')||view;
    if(!heading.hasAttribute('tabindex'))heading.setAttribute('tabindex','-1');
    heading.focus({preventScroll:true});
  }
}

get('skipToMain')?.addEventListener('click',event=>{event.preventDefault();view.focus({preventScroll:true});view.scrollIntoView({block:'start',behavior:'auto'});});
window.addEventListener('hashchange', route);

// First-time appearance selection overlays the actual Study area.
function showFirstThemePicker(){
 if(!window.studyLabNeedsThemePicker)return;
 const modal=document.createElement('dialog');
 modal.id='firstThemePicker';modal.className='first-theme-picker';
 modal.setAttribute('aria-labelledby','firstThemeTitle');
 modal.innerHTML='<header class="first-theme-head"><div><h2 id="firstThemeTitle">Choose your workspace colors</h2><p class="muted">Preview each theme on your Study area. You can change it anytime from your profile.</p></div><button type="button" class="quiet small" id="firstThemeClose" aria-label="Save theme and close">×</button></header><fieldset class="theme-picks"><legend class="sr-only">Workspace theme</legend><div class="first-theme-grid" id="firstThemeOptions"></div></fieldset><p id="firstThemeError" class="first-theme-error" role="alert"></p><footer class="first-theme-actions"><button type="button" class="primary" id="firstThemeDone">Done</button></footer>';
 document.body.append(modal);
 const picker=modal.querySelector('#firstThemeOptions'),done=modal.querySelector('#firstThemeDone'),close=modal.querySelector('#firstThemeClose'),error=modal.querySelector('#firstThemeError');
 let chosen=get('theme').value||'pine',saving=false;
 function preview(id){
  if(!themes.includes(id))return;
  chosen=id;currentTheme=id;document.body.dataset.theme=id;get('theme').value=id;get('themeSwatch').dataset.swatch=id;get('theme').codeZarioSync?.();
 }
 for(const [id,name,group] of LAB_THEMES){
  const label=document.createElement('label');label.className='theme-tile';
  const input=document.createElement('input');input.type='radio';input.name='first-workspace-theme';input.value=id;input.checked=id===chosen;
  input.addEventListener('change',()=>preview(id));
  const card=document.createElement('span');card.className='theme-tile-body';
  const sample=document.createElement('span');sample.className='theme-sample';sample.dataset.theme=id;sample.setAttribute('aria-hidden','true');sample.innerHTML='<i></i><i></i><i></i>';
  const nameLabel=document.createElement('strong');nameLabel.textContent=name;
  const groupLabel=document.createElement('small');groupLabel.textContent=group;
  card.append(sample,nameLabel,groupLabel);label.append(input,card);picker.append(label);
 }
 const save=async()=>{
  if(saving)return;saving=true;done.disabled=true;close.disabled=true;error.textContent='';done.textContent='Saving…';
  const inputs=[...picker.querySelectorAll('input')];inputs.forEach(input=>input.disabled=true);
  try{
   await LabAuth.saveProfile(window.studyLabAccountId,chosen,'c');
   try{localStorage.setItem(accountStorageKey('csit121-theme'),chosen);}catch {}
   window.studyLabNeedsThemePicker=false;modal.close();modal.remove();
   get('studyLink')?.focus({preventScroll:true});
  }catch(e){error.textContent=e.message||'Could not save theme. Please retry.';saving=false;done.disabled=false;close.disabled=false;done.textContent='Done';inputs.forEach(input=>input.disabled=false);}
 };
 done.onclick=save;close.onclick=save;
 modal.addEventListener('cancel',event=>{event.preventDefault();save();});
 modal.showModal();picker.querySelector('input:checked')?.focus({preventScroll:true});
}

route();
if(get('accountTour'))get('accountTour').onclick=()=>window.CodeZarioTour?.start();
showFirstThemePicker();


