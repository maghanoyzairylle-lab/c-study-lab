/* First-time and replayable walkthrough. Navigate real views without changing their saved destinations. */
'use strict';
(() => {
  const key = 'codezario.tour.v1';
  let active = false, index = 0, origin = '', layer, card, halo, target = null, frame = 0, steps = [], selectedCourse = null, automaticRun = false;
  let catalogSnapshot=null, preparing=false;
  function listSteps(courseId='c') {
    const intro=courseLessonOrder[0], practiceLesson=courseLessonOrder[1];
    const introPath='#lesson/'+intro, lessonPath='#lesson/'+practiceLesson;
    const sample=lessonExerciseItems(practiceLesson)[0];
    const lessonExercise=lessonExerciseHref(sample,practiceLesson);
    const catalogExercise='#exercise/'+sample.id;
    const battlePath='#battle/'+sample.id;
    const coursePath='#language/c', libraryPath='#language/c/exercises', playgroundPath='#playground/c';
    const courseTab=(href)=>'#view .c-course-tabs a[href="'+href+'"]';
    const lessonLink=(i)=>'#view .stage-topics a[href="#lesson/'+i+'"]';
    const result=(name)=>'#view [data-result="'+name+'"]';
    const full=[
      {path:'#study',selector:null,next:'Start tour →',title:'Welcome to CodeZario',body:'CodeZario helps students learn programming from the ground up. Explore guided lessons, practise writing real code, and build confidence one step at a time.'},
      {path:'#study',selector:'#studyLink',title:'Study area',body:'This is your learning hub. Choose a language, read its lessons, and keep track of your exercise progress.'},
      {path:'#study',selector:'#view > .catalog.lounge',whole:true,choice:true,title:'Choose a language',body:'Click Open course on any language marked Available now. Courses marked Planned are not ready yet. Your tour will continue in the language you choose.'},
      {path:coursePath,selector:null,title:'Welcome to the C course',body:'C is a language that teaches you how programs work, including logic, memory and problem-solving. Here you can study the basics, practise exercises, experiment with code and challenge yourself.'},
      {path:coursePath,selector:courseTab(coursePath),title:'Lesson',body:'The Lesson tab is your step-by-step learning path. It explains C in order, starting with no coding experience and building toward advanced concepts.'},
      {path:coursePath,selector:courseTab(libraryPath),title:'Lesson exercises',body:'Find all the coding exercises in one library. Practise the concepts from lessons, select a difficulty, and check your answers.'},
      {path:coursePath,selector:courseTab('#battle'),title:'C Battle Royal',body:'Challenge yourself with randomly selected exercises. It’s a useful way to review what you know without choosing every question yourself.'},
      {path:coursePath,selector:courseTab(playgroundPath),title:'C Playground',body:'Experiment with your own C programs in a separate workspace. Try ideas and run code freely without changing your exercise answers.'},
      {path:coursePath,selector:'#view .stage-list',whole:true,title:'Follow the learning path',body:'The numbered lessons are grouped into sections, beginning with programming foundations. Work through them in order so each new topic builds on what you already understand.'},
      {path:coursePath,selector:lessonLink(intro),click:lessonLink(intro),title:'Start Lesson 1',body:'Click Introduction to C programming. This lesson explains what C is before you start writing your first program.'},
      {path:introPath,selector:'#view .lesson-focus .lounge-heading',whole:true,title:'Read the lesson introduction',body:'The lesson title and overview explain what you are about to learn. Take your time; no coding knowledge is expected in Lesson 1.'},
      {path:introPath,selector:'#view .lesson-goals',whole:true,title:'What you will learn',body:'These learning goals tell you what you should understand by the end of this lesson.'},
      {path:introPath,selector:'#view .lesson-contents',title:'In this lesson',body:'Use this list to jump straight to a topic. You can return to any part of the lesson while you study.',allow:'#view [data-lesson-jump]'},
      {path:introPath,selector:'#view .lesson-reading-body',whole:true,title:'Read each topic',body:'Every section explains a concept in plain language. Read the explanations and examples at your own pace. Keep going when you feel ready.',allow:'#view [data-lesson-jump],#view [data-copy-lesson-code]'},
      {path:introPath,selector:'#view .lesson-backbar a',click:'#view .lesson-backbar a',title:'Return to the course',body:'Click the C course button to return to the numbered lessons.'},
      {path:coursePath,selector:lessonLink(practiceLesson),click:lessonLink(practiceLesson),title:'Start Lesson 2',body:'Now click Get started: your first C program. You will learn how to write and run an actual program.'},
      {path:lessonPath,selector:'#lessonPracticeToggle',click:'#lessonPracticeToggle',title:'Open Practice',body:'Click Practice to open a coding editor next to the lesson. You can experiment without affecting any graded exercise.'},
      {path:lessonPath,selector:'#scratchPane',prepare:true,whole:true,title:'Try the code yourself',body:'Copy an example from the lesson and paste it into the editor, or type your own program. Your practice draft is separate from your exercise answers.',allow:'#scratchEditor,[data-copy-lesson-code],#scratchRun'},
      {path:lessonPath,selector:'#scratchRun',prepare:true,title:'Run your practice code',body:'Click Run code to open the terminal and try your program. Type any input it asks for, then close the terminal. You can continue when you are ready.',allow:'#scratchEditor,#scratchRun,[data-copy-lesson-code]'},
      {path:lessonPath,selector:'#scratchOutput',prepare:true,title:'Read the output',body:'Here you can see what your program printed. Compare it with the example, make a change, and run it again if you want.',allow:'#scratchEditor,#scratchRun,[data-copy-lesson-code]'},
      {path:lessonPath+'/practice',selector:'#view .lesson-matched',whole:true,title:'Try it yourself',body:'These exercises match this lesson. Solve them to reinforce what you just learned; completed problems will be marked so you can track your progress.'},
      {path:lessonPath+'/practice',selector:'#view .lesson-matched-list a[href="'+lessonExercise+'"]',click:'#view .lesson-matched-list a[href="'+lessonExercise+'"]',title:'Open a lesson exercise',body:'Click the first exercise to see its instructions, code editor and tests.'},
      {path:lessonExercise,selector:'#detailsPane',whole:true,title:'Read the question',body:'Read what your program must do, the input it should accept, and its expected output. Use the examples to understand the task before writing your solution.'},
      {path:lessonExercise,selector:'#codePane',whole:true,title:'Write your solution',body:'Your answer goes in this editor. Code is saved as a draft while you work. Run code lets you test the program with your own input.'},
      {path:lessonExercise,selector:'#check',allow:'#check,#editor',title:'Check code',body:'Check code runs the exercise’s test cases. Read the results to understand which cases passed and what needs fixing.'},
      {path:lessonExercise,selector:'#finish',title:'Finish lesson practice',body:'When you are done, Finish practice saves your work and takes you back to the lesson. Passing every required test earns a Completed badge.'},
      {path:lessonPath+'/practice',selector:'#view .lesson-matched',whole:true,title:'Continue your lesson',body:'Return here to find your next related exercise. You can also go back to the course and continue learning in order.'},
      {path:coursePath,selector:courseTab(libraryPath),click:courseTab(libraryPath),title:'Open the exercise library',body:'Click Lesson exercises to explore every C exercise by topic and difficulty, including exercises outside the current lesson.'},
      {path:libraryPath,selector:'#view .unified-catalog',whole:true,catalog:true,title:'Browse the exercise library',body:'This is the complete practice library. Pick problems from Beginner, Easy, Medium or Hard, and see your completion progress.'},
      {path:libraryPath,selector:'#view .cz-select[data-select-id="topicFilter"]',allow:'#view .cz-select[data-select-id="topicFilter"],#search',title:'All topics',body:'Filter exercises by what you want to practise, from the first programming topics to advanced concepts. You can also search for a specific exercise.'},
      {path:libraryPath,selector:'#addProblem',allow:'#addProblem',title:'Create an exercise',body:'Create your own coding challenge with a question, difficulty, sample inputs and expected outputs. It stays in your personal exercise library.'},
      {path:libraryPath,selector:'#view #moduleList a[href="'+catalogExercise+'"]',click:'#view #moduleList a[href="'+catalogExercise+'"]',title:'Choose a coding challenge',body:'Click this exercise to open it from the library. You can pick any exercise here when you are practising on your own.',catalog:true},
      {path:catalogExercise,selector:'#workspaceSidebarToggle',allow:'#workspaceSidebarToggle,#closeWorkspaceSidebar,#sidebarSearch,.sidebar-group-toggle',title:'Show exercises',body:'Show exercises opens a sidebar with the difficulty groups and exercise search. Choose another exercise whenever you want to switch.'},
      {path:catalogExercise,selector:'#addFile',allow:'#addFile',title:'New tab',body:'Create another C source or header file. You can keep different drafts in separate tabs and run the selected C program.'},
      {path:catalogExercise,selector:'#settings',allow:'#settings',title:'Editor settings',body:'Adjust font size, indent width, editor colors and line wrapping to make coding comfortable for you.'},
      {path:catalogExercise,selector:'#download',allow:'#download',title:'Download',body:'Save the active code file to your computer. CodeZario will ask you to confirm before starting the download.'},
      {path:catalogExercise,selector:'#tab-playground',allow:'#tab-playground,#scratchClose,#scratchEditor,#scratchRun',title:'Scratch Playground',body:'Open a separate editor to work out an idea or test code without replacing your answer. You can transfer your scratch code into the answer only if you choose to.'},
      {path:catalogExercise,selector:'#run',allow:'#run,#editor',title:'Run code',body:'Run checks whether your program compiles and lets you interact with it in the console. Use it to try your own inputs before checking the exercise.'},
      {path:catalogExercise,selector:result('tests'),result:'tests',title:'Tests',body:'Each test compares what your program prints with the expected output. Use the details to find mismatches. Some exercises also require a particular C technique.'},
      {path:catalogExercise,selector:result('console'),result:'console',title:'Console',body:'The Console shows your latest program output. When a program asks for input, enter it in the terminal.'},
      {path:catalogExercise,selector:result('history'),result:'history',title:'History',body:'Review previous runs and checks, including their results and code snapshots.'},
      {path:catalogExercise,selector:result('help'),result:'help',title:'Help',body:'Reveal a hint if you’re stuck. Worked solutions are available for studying, but try solving the problem yourself first.'},
      {path:catalogExercise,selector:'#resetLayout',allow:'#resetLayout',title:'Reset layout',body:'Restore the workspace to its original panel arrangement if you have resized the editor, question or results.'},
      {path:catalogExercise,selector:'#finish',title:'Finish practice',body:'Finish practice returns to Lesson exercises in Study area. Your saved drafts and run history stay available.'},
      {path:libraryPath,selector:courseTab('#battle'),click:courseTab('#battle'),title:'Enter C Battle Royal',body:'Click C Battle Royal to practise random questions. It helps you review your skills without selecting each exercise yourself.'},
      {path:battlePath,selector:'#view .battle-title',title:'Random challenges',body:'Battle Royal gives you a coding exercise with the same editor and test tools. It’s great for revising topics you have already learned.'},
      {path:battlePath,selector:'#battleNext',title:'Next challenge',body:'Select Next to move to another random exercise. You can skip a challenge or return to it later without losing your draft.'},
      {path:battlePath,selector:'#finish',title:'Finish Battle Royal practice',body:'Finish practice returns to Study area. Your results and drafts are kept, even if you are not ready to solve the next challenge.'},
      {path:coursePath,selector:courseTab(playgroundPath),click:courseTab(playgroundPath),title:'Enter C Playground',body:'Click C Playground to open a blank coding workspace without a required question or graded test.'},
      {path:playgroundPath,selector:'#codePane',whole:true,title:'Your own coding space',body:'Write any C program here. Playground is separate from your exercise answers, so you can experiment freely.'},
      {path:playgroundPath,selector:'#addFile',allow:'#addFile',title:'Add a file',body:'Use the plus button to create another source or header file. Select a file tab to switch what you are editing.'},
      {path:playgroundPath,selector:'#settings',allow:'#settings',title:'Playground settings',body:'Customize the editor’s font, indentation, colors and wrapping just as you can in the exercise workspace.'},
      {path:playgroundPath,selector:'#download',allow:'#download',title:'Save your code',body:'Download your selected source file whenever you want to keep a copy. Confirm the filename in the dialog before downloading.'},
      {path:playgroundPath,selector:'#run',allow:'#run,#editor',title:'Run a program',body:'Run code compiles and executes your program. Try different code and inputs at your own pace.'},
      {path:playgroundPath,selector:result('console'),result:'console',title:'Playground console',body:'View what your program printed and reopen the terminal when you need to interact with it.'},
      {path:playgroundPath,selector:result('history'),result:'history',title:'Playground history',body:'Review earlier runs and their code snapshots. Your experiments are saved separately from your exercise progress.'},
      {path:playgroundPath,selector:'#resetLayout',allow:'#resetLayout',title:'Reset the Playground',body:'Reset layout restores panel sizes without deleting your code or previous runs.'},
      {path:'#study',selector:'#accountMenu > summary',title:'You’re ready to code',body:'Your profile menu lets you change Appearance and replay the website tutorial anytime. You can now choose what you want to study, at your own pace.'}
    ];
    if(courseId==='c')return full;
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
    preparing=true;
    navigate(step.path);
    if(step.catalog){
      Object.assign(catalog,{track:'all',query:'',topic:'all',filter:'all',scroll:0,expanded:new Set(difficulties)});
      initializeUnifiedExercises('');
      renderModules();
      document.querySelector('#search').value='';
      document.querySelector('#topicFilter').value='all';
      document.querySelector('#topicFilter').codeZarioSync?.();
      document.querySelector('#filter').value='all';
      document.querySelector('#filter').codeZarioSync?.();
    }
    if(step.result)document.querySelector('#view [data-result="'+step.result+'"]')?.click();
    if(step.prepare) {
      const toggle = document.getElementById('lessonPracticeToggle');
      if(toggle?.getAttribute('aria-expanded')==='false') toggle.click();
    }
    preparing=false;
    target=step.selector?document.querySelector(step.selector):null;
    const interactive=Boolean(step.choice||step.click||step.allow);
    layer.classList.toggle('tour-language-choice',interactive);
    card.setAttribute('aria-modal',String(!interactive));
    target?.scrollIntoView({block:step.whole?'start':'center',inline:'nearest',behavior:'instant'});
    card.querySelector('[data-tour-count]').textContent='STEP '+(index+1)+' OF '+steps.length;
    card.querySelector('h2').textContent=step.title;
    card.querySelector('[data-tour-text]').textContent=step.body;
    card.querySelector('progress').max=steps.length;
    card.querySelector('progress').value=index+1;
    card.querySelector('[data-tour-prev]').disabled=index===0;
    const next=card.querySelector('[data-tour-next]');
    next.hidden=Boolean(step.choice||step.click);
    next.textContent=index===steps.length-1?'Done':(step.next||'Next →');
    place();schedulePlace();
    (step.choice?document.querySelector('#view .language-card-active a.language-open'):step.click?document.querySelector(step.click):next)?.focus({preventScroll:true});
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
    if(catalogSnapshot){Object.assign(catalog,catalogSnapshot);catalogSnapshot=null;}
    navigate(automaticRun&&selectedCourse?'#language/'+selectedCourse:origin||'#study');
    document.querySelector('#accountMenu > summary')?.focus({preventScroll:true});
  }
  function onPick(event) {
    if(!active||preparing||card.contains(event.target)||document.querySelector('dialog[open]'))return;
    const step=steps[index];
    if(step.choice){
      const link=event.target.closest?.('#view .language-card-active a.language-open[href]');
      const selected=link&&languageCourses.find(c=>c.available&&link.getAttribute('href')==='#language/'+c.id);
      event.preventDefault();event.stopImmediatePropagation();
      if(!selected){
        if(event.target.closest?.('#view .language-card'))card.querySelector('[data-tour-text]').textContent='That course is planned. Choose an available course to continue the tutorial.';
        return;
      }
      selectedCourse=selected.id;steps=listSteps(selected.id);index++;display();return;
    }
    if(step.click){
      const clicked=event.target.closest?.(step.click);
      event.preventDefault();event.stopImmediatePropagation();
      if(clicked){index++;display();}
      return;
    }
    if(step.allow){
      if(event.target.closest?.(step.allow))return;
      event.preventDefault();event.stopImmediatePropagation();
    }
  }
  function onExternalNavigation() { if(active) end(); }
  function onKey(e) {
    if(!active||document.querySelector('dialog[open]'))return;
    if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();end();return;}
    if(e.key==='Tab'){
      const step=steps[index];
      if(step.allow&&document.activeElement?.closest('#scratchEditor'))return;
      const controls=step.choice?'#view .language-card-active a.language-open[href]':step.click||step.allow||null;
      const options=[...(controls?Array.from(document.querySelectorAll(controls)).filter(n=>n.matches('a,button,input,textarea,[tabindex]')):[]),...card.querySelectorAll('button:not(:disabled):not([hidden])')],pos=options.indexOf(document.activeElement);
      e.preventDefault();options[(pos<0?0:(pos+(e.shiftKey?-1:1)+options.length)%options.length)].focus();
    }
  }
  function start({automatic=false}={}) {
    if(active || document.querySelector('dialog[open]') || (automatic && read(key,false)))return false;
    origin=location.hash || '#study';steps=listSteps();index=0;selectedCourse=null;automaticRun=automatic;catalogSnapshot={...catalog,expanded:new Set(catalog.expanded)};active=true;
    document.getElementById('accountMenu').open=false;
    layer=document.createElement('div');layer.className='codezario-tour';
    layer.innerHTML='<div class="tour-blocker" aria-hidden="true"></div><div class="tour-halo" aria-hidden="true"></div><section class="tour-card" role="dialog" aria-modal="true" aria-labelledby="codezarioTourTitle" aria-describedby="codezarioTourText"><header><span data-tour-count></span><button type="button" class="tour-skip quiet small" data-tour-skip>Skip tour</button></header><progress aria-label="Tutorial progress"></progress><h2 id="codezarioTourTitle"></h2><p id="codezarioTourText" data-tour-text></p><footer><button type="button" class="quiet" data-tour-prev>← Back</button><button type="button" class="primary" data-tour-next>Next →</button></footer></section>';
    document.body.append(layer);card=layer.querySelector('.tour-card');halo=layer.querySelector('.tour-halo');
    card.querySelector('[data-tour-skip]').onclick=end;
    card.querySelector('[data-tour-prev]').onclick=()=>{if(index>0){index--;display();}};
    card.querySelector('[data-tour-next]').onclick=()=>{if(steps[index]?.choice||steps[index]?.click)return;if(index===steps.length-1)end();else{index++;display();}};
    window.addEventListener('resize',schedulePlace);
    document.addEventListener('scroll',schedulePlace,true);
    document.addEventListener('keydown',onKey,true);
    document.addEventListener('click',onPick,true);
    window.addEventListener('hashchange',onExternalNavigation);
    display();return true;
  }
  window.CodeZarioTour={start,get active(){return active;}};
})();