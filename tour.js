/* First-time and replayable walkthrough. Navigate real views without changing their saved destinations. */
'use strict';
(() => {
  const key = 'codezario.tour.v1';
  let active = false, index = 0, origin = '', layer, card, halo, target = null, frame = 0, steps = [], selectedCourse = null, automaticRun = false;
  function listSteps(courseId='c') {
    const first = courseLessonOrder.find(i => studyLessons[i]?.practice?.length && i !== 21);
    const practiceLesson = studyLessons[22] ? 22 : first;
    const exercise = lessonExerciseItems(practiceLesson)[0];
    const exercisePath = exercise ? lessonExerciseHref(exercise, practiceLesson) : '#language/c/exercises';
    const full = [
      {path:'#study',selector:null,next:'Start tour →',title:'Welcome to CodeZario',body:'CodeZario is built to help students learn programming from the ground up. Explore guided lessons, practise writing real code, and build confidence at your own pace. Let’s take a quick look around.'},
      {path:'#study',selector:'#studyLink',title:'Study area',body:'Study area is your learning hub. Find programming courses, follow lessons in order, and return to practise whenever you want.'},
      {path:'#study',selector:'#view > .catalog.lounge',whole:true,choice:true,title:'Choose a language',body:'Choose any course marked Available now by clicking its Open course button. Your tutorial continues once you select a language. Courses marked Planned are not yet available.'},
      {path:'#language/c',selector:'#view a[href="#lesson/'+courseLessonOrder[0]+'"]',title:'Learn in order',body:'The numbered lessons take you from the basics to more advanced concepts. Each lesson explains a topic before asking you to practice.'},
      {path:'#lesson/'+practiceLesson,selector:'#lessonPracticeToggle',title:'Practice beside your lesson',body:'Open Practice to write and experiment with C while keeping the lesson visible.'},
      {path:'#lesson/'+practiceLesson,selector:'#scratchRun',prepare:true,title:'Run your own code',body:'Write or paste a program in the Practice editor, then choose Run code. Its output is shown below the editor.'},
      {path:'#lesson/'+practiceLesson+'/practice',selector:'.lesson-matched-list a',title:'Try an exercise',body:'At the end of each hands-on lesson, you’ll find related exercises. Choose one to solve it in the coding workspace.'},
      ...(exercise ? [
        {path:exercisePath,selector:'#run',title:'Test your program',body:'Read the question, write your solution in the editor, and select Run code to try it. Enter any requested input in the console.'},
        {path:exercisePath,selector:'#check',title:'Check your answer',body:'Check code runs the exercise’s test cases. Review the results and fix your code if a test fails.'},
        {path:exercisePath,selector:'#finish',title:'Finish and save your progress',body:'When you pass the tests, select Finish practice to return to the lesson. Your completed exercise is marked automatically.'}
      ] : []),
      {path:'#language/c',selector:'.c-course-tabs a[href="#battle"]',title:'Challenge yourself',body:'C Battle Royal gives you random coding exercises when you want extra practice.'},
      {path:'#playground',selector:'#view a[href="#playground/c"]',title:'Explore freely',body:'Playground is a separate space for trying your own programs without affecting exercise answers.'},
      {path:'#study',selector:'#accountMenu > summary',title:'You’re ready to code',body:'Your profile menu lets you change Appearance and replay this walkthrough anytime. Enjoy learning!'}
    ];
    if(courseId==='c')return full;
    // When new language courses are released, follow the selected course instead of forcing C.
    const course=languageCourses.find(c=>c.id===courseId);
    return [...full.slice(0,3),
      {path:'#language/'+courseId,selector:'#view .course-path',whole:true,title:'Explore '+course.name,body:'Follow the lessons and exercises in your selected course. Work through the topics in order and practise as you learn.'},
      {path:'#playground',selector:'#view .lounge-grid',whole:true,title:'Explore freely',body:'Use Playground to try your own code in any language with an available runner.'},
      full.at(-1)
    ];
  }
  function navigate(path) {
    if (location.hash !== path) {
      history.replaceState(null,'',path);
      route();
    }
  }
  function place() {
    frame = 0;
    if (!active || !card) return;
    const vw = document.documentElement.clientWidth, vh = window.innerHeight;
    const margin = 12, gap = 14;
    const r = target?.isConnected ? target.getBoundingClientRect() : null;
    const header=document.querySelector('#protectedLab > .header');
    const hr=header?.getBoundingClientRect();
    const headerVisible=hr && hr.bottom>0 && hr.top<vh;
    const inHeader=Boolean(header?.contains(target));
    // Keep the spotlight and its outer glow clear of the navigation divider.
    const topLimit=headerVisible?(inHeader?Math.max(8,hr.top+8):Math.max(8,hr.bottom+10)):8;
    const bottomLimit=headerVisible&&inHeader?Math.min(vh-8,hr.bottom-8):vh-8;
    const candidate = r && r.width>0 && r.height>0 ? {
      left:Math.max(8,r.left-6),top:Math.max(topLimit,r.top-6),
      right:Math.min(vw-8,r.right+6),bottom:Math.min(bottomLimit,r.bottom+6)
    }:null;
    const rect=candidate&&candidate.right>candidate.left&&candidate.bottom>candidate.top?candidate:null;
    halo.hidden=!rect;
    layer.classList.toggle('tour-no-spotlight',!rect);
    if (rect) Object.assign(halo.style,{left:rect.left+'px',top:rect.top+'px',width:Math.max(0,rect.right-rect.left)+'px',height:Math.max(0,rect.bottom-rect.top)+'px'});
    const w = card.offsetWidth, h = card.offsetHeight;
    let top = Math.max(margin,(vh-h)/2), left = Math.max(margin,(vw-w)/2);
    if (rect && steps[index]?.whole) {
      left=Math.max(margin,vw-w-margin);
      top=Math.max(margin,vh-h-margin);
    } else if (rect) {
      const center = (rect.left+rect.right)/2;
      left = Math.max(margin,Math.min(vw-w-margin,center-w/2));
      if(rect.bottom+gap+h<=vh-margin) top=rect.bottom+gap;
      else if(rect.top-gap-h>=margin) top=rect.top-gap-h;
      else if(rect.right+gap+w<=vw-margin){left=rect.right+gap;top=Math.max(margin,Math.min(vh-h-margin,rect.top));}
      else if(rect.left-gap-w>=margin){left=rect.left-gap-w;top=Math.max(margin,Math.min(vh-h-margin,rect.top));}
      else top=rect.top > vh/2 ? margin : Math.max(margin,vh-h-margin);
    }
    Object.assign(card.style,{top:Math.max(margin,Math.min(vh-h-margin,top))+'px',left:Math.max(margin,Math.min(vw-w-margin,left))+'px'});
  }
  function schedulePlace() { if(active && !frame) frame=requestAnimationFrame(place); }
  function display() {
    if(!active)return;
    const step = steps[index];
    navigate(step.path);
    if(step.prepare) {
      const toggle = document.getElementById('lessonPracticeToggle');
      if(toggle?.getAttribute('aria-expanded')==='false') toggle.click();
    }
    target=step.selector?document.querySelector(step.selector):null;
    layer.classList.toggle('tour-language-choice',Boolean(step.choice));
    card.setAttribute('aria-modal',String(!step.choice));
    target?.scrollIntoView({block:step.whole?'start':'center',inline:'nearest',behavior:'instant'});
    card.querySelector('[data-tour-count]').textContent='STEP '+(index+1)+' OF '+steps.length;
    card.querySelector('h2').textContent=step.title;
    card.querySelector('[data-tour-text]').textContent=step.body;
    card.querySelector('progress').max=steps.length;
    card.querySelector('progress').value=index+1;
    card.querySelector('[data-tour-prev]').disabled=index===0;
    const next=card.querySelector('[data-tour-next]');
    next.hidden=Boolean(step.choice);
    next.textContent=index===steps.length-1?'Done':(step.next||'Next →');
    place();schedulePlace();
    (step.choice?document.querySelector('#view .language-card-active a.language-open'):next)?.focus({preventScroll:true});
  }
  function end() {
    if(!active)return;
    active=false;
    cancelAnimationFrame(frame);frame=0;
    window.removeEventListener('resize',schedulePlace);
    document.removeEventListener('scroll',schedulePlace,true);
    document.removeEventListener('keydown',onKey,true);
    document.removeEventListener('click',onPick,true);
    window.removeEventListener('hashchange',onExternalNavigation);
    layer.remove();layer=card=halo=target=null;
    write(key,true);
    navigate(automaticRun&&selectedCourse?'#language/'+selectedCourse:origin||'#study');
    document.querySelector('#accountMenu > summary')?.focus({preventScroll:true});
  }
  function onPick(event) {
    if(!active||!steps[index]?.choice||card.contains(event.target))return;
    const link=event.target.closest?.('#view .language-card-active a.language-open[href]');
    const selected=link&&languageCourses.find(c=>c.available&&link.getAttribute('href')==='#language/'+c.id);
    event.preventDefault();event.stopImmediatePropagation();
    if(!selected){
      if(event.target.closest?.('#view .language-card'))card.querySelector('[data-tour-text]').textContent='That course is planned. Choose an available course to continue the tutorial.';
      return;
    }
    selectedCourse=selected.id;
    steps=listSteps(selected.id);
    index++;
    display();
  }
  function onExternalNavigation() { if(active) end(); }
  function onKey(e) {
    if(!active)return;
    if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();end();return;}
    if(e.key==='Tab'){
      const options=[...(steps[index]?.choice?document.querySelectorAll('#view .language-card-active a.language-open[href]'):[]),...card.querySelectorAll('button:not(:disabled):not([hidden])')],pos=options.indexOf(document.activeElement);
      e.preventDefault();options[(pos<0?0:(pos+(e.shiftKey?-1:1)+options.length)%options.length)].focus();
    }
  }
  function start({automatic=false}={}) {
    if(active || document.querySelector('dialog[open]') || (automatic && read(key,false)))return false;
    origin=location.hash || '#study';steps=listSteps();index=0;selectedCourse=null;automaticRun=automatic;active=true;
    document.getElementById('accountMenu').open=false;
    layer=document.createElement('div');layer.className='codezario-tour';
    layer.innerHTML='<div class="tour-blocker" aria-hidden="true"></div><div class="tour-halo" aria-hidden="true"></div><section class="tour-card" role="dialog" aria-modal="true" aria-labelledby="codezarioTourTitle" aria-describedby="codezarioTourText"><header><span data-tour-count></span><button type="button" class="tour-skip quiet small" data-tour-skip>Skip tour</button></header><progress aria-label="Tutorial progress"></progress><h2 id="codezarioTourTitle"></h2><p id="codezarioTourText" data-tour-text></p><footer><button type="button" class="quiet" data-tour-prev>← Back</button><button type="button" class="primary" data-tour-next>Next →</button></footer></section>';
    document.body.append(layer);card=layer.querySelector('.tour-card');halo=layer.querySelector('.tour-halo');
    card.querySelector('[data-tour-skip]').onclick=end;
    card.querySelector('[data-tour-prev]').onclick=()=>{if(index>0){index--;display();}};
    card.querySelector('[data-tour-next]').onclick=()=>{if(steps[index]?.choice)return;if(index===steps.length-1)end();else{index++;display();}};
    window.addEventListener('resize',schedulePlace);
    document.addEventListener('scroll',schedulePlace,true);
    document.addEventListener('keydown',onKey,true);
    document.addEventListener('click',onPick,true);
    window.addEventListener('hashchange',onExternalNavigation);
    display();return true;
  }
  window.CodeZarioTour={start,get active(){return active;}};
})();