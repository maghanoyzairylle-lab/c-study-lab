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
 {title:'Programming foundations',detail:'Learn to read, trace, write, and debug a complete C program before tackling larger problems.',lessons:[0,1,2,6,3],topics:[],link:['#lessons','All lessons']},
 {title:'Decision-making and repetition',detail:'Build programs that make decisions, repeat work, and solve number and pattern problems.',lessons:[8,9],topics:['Conditions','For Loops','While Loops','Do-While Loops','Number Problems','Digit Problems','Nested Loops & Patterns'],link:['#language/c/exercises','Browse practice']},
 {title:'Functions, arrays and strings',detail:'Break problems into reusable functions and work with collections of values and characters.',lessons:[7,10,4,5],topics:['Functions','Arrays','Strings','Mixed Exam Challenges'],link:['#language/c/exercises','Browse practice']},
 {title:'Intermediate programming',detail:'Understand memory addresses, structures, function parameters and reliable input validation.',lessons:[11,12,16],intermediate:['Strings & functions','Pointers','Structs & arrays'],link:['#language/c/exercises','Browse practice']},
 {title:'Advanced C',detail:'Study recursion, dynamic memory, files, code organization, bit operations, searching and sorting.',lessons:[13,14,15,17,18,19],link:['#lesson/13','Start advanced lessons']},
 {title:'Data structures and mastery',detail:'Practice stacks, queues and linked lists, then design a larger program one step at a time.',lessons:[20],link:['#lesson/20','Start data structures']}
];

function courseBadge(course) {
 return '<span class="language-mark language-mark-'+course.accent+'" aria-hidden="true">'+escape(course.mark)+'</span>';
}
function courseProgress(items) {
 const done=items.filter(x=>status(x)==='Complete').length;
 return {done,total:items.length,percent:items.length?Math.round(done/items.length*100):0};
}
function renderLanguageLounge() {
 const items=allItems.filter(x=>!x.custom||x.bundled||x.track==='122');
 const p=courseProgress(items);
 const resume=allItems.find(x=>status(x)==='In progress');
 view.innerHTML='<section class="catalog lounge"><div class="lounge-heading"><div><h1>Choose your language.</h1><p class="muted">Learn step by step, practise real code, and build confidence.</p></div>'+
 (resume?'<a class="quiet" href="#exercise/'+escape(resume.id)+'">Continue an unfinished exercise</a>':'')+'</div>'+
 '<div class="lounge-grid">'+languageCourses.map(course=>'<article class="language-card'+(course.available?' language-card-active':'')+'"><div class="language-card-top">'+courseBadge(course)+'<span class="language-status'+(course.available?' language-status-live':'')+'">'+(course.available?'Available now':'Planned')+'</span></div><h2>'+escape(course.name)+'</h2><p>'+escape(course.description)+'</p>'+
 (course.available?'<div class="language-progress"><div class="language-progress-label"><span>'+p.done+' / '+p.total+' exercises complete</span><strong>'+p.percent+'%</strong></div><progress value="'+p.done+'" max="'+Math.max(1,p.total)+'" aria-label="C exercise progress"></progress></div>':'<p class="language-plan-note">Explore the proposed learning path.</p>')+
 '<a class="'+(course.available?'primary ':'quiet ')+'language-open" href="#language/'+course.id+'">'+(course.available?'Open C course':'View roadmap')+' <span aria-hidden="true">→</span></a></article>').join('')+'</div></section>';
 window.scrollTo(0,0);
}
function cStageTopics(stage) {
 const lessonLinks=(stage.lessons||[]).map(i=>'<a href="#lesson/'+i+'"><span>Lesson</span> '+escape(studyLessons[i].title)+' <span aria-hidden="true">→</span></a>');
 const practiceLinks=(stage.topics||[]).map(topic=>{
  const count=allItems.filter(x=>(x.track||'121')==='121'&&x.module===topic).length;
  return '<a href="#language/c/exercises/'+encodeURIComponent(topic)+'"><span>'+count+' exercises</span> '+escape(topic)+' <span aria-hidden="true">→</span></a>';
 });
 const intermediateLinks=(stage.intermediate||[]).map(topic=>'<a href="#language/c/exercises/'+encodeURIComponent(topic)+'"><span>Practice</span> '+escape(topic)+' <span aria-hidden="true">→</span></a>');
 return lessonLinks.concat(practiceLinks,intermediateLinks).join('');
}
function renderLanguagePath(id,mode='',topicParam='') {
 const course=languageCourses.find(x=>x.id===id);
 if(!course)return renderLanguageLounge();
 const courseBack='<nav class="lounge-crumb course-backbar" aria-label="Course navigation"><a class="quiet" href="#study">← Back</a></nav>';
 const intro='<div class="lounge-heading language-heading"><div class="language-title">'+courseBadge(course)+'<div>'+(course.available?'':'<p class="course-kicker">PLANNED ROADMAP</p>')+'<h1>'+escape(course.name)+(course.available?' programming':'')+'</h1><p class="muted">'+escape(course.description)+'</p></div></div></div>';
 if(!course.available){
  view.innerHTML=courseBack+'<section class="catalog lounge course-path">'+intro+'<p class="roadmap-notice">This course is planned. Lessons, exercises and a code runner are not yet available.</p><div class="stage-list">'+course.levels.map((level,i)=>'<article class="stage-card stage-planned"><div class="stage-number">'+String(i+1).padStart(2,'0')+'</div><div class="stage-copy"><h2>'+escape(level[0])+'</h2><p class="muted">'+escape(level[1])+'</p></div><span class="language-status">Planned</span></article>').join('')+'</div></section>';
 }else{
  const exerciseMode = mode === 'exercises';
  const lessonTabs = '<nav class="c-course-tools c-course-tabs" aria-label="C course content"><a class="'+(!exerciseMode?'primary':'quiet')+'" href="#language/c"'+(!exerciseMode?' aria-current="page"':'')+'>Lesson</a><a class="'+(exerciseMode?'primary':'quiet')+'" href="#language/c/exercises"'+(exerciseMode?' aria-current="page"':'')+'>Lesson exercises</a><a class="quiet" href="#battle">C Battle Royal</a><a class="quiet" href="#playground/c">C Playground</a></nav>';
  view.innerHTML=courseBack+'<section class="catalog lounge course-path">'+intro+lessonTabs+(exerciseMode?renderUnifiedExerciseControls():'<div class="stage-list">'+cStages.map((stage,i)=>'<article class="stage-card'+(stage.planned?' stage-planned':'')+'"><div class="stage-number">'+String(i+1).padStart(2,'0')+'</div><div class="stage-copy"><h2>'+escape(stage.title)+'</h2><p class="muted">'+escape(stage.detail)+'</p>'+(!stage.planned?'<div class="stage-topics">'+cStageTopics(stage)+'</div>':'')+'</div><div class="stage-action">'+(stage.planned?'<span class="language-status">Planned</span>':'<a class="quiet" href="'+stage.link[0]+'">'+escape(stage.link[1])+'</a>')+'</div></article>').join('')+'</div><p class="muted roadmap-footer">Learn through original lessons and runnable examples. Graded practice is currently available for foundational and intermediate topics; advanced projects are guided practice.</p>')+'</section>';
  if(exerciseMode)initializeUnifiedExercises(topicParam);

 }
 window.scrollTo(0,0);
}
function renderIndividualLesson(index) {
 const lesson=studyLessons[index];if(!lesson)return renderLessons();
 const topics=lesson.topics.map(t=>Array.isArray(t)?{title:t[0],body:t[1]}:t);
 const goals=lesson.goals?.length?'<section class="lesson-goals"><h2>What you will learn</h2><ul>'+lesson.goals.map(goal=>'<li>'+escape(goal)+'</li>').join('')+'</ul></section>':'';
 const topicCards=topics.map((topic,i)=>{
  const example=topic.code?'<div class="lesson-example"><div class="lesson-example-head"><strong>Example program</strong><button type="button" class="quiet small" data-copy-lesson-code="'+i+'">Copy code</button></div><pre class="lesson-code"><code>'+escape(topic.code)+'</code></pre>'+(topic.input?'<p class="lesson-example-label">Input</p><pre class="lesson-output">'+escape(topic.input.trimEnd())+'</pre>':'')+'<p class="lesson-example-label">Expected output</p><pre class="lesson-output">'+escape(topic.output.trimEnd())+'</pre></div>':'';
  return '<article class="lesson-topic" id="lesson-topic-'+i+'"><div class="lesson-topic-heading"><span class="stage-number">'+String(i+1).padStart(2,'0')+'</span><h2>'+escape(topic.title)+'</h2></div><p>'+escape(topic.body)+'</p>'+example+'</article>';
 }).join('');
 const practice=lesson.practice.map(id=>{const item=allItems.find(x=>x.id===id);return item?'<a href="#exercise/'+escape(id)+'"><span>Exercise</span> '+escape(item.title)+' <span aria-hidden="true">→</span></a>':''}).filter(Boolean).join('');
 const common=lesson.mistakes?.length?'<section class="lesson-callout"><h2>Common mistakes</h2><ul>'+lesson.mistakes.map(x=>'<li>'+escape(x)+'</li>').join('')+'</ul></section>':'';
 const exercise=lesson.challenge?'<section class="lesson-challenge"><h2>Try it yourself</h2><p>'+escape(lesson.challenge)+'</p><a class="quiet" href="#playground/c">Open C Playground</a></section>':'';
 const contents='<nav class="lesson-contents" aria-label="In this lesson"><h2>In this lesson</h2>'+topics.map((topic,i)=>'<button type="button" data-lesson-jump="'+i+'">'+escape(topic.title)+'</button>').join('')+'</nav>';
 view.innerHTML='<nav class="lounge-crumb course-backbar" aria-label="Lesson navigation"><a class="quiet" href="#language/c">← Back to C course</a></nav><section class="catalog lounge lesson-focus"><div class="lounge-heading"><div><h1>'+escape(lesson.title)+'</h1><p class="muted">'+escape(lesson.overview)+'</p></div><a class="quiet" href="#lessons">All lessons</a></div>'+goals+'<div class="lesson-reading-layout">'+contents+'<div class="lesson-reading-body">'+topicCards+common+exercise+(practice?'<h2 class="lesson-practice-heading">Graded exercises</h2><div class="stage-topics">'+practice+'</div>':'')+'<p class="lesson-sources muted">Further reading: <a href="https://www.w3schools.com/c/" target="_blank" rel="noopener noreferrer">W3Schools C tutorial</a> · <a href="https://www.open-std.org/jtc1/sc22/wg14/www/docs/n1570.pdf" target="_blank" rel="noopener noreferrer">WG14 C standard draft</a>. CodeZario explanations and examples are original.</p></div></div></section>';
 view.querySelectorAll('[data-copy-lesson-code]').forEach(button=>button.onclick=async()=>{const topic=topics[Number(button.dataset.copyLessonCode)];try{await navigator.clipboard.writeText(topic.code);button.textContent='Copied';}catch{button.textContent='Select and copy';}});
 view.querySelectorAll('[data-lesson-jump]').forEach(button=>button.onclick=()=>document.getElementById('lesson-topic-'+button.dataset.lessonJump)?.scrollIntoView({behavior:'smooth',block:'start'}));
 window.scrollTo(0,0);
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

function renderUnifiedExerciseControls(){
 const topics=[...new Set(allItems.map(item=>item.module))];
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
