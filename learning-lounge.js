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
 {title:'Programming foundations',detail:'Learn to read, trace and write a complete C program before tackling larger problems.',lessons:[0,1,2,3,6],topics:[],link:['#lessons','All lesson notes']},
 {title:'Decision-making and repetition',detail:'Build programs that make decisions, repeat work, and solve number and pattern problems.',lessons:[8,9],topics:['Conditions','For Loops','While Loops','Do-While Loops','Number Problems','Digit Problems','Nested Loops & Patterns'],link:['#c-foundations','Browse practice']},
 {title:'Functions, arrays and strings',detail:'Break problems into reusable functions and work with collections of values and characters.',lessons:[7,4,5],topics:['Functions','Arrays','Strings','Mixed Exam Challenges'],link:['#c-foundations','Browse practice']},
 {title:'Intermediate programming',detail:'Start applying pointers, functions, structs and arrays to complete programs.',intermediate:['Strings & functions','Pointers','Structs & arrays'],link:['#csit122','Intermediate practice']},
 {title:'Advanced C',detail:'Next curriculum: recursion, multidimensional arrays, dynamic memory, files, linked data structures, sorting, searching, debugging and multi-file programs.',planned:true},
 {title:'Projects and mastery',detail:'Next curriculum: build complete programs combining memory management, algorithms, files and testing.',planned:true}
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
 view.innerHTML='<section class="catalog lounge"><div class="lounge-heading"><div><p class="course-kicker">STUDY AREA</p><h1>Choose your language.</h1><p class="muted">Learn step by step, practise real code, and build confidence.</p></div>'+
 (resume?'<a class="quiet" href="#exercise/'+escape(resume.id)+'">Continue an unfinished exercise</a>':'')+'</div>'+
 '<div class="lounge-grid">'+languageCourses.map(course=>'<article class="language-card'+(course.available?' language-card-active':'')+'"><div class="language-card-top">'+courseBadge(course)+'<span class="language-status'+(course.available?' language-status-live':'')+'">'+(course.available?'Available now':'Planned')+'</span></div><h2>'+escape(course.name)+'</h2><p>'+escape(course.description)+'</p>'+
 (course.available?'<div class="language-progress"><div class="language-progress-label"><span>'+p.done+' / '+p.total+' exercises complete</span><strong>'+p.percent+'%</strong></div><progress value="'+p.done+'" max="'+Math.max(1,p.total)+'" aria-label="C exercise progress"></progress></div>':'<p class="language-plan-note">Explore the proposed learning path.</p>')+
 '<a class="'+(course.available?'primary ':'quiet ')+'language-open" href="#language/'+course.id+'">'+(course.available?'Open C course':'View roadmap')+' <span aria-hidden="true">→</span></a></article>').join('')+'</div><section class="lounge-shortcuts"><div><h2>Ready to practise?</h2><p class="muted">Use your existing C workspace, challenge yourself, or review a lesson.</p></div><div><a class="quiet" href="#playground/c">C Playground</a><a class="quiet" href="#battle">C Battle Royal</a><a class="quiet" href="#lessons">C lesson notes</a></div></section></section>';
 window.scrollTo(0,0);
}
function cStageTopics(stage) {
 const lessonLinks=(stage.lessons||[]).map(i=>'<a href="#lesson/'+i+'"><span>Lesson</span> '+escape(studyLessons[i].title)+' <span aria-hidden="true">→</span></a>');
 const practiceLinks=(stage.topics||[]).map(topic=>{
  const count=allItems.filter(x=>(x.track||'121')==='121'&&x.module===topic).length;
  return '<a href="#c-foundations/'+encodeURIComponent(topic)+'"><span>'+count+' exercises</span> '+escape(topic)+' <span aria-hidden="true">→</span></a>';
 });
 const intermediateLinks=(stage.intermediate||[]).map(topic=>'<a href="#csit122/'+encodeURIComponent(topic)+'"><span>Practice</span> '+escape(topic)+' <span aria-hidden="true">→</span></a>');
 return lessonLinks.concat(practiceLinks,intermediateLinks).join('');
}
function renderLanguagePath(id) {
 const course=languageCourses.find(x=>x.id===id);
 if(!course)return renderLanguageLounge();
 const intro='<nav class="lounge-crumb" aria-label="Breadcrumb"><a href="#study">Study area</a><span aria-hidden="true">/</span><span>'+escape(course.name)+'</span></nav>'+
 '<div class="lounge-heading language-heading"><div class="language-title">'+courseBadge(course)+'<div><p class="course-kicker">'+(course.available?'LEARNING PATH':'PLANNED ROADMAP')+'</p><h1>'+escape(course.name)+(course.available?' programming':'')+'</h1><p class="muted">'+escape(course.description)+'</p></div></div></div>';
 if(!course.available){
  view.innerHTML='<section class="catalog lounge">'+intro+'<p class="roadmap-notice">This course is planned. Lessons, exercises and a code runner are not yet available.</p><div class="stage-list">'+course.levels.map((level,i)=>'<article class="stage-card stage-planned"><div class="stage-number">'+String(i+1).padStart(2,'0')+'</div><div class="stage-copy"><h2>'+escape(level[0])+'</h2><p class="muted">'+escape(level[1])+'</p></div><span class="language-status">Planned</span></article>').join('')+'</div></section>';
 }else{
  view.innerHTML='<section class="catalog lounge">'+intro+'<div class="c-course-tools"><a class="primary" href="#lesson/1">Start foundations</a><a class="quiet" href="#c-foundations">All C foundation exercises</a><a class="quiet" href="#csit122">Intermediate exercises</a><a class="quiet" href="#finals">Mock exam practice</a><a class="quiet" href="#battle">C Battle Royal</a><a class="quiet" href="#playground/c">C Playground</a></div><div class="stage-list">'+cStages.map((stage,i)=>'<article class="stage-card'+(stage.planned?' stage-planned':'')+'"><div class="stage-number">'+String(i+1).padStart(2,'0')+'</div><div class="stage-copy"><h2>'+escape(stage.title)+'</h2><p class="muted">'+escape(stage.detail)+'</p>'+(!stage.planned?'<div class="stage-topics">'+cStageTopics(stage)+'</div>':'')+'</div><div class="stage-action">'+(stage.planned?'<span class="language-status">Planned</span>':'<a class="quiet" href="'+stage.link[0]+'">'+escape(stage.link[1])+'</a>')+'</div></article>').join('')+'</div><p class="muted roadmap-footer">Stages 1–4 use existing C materials. Advanced and project modules are a roadmap, not completed courses.</p></section>';
 }
 window.scrollTo(0,0);
}
function renderIndividualLesson(index) {
 const lesson=studyLessons[index];if(!lesson)return renderLessons();
 view.innerHTML='<section class="catalog lounge lesson-focus"><nav class="lounge-crumb" aria-label="Breadcrumb"><a href="#study">Study area</a><span>/</span><a href="#language/c">C</a><span>/</span><span>Lesson</span></nav><div class="lounge-heading"><div><p class="course-kicker">C LESSON NOTES</p><h1>'+escape(lesson.title)+'</h1><p class="muted">'+escape(lesson.overview)+'</p></div><a class="quiet" href="#lessons">All notes</a></div><div class="stage-list">'+lesson.topics.map(([title,body],i)=>'<article class="stage-card"><div class="stage-number">'+String(i+1).padStart(2,'0')+'</div><div class="stage-copy"><h2>'+escape(title)+'</h2><p>'+escape(body)+'</p></div></article>').join('')+'</div><h2 class="lesson-practice-heading">Try it yourself</h2><div class="stage-topics">'+lesson.practice.map(id=>{const item=allItems.find(x=>x.id===id);return item?'<a href="#exercise/'+escape(id)+'"><span>Exercise</span> '+escape(item.title)+' <span aria-hidden="true">→</span></a>':''}).join('')+'</div><p class="roadmap-footer"><a class="quiet" href="#language/c">← Back to C course</a></p></section>';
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
 view.innerHTML='<section class="catalog lounge playground-lounge"><div class="lounge-heading"><div><p class="course-kicker">PLAYGROUND</p><h1>Choose your language.</h1><p class="muted">Open a scratch workspace to experiment with code without changing your exercise answers.</p></div></div>'+
 '<div class="lounge-grid">'+languageCourses.map(course=>'<article class="language-card'+(course.available?' language-card-active':'')+'"><div class="language-card-top">'+courseBadge(course)+'<span class="language-status'+(course.available?' language-status-live':'')+'">'+(course.available?'Ready to run':'Coming soon')+'</span></div><h2>'+escape(course.name)+'</h2><p>'+escape(descriptions[course.id])+'</p>'+
 (course.available?'<a class="primary language-open playground-open" href="#playground/c">Open C Playground <span aria-hidden="true">→</span></a>':'<span class="language-open playground-unavailable" aria-disabled="true">Runner not available yet</span>')+'</article>').join('')+'</div>'+
 '<section class="lounge-shortcuts"><div><h2>Prefer a guided exercise?</h2><p class="muted">Explore the study paths and practise with test cases.</p></div><a class="quiet" href="#study">Study area →</a></section></section>';
 window.scrollTo(0,0);
}
