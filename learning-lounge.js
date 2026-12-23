'use strict';

const languageCourses = [
 {id:'c',name:'C',mark:'C',accent:'c',description:'Learn how programs work, from first statements to memory and data structures.',available:true,levels:[]},
 {id:'python',name:'Python',mark:'Py',accent:'python',description:'Write practical programs and automate everyday tasks.',levels:[
  ['Foundations','Variables, types, expressions, input and output'],
  ['Control flow','Conditions, loops, functions, and collections'],
  ['Intermediate','Files, exceptions, modules, and object-oriented programming'],
  ['Advanced','Iterators, generators, testing, concurrency, and projects']]},
 {id:'javascript',name:'JavaScript',mark:'JS',accent:'javascript',description:'Build interactive experiences for the web.',levels:[
  ['Foundations','Values, variables, operators, and functions'],
  ['Control flow and data','Conditions, loops, arrays, objects, and scope'],
  ['Intermediate','DOM, events, modules, fetch, and asynchronous code'],
  ['Advanced','Testing, closures, prototypes, performance, and web projects']]},
 {id:'cpp',name:'C++',mark:'C++',accent:'cpp',description:'Build efficient programs using modern C++.',levels:[
  ['Foundations','Types, expressions, control flow, and functions'],
  ['Data and objects','Strings, vectors, references, and classes'],
  ['Intermediate','RAII, smart pointers, templates, and standard algorithms'],
  ['Advanced','Generic programming, concurrency, testing, and projects']]},
 {id:'java',name:'Java',mark:'J',accent:'java',description:'Learn structured, object-oriented application development.',levels:[
  ['Foundations','Types, input, operators, control flow, and methods'],
  ['Data and objects','Arrays, strings, classes, and encapsulation'],
  ['Intermediate','Interfaces, exceptions, generics, collections, and files'],
  ['Advanced','Streams, testing, concurrency, and application projects']]}
];

const cStages = [
 {title:'Programming foundations',detail:'Start with zero coding experience. Learn how programs work, run your first program, then build up syntax, input, types, operators and problem-solving.',lessons:[21,22,1,2,6,3,0],link:['#lesson/21','Start Lesson 1']},
 {title:'Decision-making and repetition',detail:'Make decisions, repeat work and solve number and pattern problems.',lessons:[8,9],link:['#lesson/8','Start this section']},
 {title:'Functions, arrays and strings',detail:'Break programs into reusable functions and work with collections and characters.',lessons:[7,10,4,5],link:['#lesson/7','Start this section']},
 {title:'Intermediate programming',detail:'Understand addresses, structures and reliable input validation.',lessons:[11,12,16],link:['#lesson/11','Start this section']},
 {title:'Advanced C',detail:'Study recursion, dynamic memory, files, code organization, bit operations, searching and sorting.',lessons:[13,14,15,17,18,19],link:['#lesson/13','Start this section']},
 {title:'Data structures and mastery',detail:'Learn stacks, queues and linked lists, then plan a larger program.',lessons:[20],link:['#lesson/20','Start this section']}
];
const courseLessonOrder = cStages.flatMap(stage => stage.lessons).filter(index => studyLessons[index]);
function lessonNumber(index) { return courseLessonOrder.indexOf(index)+1; }
const lessonPracticeRank = new Map([...new Set(courseLessonOrder.flatMap(i=>studyLessons[i].practice||[]))].map((id,n)=>[id,n]));
function practiceSort(a,b){ return (lessonPracticeRank.get(a.id)??1e9)-(lessonPracticeRank.get(b.id)??1e9); }
function lessonExerciseHref(item,index=null){return '#exercise/'+encodeURIComponent(item.id)+(Number.isInteger(index)?'/lesson/'+index:'');}
function lessonExerciseItems(index){return (studyLessons[index]?.practice||[]).map(id=>allItems.find(x=>x.id===id)).filter(Boolean).sort((a,b)=>difficulties.indexOf(difficulty(a))-difficulties.indexOf(difficulty(b)));}
function linkedLessonIndex(item){return courseLessonOrder.find(i=>studyLessons[i].practice?.includes(item.id));}
function linkedLesson(item){const index=linkedLessonIndex(item);return index===undefined?'':('Lesson '+lessonNumber(index)+': '+studyLessons[index].title);}



function courseBadge(course) {
 return '<span class="language-mark language-mark-'+course.accent+'" aria-hidden="true">'+escape(course.mark)+'</span>';
}
function courseProgress(items) {
 const done=items.filter(x=>status(x)==='Complete').length;
 return {done,total:items.length,percent:items.length?Math.round(done/items.length*100):0};
}
function renderLanguageLounge() {
 const items=allItems.filter(x=>!x.custom||x.bundled||x.lessonPractice||x.track==='122');
 const p=courseProgress(items);
 const resume=allItems.find(x=>status(x)==='In progress');
 view.innerHTML='<section class="catalog lounge"><div class="lounge-heading"><div><h1>Choose your language.</h1><p class="muted">Learn step by step, practise real code, and build confidence.</p></div>'+
 (resume?'<a class="quiet" href="#exercise/'+escape(resume.id)+'">Continue an unfinished exercise</a>':'')+'</div>'+
 '<div class="lounge-grid">'+languageCourses.map(course=>'<article class="language-card'+(course.available?' language-card-active':'')+'"><div class="language-card-top">'+courseBadge(course)+'<span class="language-status'+(course.available?' language-status-live':'')+'">'+(course.available?'Available now':'Planned')+'</span></div><h2>'+escape(course.name)+'</h2><p>'+escape(course.description)+'</p>'+
 (course.available?'<div class="language-progress"><div class="language-progress-label"><span>'+p.done+' / '+p.total+' exercises complete</span><strong>'+p.percent+'%</strong></div><progress value="'+p.done+'" max="'+Math.max(1,p.total)+'" aria-label="C exercise progress"></progress></div>':'<p class="language-plan-note">Explore the proposed learning path.</p>')+
 '<a class="'+(course.available?'primary ':'quiet ')+'language-open" href="#language/'+course.id+'">'+(course.available?'Open C course':'View roadmap')+' <span aria-hidden="true">→</span></a></article>').join('')+'</div></section>';
 window.scrollTo(0,0);
}
function lessonCompletion(index){
 const items=lessonExerciseItems(index);
 if(items.length){const done=items.filter(item=>status(item)==='Complete').length;return {done,total:items.length,label:done+' / '+items.length+' exercises complete'};}
 const completed=Boolean(read('codezario.lesson.read.v1',{})[index]);return {done:completed?1:0,total:1,label:completed?'Lesson read':'Continue to the next lesson to finish'};
}
function cStageTopics(stage) {
 return stage.lessons.filter(i=>studyLessons[i]).map(i=>{
  const p=lessonCompletion(i);
  return '<a href="#lesson/'+i+'" class="stage-lesson-link"><span class="stage-lesson-label"><span class="stage-lesson-number">Lesson '+lessonNumber(i)+'</span> '+escape(studyLessons[i].title)+'</span><span class="stage-lesson-progress" title="'+escape(p.label)+'"><progress max="'+p.total+'" value="'+p.done+'" aria-label="'+escape(p.label)+'"></progress><small>'+p.done+'/'+p.total+'</small></span><span class="stage-lesson-arrow" aria-hidden="true">→</span></a>';
 }).join('');
}
function renderLanguagePath(id,mode='',topicParam='') {
 const course=languageCourses.find(x=>x.id===id);
 if(!course)return renderLanguageLounge();
 const courseBack='<nav class="lounge-crumb course-backbar" aria-label="Course navigation"><a class="quiet choose-language-back" href="#study">← Choose your language</a></nav>';
 const intro='<div class="lounge-heading language-heading"><div class="language-title">'+courseBadge(course)+'<div>'+(course.available?'':'<p class="course-kicker">PLANNED ROADMAP</p>')+'<h1>'+escape(course.name)+(course.available?' Programming Language':'')+'</h1><p class="muted">'+escape(course.description+(course.available?' Build your skills one lesson at a time, then reinforce them through hands-on coding exercises and challenges.':''))+'</p></div></div></div>';
 if(!course.available){
  view.innerHTML=courseBack+'<section class="catalog lounge course-path">'+intro+'<p class="roadmap-notice">This course is planned. Lessons, exercises and a code runner are not yet available.</p><div class="stage-list">'+course.levels.map((level,i)=>'<article class="stage-card stage-planned"><div class="stage-number">'+String(i+1).padStart(2,'0')+'</div><div class="stage-copy"><h2>'+escape(level[0])+'</h2><p class="muted">'+escape(level[1])+'</p></div><span class="language-status">Planned</span></article>').join('')+'</div></section>';
 }else{
  const exerciseMode = mode === 'exercises';
  const lessonTabs = '<nav class="c-course-tools c-course-tabs" aria-label="C course content"><a class="'+(!exerciseMode?'primary':'quiet')+'" href="#language/c"'+(!exerciseMode?' aria-current="page"':'')+'>Lesson</a><a class="'+(exerciseMode?'primary':'quiet')+'" href="#language/c/exercises"'+(exerciseMode?' aria-current="page"':'')+'>Lesson exercises</a><a class="quiet" href="#battle">C Battle Royal</a><a class="quiet" href="#playground/c">C Playground</a></nav>';
  view.innerHTML=courseBack+'<section class="catalog lounge course-path">'+intro+lessonTabs+(exerciseMode?renderUnifiedExerciseControls():'<div class="stage-list">'+cStages.map((stage,i)=>'<article class="stage-card'+(stage.planned?' stage-planned':'')+'"><div class="stage-number">'+String(i+1).padStart(2,'0')+'</div><div class="stage-copy"><h2>'+escape(stage.title)+'</h2><p class="muted">'+escape(stage.detail)+'</p>'+(!stage.planned?'<div class="stage-topics">'+cStageTopics(stage)+'</div>':'')+'</div><div class="stage-action">'+(stage.planned?'<span class="language-status">Planned</span>':'<a class="quiet" href="'+stage.link[0]+'">'+escape(stage.link[1])+'</a>')+'</div></article>').join('')+'</div><p class="muted roadmap-footer">Follow the numbered lessons in order. Open each lesson for its matching practice exercises, or browse the full Lesson exercises tab.</p>')+'</section>';
  if(exerciseMode)initializeUnifiedExercises(topicParam);

 }
 window.scrollTo(0,0);
}
// Render read-only examples using the same C/C++ tokenizer and theme classes as Practice.
function highlightedLessonCode(source) {
 const plain=escape(source);
 try {
  const Mode=window.ace?.require('ace/mode/c_cpp')?.Mode;
  if(!Mode)return plain;
  const tokenizer=new Mode().getTokenizer();
  let state='start';
  return source.split('\n').map(line=>{
   const row=tokenizer.getLineTokens(line,state);
   state=row.state;
   return row.tokens.map(token=>{
    const classes=String(token.type).split('.').filter(part=>/^[a-z0-9_-]+$/i.test(part)&&part!=='text').map(part=>'ace_'+part).join(' ');
    const value=escape(token.value);
    return classes?'<span class="'+classes+'">'+value+'</span>':value;
   }).join('');
  }).join('\n');
 }catch{return plain;}
}

// Render only the small, explicit formatting vocabulary used by our original lesson text.
function lessonReadableText(value){
 return String(value).split(/(\*\*[^*]+\*\*|`[^`]+`)/g).map(part=>{
  if(part.startsWith('**')&&part.endsWith('**'))return '<strong>'+escape(part.slice(2,-2))+'</strong>';
  if(part.startsWith('`')&&part.endsWith('`'))return '<code>'+escape(part.slice(1,-1))+'</code>';
  return escape(part);
 }).join('');
}
function lessonLineGuide(topic){
 if(!Array.isArray(topic.lineNotes)||!topic.code)return '';
 const lines=topic.code.split('\n');
 return '<section class="lesson-line-guide" aria-label="Code explained line by line"><h3>What each line does</h3><p class="muted">Read the code and the explanation together. You can come back here whenever you forget a symbol.</p><ol class="lesson-line-list">'+lines.map((line,i)=>'<li class="lesson-line-row"><span class="lesson-line-number">'+(i+1)+'</span><code class="ace-study lesson-line-source">'+(line.trim()?highlightedLessonCode(line):'<span class="muted">Blank line</span>')+'</code><span class="lesson-line-note">'+lessonReadableText(topic.lineNotes[i]||'')+'</span></li>').join('')+'</ol></section>';
}

function bindLessonPracticeResize(layout,pane,owner) {
 const makeGrip=(axis,label,orientation)=>{
  const grip=document.createElement('div');
  grip.className='lesson-resize-grip lesson-resize-'+axis;
  grip.tabIndex=0;grip.setAttribute('role','separator');
  grip.setAttribute('aria-label',label);grip.setAttribute('aria-orientation',orientation);
  grip.setAttribute('aria-controls','scratchPane');
  grip.title=label+' · Drag or use arrow keys · Double-click to reset';
  return grip;
 };
 const width=makeGrip('width','Resize Practice width','vertical'),height=makeGrip('height','Resize Practice height','horizontal');
 const output=makeGrip('output','Resize Practice output','horizontal');
 pane.before(width);pane.append(height);
 const scratchBody=pane.querySelector('.scratch-body');
 scratchBody.querySelector('[data-grip="output-height"]').replaceWith(output);
 const resizeEditor=()=>requestAnimationFrame(()=>owner.scratch?.installEditor.resize());
 const bind=(grip,axis)=>{
  const horizontal=axis==='width', isOutput=axis==='output', target=layout;
  const property='--lesson-practice-'+axis;
  const current=()=>isOutput?pane.querySelector('.scratch-notes').getBoundingClientRect().height:pane.getBoundingClientRect()[axis];
  const bounds=()=>isOutput?[100,Math.max(100,scratchBody.clientHeight-110)]:horizontal?[320,Math.max(320,layout.clientWidth-268)]:[380,matchMedia('(max-width:850px)').matches?1000:Math.max(460,window.innerHeight-24)];
  function set(value){
   const [min,max]=bounds();
   target.style.setProperty(property,Math.round(Math.min(max,Math.max(min,value)))+'px');
   grip.setAttribute('aria-valuemin',min);grip.setAttribute('aria-valuemax',max);
   grip.setAttribute('aria-valuenow',Math.round(current()));
   resizeEditor();
  }
  grip.addEventListener('pointerdown',e=>{
   if(e.button!==0)return;
   e.preventDefault();grip.focus({preventScroll:true});grip.setPointerCapture(e.pointerId);layout.classList.add('lesson-practice-resizing');
   const start=horizontal?e.clientX:e.clientY,initial=current();
   grip.classList.add('dragging');
   const move=event=>{event.preventDefault();set(initial+(horizontal?start-event.clientX:isOutput?start-event.clientY:event.clientY-start));};
   const end=()=>{layout.classList.remove('lesson-practice-resizing');grip.classList.remove('dragging');grip.removeEventListener('pointermove',move);grip.removeEventListener('lostpointercapture',end);};
   grip.addEventListener('pointermove',move);
   grip.addEventListener('lostpointercapture',end);
  });
  const reset=()=>{target.style.removeProperty(property);grip.setAttribute('aria-valuenow',Math.round(current()));resizeEditor();};
  grip.addEventListener('dblclick',reset);
  grip.addEventListener('keydown',e=>{
   if(e.key==='Escape'||e.key==='Home'){e.preventDefault();reset();return;}
   const increase=horizontal?'ArrowLeft':isOutput?'ArrowUp':'ArrowDown',decrease=horizontal?'ArrowRight':isOutput?'ArrowDown':'ArrowUp';
   if(e.key!==increase&&e.key!==decrease)return;
   e.preventDefault();set(current()+(e.key===increase?1:-1)*(e.shiftKey?80:24));
  });
  grip.addEventListener('focus',()=>{const [min,max]=bounds();grip.setAttribute('aria-valuemin',min);grip.setAttribute('aria-valuemax',max);grip.setAttribute('aria-valuenow',Math.round(current()));});
 };
 bind(width,'width');bind(height,'height');bind(output,'output');
 const resetButton=document.createElement('button');
 resetButton.type='button';resetButton.className='quiet small';resetButton.id='lessonPracticeReset';resetButton.textContent='Reset layout';
 resetButton.title='Restore the original Practice size without changing your code';
 pane.querySelector('#scratchClose').before(resetButton);
 resetButton.onclick=()=>{
  ['width','height','output'].forEach(axis=>layout.style.removeProperty('--lesson-practice-'+axis));
  resizeEditor();
 };
}

function renderIndividualLesson(index, focusPractice = false) {
 const lesson=studyLessons[index];if(!lesson)return renderLessons();
 const practiceEnabled=index!==21;
 const topics=lesson.topics.map(t=>Array.isArray(t)?{title:t[0],body:t[1]}:t);
 const goals=lesson.goals?.length?'<section class="lesson-goals"><h2>What you will learn</h2><ul>'+lesson.goals.map(goal=>'<li>'+escape(goal)+'</li>').join('')+'</ul></section>':'';
 const topicCards=topics.map((topic,i)=>{
  const example=topic.code?'<div class="lesson-example"><div class="lesson-example-head"><strong>Example program</strong><button type="button" class="quiet small" data-copy-lesson-code="'+i+'">Copy code</button></div><pre class="lesson-code ace-study"><code>'+highlightedLessonCode(topic.code)+'</code></pre>'+(topic.input?'<p class="lesson-example-label">Input</p><pre class="lesson-output">'+escape(topic.input.trimEnd())+'</pre>':'')+'<p class="lesson-example-label">Expected output</p><pre class="lesson-output">'+escape(topic.output.trimEnd())+'</pre></div>':'';
  return '<article class="lesson-topic" id="lesson-topic-'+i+'"><div class="lesson-topic-heading"><span class="stage-number">'+String(i+1).padStart(2,'0')+'</span><h2>'+escape(topic.title)+'</h2></div><p class="lesson-explanation">'+lessonReadableText(topic.body)+'</p>'+example+lessonLineGuide(topic)+'</article>';
 }).join('');
 const common=lesson.mistakes?.length?'<section class="lesson-callout"><h2>Common mistakes</h2><ul>'+lesson.mistakes.map(x=>'<li>'+escape(x)+'</li>').join('')+'</ul></section>':'';
 const position=courseLessonOrder.indexOf(index);
 const previous=position>0?courseLessonOrder[position-1]:null;
 const next=position>=0&&position+1<courseLessonOrder.length?courseLessonOrder[position+1]:null;
 const linked=lessonExerciseItems(index);
 const practiceLinks=linked.length?'<section class="lesson-matched"><h2>Try it yourself</h2><p class="muted">Practise the concepts from this lesson.</p><div class="lesson-matched-list">'+linked.map((item,i)=>'<a href="'+escape(lessonExerciseHref(item,index))+'"><span><small>Exercise '+(i+1)+'</small><strong>'+escape(item.title)+'</strong></span><span class="lesson-exercise-badges"><span class="difficulty-group lesson-level" data-level="'+difficulty(item)+'">'+difficulty(item)+'</span>'+(status(item)==='Complete'?'<span class="lesson-completed" aria-label="Completed"><span aria-hidden="true">✓</span> Completed</span>':'')+'</span><span aria-hidden="true">→</span></a>').join('')+'</div></section>':'';
 const lessonNav='<nav class="lesson-next-prev" aria-label="Move through lessons">'+(previous!==null?'<a class="quiet" href="#lesson/'+previous+'">← Lesson '+lessonNumber(previous)+': '+escape(studyLessons[previous].title)+'</a>':'<span></span>')+(next!==null?'<a class="primary" data-lesson-next href="#lesson/'+next+'">Next: Lesson '+lessonNumber(next)+' →</a>':'<a class="primary" href="#language/c">Finish course →</a>')+'</nav>';
 const contents='<nav class="lesson-contents" aria-label="In this lesson"><h2>In this lesson</h2>'+topics.map((topic,i)=>'<button type="button" data-lesson-jump="'+i+'">'+escape(topic.title)+'</button>').join('')+'</nav>';
 view.innerHTML='<nav class="lounge-crumb course-backbar lesson-backbar" aria-label="Lesson navigation"><a class="quiet" href="#language/c" aria-label="Back to C course" title="Back to C course">← C course</a></nav><section class="catalog lounge lesson-focus"><div class="lounge-heading"><div><p class="lesson-position">Lesson '+lessonNumber(index)+' of '+courseLessonOrder.length+'</p><h1>'+escape(lesson.title)+'</h1><p class="muted">'+escape(lesson.overview)+'</p></div>'+(practiceEnabled?'<button type="button" class="primary" id="lessonPracticeToggle" aria-expanded="false" aria-controls="scratchPane">Practice</button>':'')+'</div>'+ '<div class="lesson-practice-layout" id="lessonPracticeLayout"><div class="lesson-reading-column">'+goals+'<div class="lesson-reading-layout">'+contents+'<div class="lesson-reading-body">'+topicCards+common+practiceLinks+lessonNav+'<p class="lesson-sources muted">Further reading: <a href="https://www.w3schools.com/c/" target="_blank" rel="noopener noreferrer">W3Schools C tutorial</a> · <a href="https://www.w3schools.com/c/c_syntax.php" target="_blank" rel="noopener noreferrer">Syntax</a> · <a href="https://www.w3schools.com/c/c_statements.php" target="_blank" rel="noopener noreferrer">Statements</a> · <a href="https://www.open-std.org/jtc1/sc22/wg14/www/docs/n1570.pdf" target="_blank" rel="noopener noreferrer">WG14 C standard draft</a>. CodeZario explanations and examples are original.</p></div></div></div>'+(practiceEnabled?renderScratchPane(true):'')+'</div></section>';
 if(practiceEnabled){
 const owner=workspace={id:'lesson:'+index,item:null,cases:[],lessonPractice:true};
 const toggle=get('lessonPracticeToggle'), pane=get('scratchPane'),layout=get('lessonPracticeLayout');
 bindLessonPracticeResize(layout,pane,owner);
 function setPractice(open){
  toggle.textContent=open?'Hide practice':'Practice';
  if(!open&&owner.scratch?.inlineRun)stopLessonPractice(owner.scratch);
  toggle.setAttribute('aria-expanded',String(open));
  pane.hidden=!open;layout.classList.toggle('practice-open',open);
  if(open){request('/api/prewarm').catch(()=>{});initScratch(owner);requestAnimationFrame(()=>owner.scratch?.installEditor.resize());if(matchMedia('(max-width:850px)').matches)pane.scrollIntoView({block:'start'});}
 }
 toggle.onclick=()=>setPractice(pane.hidden);
 get('scratchClose').onclick=()=>{setPractice(false);toggle.focus();};
 }
 const nextLink=view.querySelector('[data-lesson-next]');
 if(nextLink&&!linked.length)nextLink.addEventListener('click',()=>{
  if(window.CodeZarioTour?.active)return;
  const completed=read('codezario.lesson.read.v1',{});completed[index]=true;write('codezario.lesson.read.v1',completed);
 });
 view.querySelectorAll('[data-copy-lesson-code]').forEach(button=>button.onclick=async()=>{const topic=topics[Number(button.dataset.copyLessonCode)];try{await navigator.clipboard.writeText(topic.code);button.textContent='Copied';}catch{button.textContent='Select and copy';}});
 view.querySelectorAll('[data-lesson-jump]').forEach(button=>button.onclick=()=>document.getElementById('lesson-topic-'+button.dataset.lessonJump)?.scrollIntoView({behavior:'smooth',block:'start'}));
 window.scrollTo(0,0);
 if(focusPractice)requestAnimationFrame(()=>view.querySelector('.lesson-matched')?.scrollIntoView({block:'start'}));
}

function renderPlaygroundLounge() {
 const descriptions={
  c:'Write, compile and run your own C programs. Your existing scratch files are kept.',
  python:'Experiment with Python scripts when its runner is available.',
  javascript:'Try JavaScript programs when its runner is available.',
  cpp:'Compile C++ programs when its runner is available.',
  java:'Run Java programs when its runner is available.'
 };
 view.innerHTML='<section class="catalog lounge playground-lounge"><div class="lounge-heading"><div><h1>Choose your language.</h1><p class="muted">Open a scratch workspace to experiment with code without changing your exercise answers.</p></div></div>'+
 '<div class="lounge-grid">'+languageCourses.map(course=>'<article class="language-card'+(course.available?' language-card-active':'')+'"><div class="language-card-top">'+courseBadge(course)+'<span class="language-status'+(course.available?' language-status-live':'')+'">'+(course.available?'Ready to run':'Coming soon')+'</span></div><h2>'+escape(course.name)+'</h2><p>'+escape(descriptions[course.id])+'</p>'+
 (course.available?'<a class="primary language-open playground-open" href="#playground/c">Open C Playground <span aria-hidden="true">→</span></a>':'<span class="language-open playground-unavailable" aria-disabled="true">Runner not available yet</span>')+'</article>').join('')+'</div>'+
 '</section>';
 window.scrollTo(0,0);
}

function courseOrderedTopics(items) {
 const aliases={'For Loops':9,'While Loops':9,'Do-While Loops':9,'Number Problems':9,'Digit Problems':9,'Nested Loops & Patterns':9,'Functions':7,'Arrays':10,'Strings & functions':4,'Pointers':11,'Structs & arrays':12};
 const rank=topic=>{
  const exact=courseLessonOrder.find(index=>studyLessons[index].title===topic);
  const index=exact===undefined?aliases[topic]:exact;
  if(index!==undefined)return courseLessonOrder.indexOf(index);
  if(topic==='Mixed Exam Challenges')return courseLessonOrder.length+1;
  if(topic==='Finals practice')return courseLessonOrder.length+2;
  return courseLessonOrder.length+3;
 };
 return [...new Set(items.map(item=>item.module))].sort((a,b)=>rank(a)-rank(b));
}
function renderUnifiedExerciseControls(){
 const topics=courseOrderedTopics(allItems);
 return '<div class="unified-catalog"><div class="unified-catalog-heading"><div><h2>Lesson exercises</h2><p class="muted">Practise C from beginner to intermediate. Filter by topic or progress.</p></div><button class="quiet" id="addProblem" type="button">Create exercise</button></div><div class="catalog-tools"><label class="search"><span class="sr-only">Search exercises</span><input type="search" id="search" placeholder="Search exercises" autocomplete="off"></label><label class="sr-only" for="topicFilter">Topic</label><select id="topicFilter"><option value="all">All topics</option>'+topics.map(topic=>'<option>'+escape(topic)+'</option>').join('')+'</select><label class="sr-only" for="filter">Exercise status</label><select id="filter"><option value="all">All statuses</option><option>Not started</option><option>In progress</option><option>Complete</option></select><span class="progress-note" id="catalogCount"></span></div><div id="moduleList"></div></div>';
}
function initializeUnifiedExercises(topicParam){
 let topic='all';
 try{if(topicParam)topic=decodeURIComponent(topicParam);}catch{}
 if(!allItems.some(item=>item.module===topic))topic='all';
 if(catalog.track!=='all'||catalog.topic!==topic){
  Object.assign(catalog,{track:'all',topic,query:'',filter:'all',scroll:0});
  catalog.expanded=new Set(difficulties);
 }
 get('search').value=catalog.query;
 get('filter').value=catalog.filter;
 get('topicFilter').value=catalog.topic;
 get('search').oninput=e=>{catalog.query=e.target.value;renderModules();};
 get('filter').onchange=e=>{catalog.filter=e.target.value;renderModules();};
 get('topicFilter').onchange=e=>{catalog.topic=e.target.value;renderModules();};
 get('addProblem').onclick=()=>editCustom();
 renderModules();
}

