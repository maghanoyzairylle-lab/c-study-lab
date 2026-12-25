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


function unfinishedCourseExercise(items){
 const unfinished=items.filter(item=>status(item)==='In progress');
 // Prefer the most recent actual saved work; retain the legacy ordering only
 // where old records have no usable activity or history timestamp.
 let newest=null, timestamp=0;
 for(const item of unfinished){
  const time=typeof exerciseDraftRecency==='function'?exerciseDraftRecency(item):0;
  if(time>timestamp){newest=item;timestamp=time;}
 }
 return newest||unfinished.find(item=>record(item.id).files)||unfinished[0];
}
function resumeCourseExercise(item){
 const href=typeof exerciseResumeHref==='function'?exerciseResumeHref(item):lessonExerciseHref(item,linkedLessonIndex(item));
 const index=Number(href.split('/lesson/')[1]);
 const context=Number.isInteger(index)&&studyLessons[index]
  ?'C course · Lesson '+lessonNumber(index)+': '+studyLessons[index].title
  :'C exercises';
 return {href,context};
}

function courseBadge(course) {
 return '<span class="language-mark language-mark-'+course.accent+'" aria-hidden="true">'+escape(course.mark)+'</span>';
}
function courseProgress(items) {
 const done=items.filter(x=>status(x)==='Complete').length;
 return {done,total:items.length,percent:items.length?Math.round(done/items.length*100):0};
}
function renderLoungeResume() {
 const resume=unfinishedCourseExercise(allItems);
 if(!resume) return '';
 const destination=resumeCourseExercise(resume);
 return '<div class="lounge-resume"><a class="quiet" href="'+escape(destination.href)+'">Resume '+escape(resume.title)+'</a><p class="muted">'+escape(destination.context)+'</p></div>';
}
function renderLanguageLounge() {
 const items=allItems.filter(x=>!x.custom||x.bundled||x.lessonPractice||x.track==='122');
 const p=courseProgress(items);
 view.innerHTML='<section class="catalog lounge"><div class="lounge-heading"><div><h1>Choose your language.</h1><p class="muted">Learn step by step, practise real code, and build confidence.</p></div>'+
 renderLoungeResume()+'</div>'+
 '<div class="lounge-grid">'+languageCourses.map(course=>'<article class="language-card'+(course.available?' language-card-active':'')+'"><div class="language-card-top">'+courseBadge(course)+'<span class="language-status'+(course.available?' language-status-live':'')+'">'+(course.available?'Available now':'Planned')+'</span></div><h2>'+escape(course.name)+'</h2><p>'+escape(course.description)+'</p>'+
 (course.available?'<div class="language-progress"><div class="language-progress-label"><span>'+p.done+' / '+p.total+' exercises complete</span><strong>'+p.percent+'%</strong></div><progress value="'+p.done+'" max="'+Math.max(1,p.total)+'" aria-label="C exercise progress"></progress></div>':'<p class="language-plan-note">Explore the proposed learning path.</p>')+
 '<a class="'+(course.available?'primary ':'quiet ')+'language-open" href="#language/'+course.id+'">'+(course.available?'Choose C':'View roadmap')+' <span aria-hidden="true">→</span></a></article>').join('')+'</div></section>';
 window.scrollTo(0,0);
}
function lessonCompletion(index){
 const items=lessonExerciseItems(index);
 if(items.length){const done=items.filter(item=>status(item)==='Complete').length;return {done,total:items.length,label:done+' / '+items.length+' exercises complete'};}
 const completed=Boolean(read('codezario.lesson.read.v1',{})[index]);
 return {done:completed?1:0,total:1,reading:true,label:completed?'Reading complete':'Reading to do'};
}
function courseStartAction(){
 const exercise=unfinishedCourseExercise(allItems.filter(item=>lessonPracticeRank.has(item.id)));
 if(exercise){
  const {href,context}=resumeCourseExercise(exercise);
  return {href,label:'Continue learning',detail:'Resume '+exercise.title,context};
 }
 const steps=courseLessonOrder.map(index=>({
  index,...lessonCompletion(index),draft:Boolean(record('scratch:lesson:'+index).files)
 }));
 const latest=steps.findLastIndex(step=>step.done>0||step.draft);
 const remaining=steps.slice(Math.max(0,latest)).find(step=>step.done<step.total)||steps.find(step=>step.done<step.total);
 if(!remaining)return {href:'#lessons',label:'Review C lessons',detail:'Course complete'};
 return {href:'#lesson/'+remaining.index,label:latest<0?'Start Lesson 1':'Continue learning',
  detail:latest<0?studyLessons[remaining.index].title:'Lesson '+lessonNumber(remaining.index)+': '+studyLessons[remaining.index].title};
}
function renderCourseStart(){
 const {href,label,detail,context}=courseStartAction();
 return '<div class="course-start"><a class="primary" data-course-start href="'+escape(href)+'">'+escape(label)+' <span aria-hidden="true">→</span></a>'+
  '<p><strong>'+escape(detail)+'</strong>'+(context?'<small class="muted">'+escape(context)+'</small>':'')+'</p></div>';
}
function refreshCourseResumeLinks() {
 // A separate tab can save a newer draft while the learner is on this page.
 // Refresh just the resume controls, without moving scroll or disturbing the course.
 const update=(current,markup,parent)=>{
  const fragment=document.createElement('template');
  fragment.innerHTML=markup;
  const next=fragment.content.firstElementChild;
  if(current){
   if(!next){current.remove();return;}
   if(current.outerHTML===next.outerHTML)return;
   const focused=current.contains(document.activeElement);
   current.replaceWith(next);
   if(focused)next.querySelector('a')?.focus({preventScroll:true});
  }else if(next&&parent)parent.append(next);
 };
 const courseStart=view.querySelector('.course-path .course-start');
 if(courseStart) update(courseStart,renderCourseStart());
 const loungeHeading=view.querySelector('.lounge:not(.course-path) .lounge-heading');
 if(loungeHeading&&view.querySelector('.language-card-active')) {
  update(loungeHeading.querySelector('.lounge-resume'),renderLoungeResume(),loungeHeading);
 }
}
function cStageTopics(stage) {
 return stage.lessons.filter(i=>studyLessons[i]).map(i=>{
  const p=lessonCompletion(i);
  const progress=p.reading?'<small class="stage-reading-status">'+p.label+'</small>':
   '<progress max="'+p.total+'" value="'+p.done+'" aria-label="'+escape(p.label)+'"></progress><small>'+p.done+'/'+p.total+'</small>';
  return '<a href="#lesson/'+i+'" class="stage-lesson-link"><span class="stage-lesson-label"><span class="stage-lesson-number">Lesson '+lessonNumber(i)+'</span> '+escape(studyLessons[i].title)+'</span><span class="stage-lesson-progress" title="'+escape(p.label)+'">'+progress+'</span><span class="stage-lesson-arrow" aria-hidden="true">→</span></a>';
 }).join('');
}
function renderLanguagePath(id,mode='',topicParam='') {
 const course=languageCourses.find(x=>x.id===id);
 if(!course)return renderLanguageLounge();
 const courseBack='<nav class="lounge-crumb course-backbar" aria-label="Course navigation"><a class="quiet choose-language-back" href="#study">← Choose your language</a></nav>';
 const intro='<div class="lounge-heading language-heading"><div class="language-title">'+courseBadge(course)+'<div>'+(course.available?'':'<p class="course-kicker">PLANNED ROADMAP</p>')+'<h1>'+escape(course.name)+(course.available?' Programming Language':'')+'</h1><p class="muted">'+escape(course.description+(course.available?' Build your skills one lesson at a time, then reinforce them through hands-on coding exercises and challenges.':''))+'</p></div></div>'+(course.available&&mode!=='exercises'?renderCourseStart():'')+'</div>';
 if(!course.available){
  view.innerHTML=courseBack+'<section class="catalog lounge course-path">'+intro+'<p class="roadmap-notice">This course is planned. Lessons, exercises and a code runner are not yet available.</p><div class="stage-list">'+course.levels.map((level,i)=>'<article class="stage-card stage-planned"><div class="stage-number">'+String(i+1).padStart(2,'0')+'</div><div class="stage-copy"><h2>'+escape(level[0])+'</h2><p class="muted">'+escape(level[1])+'</p></div><span class="language-status">Planned</span></article>').join('')+'</div></section>';
 }else{
  const exerciseMode = mode === 'exercises';
  const lessonTabs = '<nav class="c-course-tools c-course-tabs" aria-label="C course content"><a class="quiet" href="#language/c"'+(!exerciseMode?' aria-current="page"':'')+'>Lesson</a><a class="quiet" href="#language/c/exercises"'+(exerciseMode?' aria-current="page"':'')+'>Lesson exercises</a><a class="quiet" href="#battle">C Battle Royal</a><a class="quiet" href="#playground/c">C Playground</a></nav>';
  view.innerHTML=courseBack+'<section class="catalog lounge course-path">'+intro+lessonTabs+(exerciseMode?renderUnifiedExerciseControls():'<div class="stage-list">'+cStages.map((stage,i)=>'<article class="stage-card'+(stage.planned?' stage-planned':'')+'"><div class="stage-number">'+String(i+1).padStart(2,'0')+'</div><div class="stage-copy"><h2>'+escape(stage.title)+'</h2><p class="muted">'+escape(stage.detail)+'</p>'+(!stage.planned?'<div class="stage-topics">'+cStageTopics(stage)+'</div>':'')+'</div>'+(i?'<div class="stage-action"><a class="quiet" href="'+stage.link[0]+'">'+escape(stage.link[1])+'</a></div>':'')+'</article>').join('')+'</div><p class="muted roadmap-footer">Follow the numbered lessons in order. Open each lesson for its matching practice exercises, or browse the full Lesson exercises tab.</p>')+'</section>';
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

function renderLessonLocalExample(example){
 if(!Array.isArray(example?.files)||!example.files.length)return '';
 const files=example.files.map(file=>{
  const name=escape(file.name);
  const guide=lessonLineGuide(file);
  const notes=guide?'<details class="lesson-local-notes"><summary>Line notes for '+name+'</summary>'+guide+'</details>':'';
  return '<section class="lesson-example lesson-local-file"><div class="lesson-example-head"><h3>'+name+'</h3>'+
   '<button type="button" class="quiet small" data-copy-local-file aria-label="Copy '+name+'">Copy code</button></div>'+
   '<pre class="lesson-code ace-study" tabindex="0" aria-label="'+name+' source"><code>'+highlightedLessonCode(file.code)+'</code></pre>'+notes+'</section>';
 }).join('');
 return '<details class="lesson-local-example"><summary>Run locally, not in CodeZario Practice</summary>'+
  '<div class="lesson-local-build">'+files+
  '<div class="lesson-example"><p class="lesson-example-label">Local terminal command</p>'+
  '<pre class="lesson-code lesson-local-command" tabindex="0" aria-label="Local terminal command"><code>'+escape(example.command)+'</code></pre>'+
  '<p class="lesson-example-label">Expected stdout</p><pre class="lesson-output" aria-label="Expected stdout">'+escape(example.output)+'</pre></div></div></details>';
}

async function copyLessonCode(button,source){
 try{await navigator.clipboard.writeText(source);button.textContent='Copied';}
 catch{button.textContent='Select and copy';}
}

const lessonResourceTopics = [
 ['Problem solving','c_problem_solving'], ['C syntax','c_syntax'], ['User input','c_user_input'],
 ['Operators','c_operators'], ['Strings','c_strings'], ['The standard library','c_ref_stdlib'],
 ['Type conversion','c_type_conversion'], ['Functions','c_functions'], ['Conditions','c_conditions'],
 ['Loops','c_while_loop'], ['Arrays','c_arrays'], ['Pointers','c_pointers'], ['Structures','c_structs'],
 ['Recursion','c_functions_recursion'], ['Memory management','c_memory_management'],
 ['Writing to files','c_files_write'], ['Input validation','c_input_validation'],
 ['Organizing C programs','c_organize_code'], ['Bitwise operators','c_bitwise_operators'],
 ['Searching','c_dsa_search'], ['Data structures','c_dsa'], ['Introduction to C','c_intro'],
 ['Get started with C','c_getstarted']
];
const lessonAdvancedReference = 'https://www.open-std.org/JTC1/SC22/WG14/www/docs/n1570.pdf';

function renderLessonResources(lesson,index){
 const links=[];
 for(const resource of Array.isArray(lesson.resourceLinks)?lesson.resourceLinks:[]){
  const [label,href]=Array.isArray(resource)?resource:[resource?.label??resource?.title??resource?.name??resource?.text,resource?.href??resource?.url];
  if(typeof label!=='string'||!label.trim()||typeof href!=='string')continue;
  try{
   const url=new URL(href);
   if(url.protocol==='https:'&&!/n1570/i.test(url.pathname)&&!links.some(([,value])=>value===url.href))links.push([label,url.href]);
  }catch{}
 }
 if(!links.length){
  const [label,page]=lessonResourceTopics[index]||['W3Schools C tutorial','index'];
  links.push([label,'https://www.w3schools.com/c/'+page+'.php']);
 }
 links.push(['WG14 N1570 C11 draft (optional advanced reference, PDF)',lessonAdvancedReference]);
 return '<section class="lesson-sources" aria-labelledby="lessonResourcesTitle"><h2 id="lessonResourcesTitle">Further reading</h2><ul>'+links.map(([label,href])=>'<li><a href="'+escape(href)+'" target="_blank" rel="noopener noreferrer">'+escape(label)+'</a></li>').join('')+'</ul></section>';
}

function bindLessonPracticeInput(input,compact){
 const viewport=window.visualViewport;
 input.addEventListener('focus',()=>{
  if(!compact.matches||!matchMedia('(any-pointer: coarse)').matches)return;
  const listeners=new AbortController();
  const options={signal:listeners.signal};
  let frame;
  function reveal(){
   cancelAnimationFrame(frame);
   frame=requestAnimationFrame(()=>{
    if(!input.isConnected||document.activeElement!==input||!compact.matches)return;
    const rect=input.getBoundingClientRect();
    const top=viewport?.offsetTop??0;
    const bottom=top+(viewport?.height??window.innerHeight);
    if(rect.bottom>bottom-12)window.scrollBy(0,rect.bottom-bottom+12);
    else if(rect.top<top+12)window.scrollBy(0,rect.top-top-12);
   });
  }
  viewport?.addEventListener('resize',reveal,options);
  viewport?.addEventListener('scroll',reveal,options);
  window.addEventListener('resize',reveal,options);
  input.addEventListener('blur',()=>listeners.abort(),{once:true,...options});
  window.addEventListener('hashchange',()=>listeners.abort(),{once:true,...options});
  reveal();
 });
}

function bindLessonPracticeResize(layout,pane,owner,compact) {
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
  const bounds=()=>isOutput?[170,Math.max(170,scratchBody.clientHeight-80)]:horizontal?[320,Math.max(320,layout.clientWidth-290)]:[470,compact.matches?1000:Math.max(470,window.innerHeight-24)];
  function set(value){
   const [min,max]=bounds();
   target.style.setProperty(property,Math.round(Math.min(max,Math.max(min,value)))+'px');
   grip.setAttribute('aria-valuemin',min);grip.setAttribute('aria-valuemax',max);
   grip.setAttribute('aria-valuenow',Math.round(current()));
   resizeEditor();
  }
  grip.addEventListener('pointerdown',e=>{
   if(e.button!==0||!e.isPrimary)return;
   if(e.pointerType==='mouse')e.preventDefault();
   grip.focus({preventScroll:true});grip.setPointerCapture(e.pointerId);layout.classList.add('lesson-practice-resizing');
   const start=horizontal?e.clientX:e.clientY,initial=current();
   grip.classList.add('dragging');
   const move=event=>{
    if(event.pointerId!==e.pointerId)return;
    set(initial+(horizontal?start-event.clientX:isOutput?start-event.clientY:event.clientY-start));
   };
   const listen=new AbortController();
   const options={signal:listen.signal};
   const end=event=>{
    if(event.pointerId!==e.pointerId)return;
    layout.classList.remove('lesson-practice-resizing');grip.classList.remove('dragging');listen.abort();
   };
   grip.addEventListener('pointermove',move,options);
   ['pointerup','pointercancel','lostpointercapture'].forEach(type=>grip.addEventListener(type,end,options));
  });
  const reset=()=>{target.style.removeProperty(property);grip.setAttribute('aria-valuenow',Math.round(current()));resizeEditor();};
  grip.addEventListener('dblclick',reset);
  grip.addEventListener('keydown',e=>{
   if(e.key==='Escape'||e.key==='Home'){e.preventDefault();reset();return;}
   const increase=horizontal?'ArrowLeft':isOutput?'ArrowUp':'ArrowDown',decrease=horizontal?'ArrowRight':isOutput?'ArrowDown':'ArrowUp';
   if(e.key!==increase&&e.key!==decrease)return;
   e.preventDefault();set(current()+(e.key===increase?1:-1)*(e.shiftKey?80:24));
  });
  function sync(){
   const [min,max]=bounds();
   grip.setAttribute('aria-valuemin',min);grip.setAttribute('aria-valuemax',max);
   grip.setAttribute('aria-valuenow',Math.round(current()));
  }
  grip.addEventListener('focus',sync);
  return sync;
 };
 const syncGrips=[bind(width,'width'),bind(height,'height'),bind(output,'output')];
 const sync=()=>syncGrips.forEach(update=>update());
 const resetButton=document.createElement('button');
 resetButton.type='button';resetButton.className='quiet small';resetButton.id='lessonPracticeReset';resetButton.textContent='Reset layout';
 resetButton.title='Restore the original Practice size without changing your code';
 pane.querySelector('#scratchClose').before(resetButton);
 function resetLayout(){
  const removed=['width','height','output'].map(axis=>layout.style.removeProperty('--lesson-practice-'+axis));
  if(!removed.some(Boolean))return;
  sync();
  resizeEditor();
 }
 resetButton.onclick=resetLayout;
 // Chromium can suppress the click on a valid tap immediately after a touch drag.
 let resetTouch;
 resetButton.addEventListener('pointerdown',event=>{
  if(event.pointerType==='touch'&&event.isPrimary)resetTouch={id:event.pointerId,x:event.clientX,y:event.clientY};
 });
 resetButton.addEventListener('pointercancel',()=>{resetTouch=null;});
 resetButton.addEventListener('pointerup',event=>{
  if(resetTouch?.id!==event.pointerId)return;
  const {x,y}=resetTouch;
  resetTouch=null;
  if(Math.hypot(event.clientX-x,event.clientY-y)<=8&&resetButton.contains(document.elementFromPoint(event.clientX,event.clientY)))resetLayout();
 });
 return sync;
}

function renderLessonSelfCheck(lesson){
 const check=lesson.selfCheck;
 const question=check?.question||check?.prompt||lesson.challenge;
 if(!question)return '';
 const answer=check?.answer?'<details class="lesson-answer"><summary>Reveal answer</summary><p>'+lessonReadableText(check.answer)+'</p>'+
  (check.explanation?'<p>'+lessonReadableText(check.explanation)+'</p>':'')+'</details>':'';
 return '<section class="lesson-challenge"><h2>Optional self-check</h2><p>'+lessonReadableText(question)+'</p>'+answer+'</section>';
}

function renderIndividualLesson(index, focusPractice = false) {
 const lesson=studyLessons[index];if(!lesson)return renderLessons();
 const topics=lesson.topics.map(t=>Array.isArray(t)?{title:t[0],body:t[1]}:t);
 const practiceEnabled=index!==21||topics.some(topic=>topic.code);
 const goals=lesson.goals?.length?'<section class="lesson-goals"><h2>What you will learn</h2><ul>'+lesson.goals.map(goal=>'<li>'+escape(goal)+'</li>').join('')+'</ul></section>':'';
 const topicCards=topics.map((topic,i)=>{
  const tryExample=practiceEnabled?'<div class="lesson-example-actions"><p class="muted">Load a copy or write the code yourself. Select Run code to see the output.</p>'+
   '<div class="lesson-example-options"><button type="button" class="quiet small" data-write-lesson-example="'+i+'" aria-controls="scratchPane">Write it yourself</button>'+
   '<button type="button" class="quiet small" data-load-lesson-example="'+i+'" aria-controls="scratchPane">Load example in Practice</button></div></div>':'';
  const example=topic.code?'<div class="lesson-example"><div class="lesson-example-head"><strong>Example program</strong><button type="button" class="quiet small" data-copy-lesson-code="'+i+'">Copy code</button></div><pre class="lesson-code ace-study" tabindex="0" aria-label="Example C code"><code>'+highlightedLessonCode(topic.code)+'</code></pre>'+(topic.input?'<p class="lesson-example-label">Input <span>Type these values in Practice.</span></p><pre class="lesson-output">'+escape(topic.input.trimEnd())+'</pre>':'')+
   '<p class="lesson-example-label">'+(topic.transcript?'Expected console output (with typed input)':'Program output')+'</p><pre class="lesson-output">'+escape((topic.transcript??topic.output??'').trimEnd())+'</pre>'+
   (topic.transcript?'<p class="muted console-input-note">The console echoes the values you type. Your program only needs to print its prompts and results.</p><details class="example-transcript"><summary>Printed output only (excluding typed input)</summary><pre class="lesson-output">'+escape((topic.output??'').trimEnd())+'</pre></details>':'')+tryExample+'</div>':'';
  const core=Array.isArray(topic.coreSteps)?'<section class="lesson-core-steps" aria-label="Core instructions"><h3>Three steps to focus on</h3><ol>'+topic.coreSteps.map(step=>'<li>'+lessonReadableText(step)+'</li>').join('')+'</ol><p class="muted">These are parts of the complete example below, not a separate program. Scroll inside the editor, or drag the bottom of the Practice panel down to make it taller.</p></section>':'';
  const safety=topic.safetyNote?'<details class="lesson-answer"><summary>Optional safety note</summary><p>'+lessonReadableText(topic.safetyNote)+'</p></details>':'';
  return '<article class="lesson-topic" id="lesson-topic-'+i+'"><div class="lesson-topic-heading"><span class="stage-number">'+String(i+1).padStart(2,'0')+'</span><h2 tabindex="-1">'+escape(topic.title)+'</h2></div><p class="lesson-explanation">'+lessonReadableText(topic.body)+'</p>'+core+example+lessonLineGuide(topic)+safety+renderLessonLocalExample(topic.localExample)+'</article>';
 }).join('');
 const common=lesson.mistakes?.length?'<section class="lesson-callout"><h2>Common mistakes</h2><ul>'+lesson.mistakes.map(x=>'<li>'+escape(x)+'</li>').join('')+'</ul></section>':'';
 const challenge=renderLessonSelfCheck(lesson);
 const position=courseLessonOrder.indexOf(index);
 const previous=position>0?courseLessonOrder[position-1]:null;
 const next=position>=0&&position+1<courseLessonOrder.length?courseLessonOrder[position+1]:null;
 const linked=lessonExerciseItems(index);
 const practiceLinks=linked.length?'<section class="lesson-matched"><h2>Try it yourself</h2><p class="muted">Practise the concepts from this lesson.</p><div class="lesson-matched-list">'+linked.map((item,i)=>'<a href="'+escape(lessonExerciseHref(item,index))+'"><span><small>Exercise '+(i+1)+'</small><strong>'+escape(item.title)+'</strong></span><span class="lesson-exercise-badges"><span class="difficulty-group lesson-level" data-level="'+difficulty(item)+'">'+difficulty(item)+'</span>'+(status(item)==='Complete'?'<span class="lesson-completed" aria-label="Completed"><span aria-hidden="true">✓</span> Completed</span>':status(item)==='In progress'?'<span class="lesson-in-progress">In progress</span>':'')+'</span><span aria-hidden="true">→</span></a>').join('')+'</div></section>':'';
 const reading=linked.length||window.CodeZarioTour?.active?null:lessonCompletion(index);
 const nextLabel=reading&&!reading.done?'Mark complete &amp; continue to Lesson ':'Next: Lesson ';
 const lessonNav=(reading?'<p class="muted lesson-reading-completion">'+(reading.done?'Reading complete.':'Mark this reading complete when you’re ready for the next lesson.')+'</p>':'')+
  '<nav class="lesson-next-prev" aria-label="Move through lessons">'+(previous!==null?'<a class="quiet" href="#lesson/'+previous+'">← Lesson '+lessonNumber(previous)+': '+escape(studyLessons[previous].title)+'</a>':'')+(next!==null?'<a class="primary" data-lesson-next href="#lesson/'+next+'">'+nextLabel+lessonNumber(next)+' →</a>':'<a class="primary" href="#language/c">Finish course →</a>')+'</nav>';
 const headingNav='<nav class="lesson-header-nav" aria-label="Previous and next lesson">'+
  (previous!==null?'<a class="quiet" id="lessonHeaderPrevious" href="#lesson/'+previous+'" title="'+escape('Lesson '+lessonNumber(previous)+': '+studyLessons[previous].title)+'">← Previous lesson</a>':'')+
  (next!==null?'<a class="quiet" id="lessonHeaderNext" data-lesson-next href="#lesson/'+next+'" title="'+escape('Lesson '+lessonNumber(next)+': '+studyLessons[next].title)+'">'+(reading&&!reading.done?'Complete &amp; next':'Next lesson')+' →</a>':'<a class="quiet" id="lessonHeaderNext" href="#language/c">Finish course →</a>')+'</nav>';
 const headingActions='<div class="lesson-header-actions">'+headingNav+(practiceEnabled?'<button type="button" class="primary" id="lessonPracticeToggle" aria-expanded="false" aria-controls="scratchPane">Practice</button>':'')+'</div>';
 const contents='<nav class="lesson-contents" aria-label="In this lesson"><h2>In this lesson</h2>'+topics.map((topic,i)=>'<button type="button" data-lesson-jump="'+i+'">'+escape(topic.title)+'</button>').join('')+'</nav>';
 view.innerHTML='<nav class="lounge-crumb course-backbar lesson-backbar" aria-label="Lesson navigation"><a class="quiet" href="#language/c" aria-label="Back to C course" title="Back to C course">← C course</a></nav><section class="catalog lounge lesson-focus"><div class="lounge-heading"><div><p class="lesson-position">Lesson '+lessonNumber(index)+' of '+courseLessonOrder.length+'</p><h1>'+escape(lesson.title)+'</h1><p class="muted">'+escape(lesson.overview)+'</p></div>'+headingActions+'</div>'+ '<div class="lesson-practice-layout" id="lessonPracticeLayout"><div class="lesson-reading-column">'+goals+'<div class="lesson-reading-layout">'+contents+'<div class="lesson-reading-body">'+topicCards+common+challenge+practiceLinks+renderLessonResources(lesson,index)+lessonNav+'</div></div></div>'+(practiceEnabled?renderScratchPane(true):'')+'</div></section>';
 if(practiceEnabled){
  const owner=workspace={id:'lesson:'+index,item:null,cases:[],lessonPractice:true};
  const toggle=get('lessonPracticeToggle'),pane=get('scratchPane'),layout=get('lessonPracticeLayout');
  const compact=matchMedia('(max-width:900px)');
  const close=get('scratchClose'),status=get('scratchStatus'),header=pane.querySelector('.scratch-bar');
  const heading=header.querySelector('h2');
  heading.tabIndex=-1;
  heading.id='lessonPracticeTitle';
  pane.removeAttribute('aria-label');
  pane.setAttribute('aria-labelledby',heading.id);
  status.setAttribute('role','status');
  const back=document.createElement('button');
  back.type='button';back.className='quiet small lesson-example-return';back.hidden=true;
  back.textContent='Back to example';
  const controls=document.createElement('div');
  controls.className='lesson-practice-controls';
  header.append(controls,back,status);
  controls.append(close);
  const run=get('scratchRun'),actions=run.closest('.scratch-actions');
  const exampleStatus=get('lessonExampleStatus')||document.createElement('p');
  exampleStatus.classList.add('muted','lesson-example-status');
  exampleStatus.setAttribute('role','status');
  exampleStatus.tabIndex=-1;
  exampleStatus.hidden=true;
  actions.append(exampleStatus);
  run.classList.add('primary');
  run.addEventListener('click',()=>{exampleStatus.hidden=true;});
  pane.querySelector('.scratch-body').before(actions);
  const output=get('scratchOutput');
  output.tabIndex=0;
  const syncGrips=bindLessonPracticeResize(layout,pane,owner,compact);
  const input=get('scratchInput');
  input.placeholder='Type input';
  input.enterKeyHint='send';
  bindLessonPracticeInput(input,compact);
  let exampleButton=null;
  let compactDock=compact.matches;

  function dock(){
   if(!compact.matches)layout.append(pane);
   else if(exampleButton)exampleButton.closest('.lesson-example').after(pane);
   else layout.prepend(pane);
   compactDock=compact.matches;
  }
  function refresh(){
   if(!pane.isConnected||pane.hidden)return;
   syncGrips();
   owner.scratch?.installEditor.resize();
  }
  function focusDestination(target,anchor=target){
   target.focus({preventScroll:true});
   anchor.scrollIntoView({block:compact.matches?'start':'nearest'});
  }
  const visibilityKey='codezario.lesson.practice-open.v1:'+index;
  function setPractice(open,{remember=true,focus=true}={}){
   if(remember&&!window.CodeZarioTour?.active)write(visibilityKey,open);
   toggle.textContent=open?'Hide practice':'Practice';
   toggle.setAttribute('aria-expanded',String(open));
   if(!open&&owner.scratch?.inlineRun)stopLessonPractice(owner.scratch);
   pane.hidden=!open;layout.classList.toggle('practice-open',open);
   if(!open)return;
   dock();
   if(!owner.scratch){request('/api/prewarm').catch(()=>{});initScratch(owner);}
   requestAnimationFrame(refresh);
   if(focus)focusDestination(heading,pane);
  }

  toggle.onclick=()=>{
   if(!pane.hidden){setPractice(false);return;}
   exampleButton=null;back.hidden=true;setPractice(true);
  };
  close.onclick=()=>{
   setPractice(false);
   focusDestination(exampleButton||toggle);
  };
  back.onclick=()=>{
   const example=exampleButton.closest('.lesson-example');
   exampleButton.focus({preventScroll:true});
   const visibleHeight=window.visualViewport?.height??window.innerHeight;
   if(compact.matches&&example.offsetHeight>visibleHeight-24)exampleButton.scrollIntoView({block:'center'});
   else example.scrollIntoView({block:compact.matches?'start':'nearest'});
  };
  function openFromExample(button){
   exampleStatus.hidden=true;
   if(exampleButton===button&&!pane.hidden){focusDestination(heading,pane);return;}
   exampleButton=button;
   back.hidden=false;
   setPractice(true);
  }
  layout.querySelectorAll('[data-write-lesson-example]').forEach(button=>button.onclick=()=>openFromExample(button));
  let loadingExample=false;
  layout.querySelectorAll('[data-load-lesson-example]').forEach(button=>button.onclick=async()=>{
   if(loadingExample)return;
   openFromExample(button);
   loadingExample=true;
   button.disabled=true;
   const {code,input,title}=topics[Number(button.dataset.loadLessonExample)];
   let result;
   try{
    result=typeof loadLessonPracticeExample==='function'
     ?await loadLessonPracticeExample(owner,{code,input,title})
     :{error:'Copy the example code into a new Practice tab to run it.'};
   }catch{
    result={error:'The example could not load. You can copy it into a new Practice tab.'};
   }finally{
    loadingExample=false;
    button.disabled=false;
   }
   if(!pane.isConnected||pane.hidden||exampleButton!==button)return;
   exampleStatus.textContent=result.error||result.filename+' is ready to run.';
   exampleStatus.hidden=false;
   const target=result.error?exampleStatus:run;
   target.focus({preventScroll:true});
   target.scrollIntoView({block:'nearest'});
   refresh();
  });
  owner.sizeObserver=new ResizeObserver(()=>{
   if(pane.hidden||compactDock===compact.matches)return;
   const active=document.activeElement;
   dock();refresh();
   if(pane.contains(active))active.focus({preventScroll:true});
  });
  owner.sizeObserver.observe(layout);
  // Restore the learner’s own panel preference without moving reading focus or changing the tour.
  if(!window.CodeZarioTour?.active&&read(visibilityKey,false)===true)setPractice(true,{remember:false,focus:false});
 }
 if(!linked.length)view.querySelectorAll('[data-lesson-next]').forEach(nextLink=>nextLink.addEventListener('click',()=>{
  if(window.CodeZarioTour?.active)return;
  const completed=read('codezario.lesson.read.v1',{});completed[index]=true;write('codezario.lesson.read.v1',completed);
 }));
 view.querySelectorAll('[data-copy-lesson-code]').forEach(button=>button.onclick=()=>copyLessonCode(button,topics[Number(button.dataset.copyLessonCode)].code));
 view.querySelectorAll('[data-copy-local-file]').forEach(button=>button.onclick=()=>copyLessonCode(button,button.closest('.lesson-local-file').querySelector('.lesson-code code').textContent));
 view.querySelectorAll('[data-lesson-jump]').forEach(button=>button.onclick=()=>{
  const topic=get('lesson-topic-'+button.dataset.lessonJump);
  topic.querySelector('h2').focus({preventScroll:true});
  topic.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});
 });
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
