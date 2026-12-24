/* First-time and replayable walkthrough. Navigate real views without changing their saved destinations. */
'use strict';
(() => {
  let active = false, index = 0, origin = '', layer, card, halo, target = null, frame = 0, steps = [];
  let mode = null, pendingAction = null, dockedPanel = null, opener = null, guideCollapsed = false;
  const pauseKey='codezario.tour.paused.v1';
  const demoNotice = 'Demo code and check results are temporary. Only work in your own workspace updates saved drafts and progress.';
  const demoExample = '#lesson-topic-2 .lesson-example code';
  const pasteHelp = 'Touch and hold inside the editor and choose **Paste**, or use your keyboard’s paste shortcut.';
  const editorHelp = 'Press F6 or Escape in the editor to return to tutorial controls.';
  const editors = '#editor,#scratchEditor,.solution-code';
  const focusable = 'a[href],button,input,select,textarea,summary,[contenteditable="true"],[tabindex]';
  let dockedLanguage=null;
  let catalogSnapshot=null, preparing=false, tutorialDraft=null, tracker=null, copyTarget=null, menuOpen=false, sidebarShowing=null, dockedSidebar=null, sidebarMaxHeight='';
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
    const full=[
      {path:'#study',selector:null,next:'Start tour →',title:"Welcome to CodeZario",body:"Explore lessons, editors, and small challenges at your own pace. No coding experience is needed. Practise suggested actions or skip one deliberately. Open the step menu to find a chapter or pause the tour. "+demoNotice},
      {path:'#study',selector:'#studyLink',title:"Study area",body:"This is where you learn. Pick a language, read its lessons, and see which exercises you have finished."},
      {path:'#study',selector:'#view > .catalog.lounge .lounge-grid',whole:true,choice:true,title:"Choose a language",body:"Select **Choose C** on the course marked Available now. Other languages are planned. You choose where to start."},
      {path:coursePath,selector:null,title:"Welcome to the C course",body:"C is a language for giving the computer instructions. Here you can learn one small idea at a time, try programs, and practise solving problems."},
      {path:coursePath,selector:courseTab(coursePath),title:"Lesson",body:"Start here if you are new. The lessons explain each idea in order, from your first line of code to harder programs."},
      {path:coursePath,selector:courseTab(libraryPath),title:"Lesson exercises",body:"Here are the coding questions for every lesson. Pick a question, write your answer, and check whether it works."},
      {path:coursePath,selector:courseTab('#battle'),title:"C Battle Royal",body:"Practise with questions chosen at random. It helps you remember what you learned without knowing which question is next."},
      {path:coursePath,selector:courseTab(playgroundPath),title:"C Playground",body:"Try your own ideas here. You can write and run any C program without changing your exercise answers."},
      {path:coursePath,selector:'#view .stage-list',whole:true,title:"Follow the learning path",body:"Start with Lesson 1 and work down the list. Each lesson builds on the one before it. You can return to any lesson when you need help."},
      {path:coursePath,selector:lessonLink(intro),click:lessonLink(intro),title:"Start Lesson 1",body:"Select the highlighted **Lesson 1: Introduction to C programming** row. Learn what a program is and why people use C before writing code."},
      {path:introPath,selector:'#view .lesson-focus .lounge-heading',whole:true,title:"Read the lesson introduction",body:"This tells you what the lesson is about. You do not need to know any programming yet."},
      {path:introPath,selector:'#view .lesson-goals',whole:true,title:"What you will learn",body:"These are the things you should understand after reading the lesson. Read them before starting."},
      {path:introPath,selector:'#view .lesson-contents',title:"In this lesson",body:"This list shows the topics inside the lesson. Click one to jump right to it.",allow:'#view [data-lesson-jump]'},
      {path:introPath,selector:'#view .lesson-reading-body',whole:true,title:"Read each topic",body:"Read these small sections in order. Look at the examples. Take as much time as you need before moving on.",allow:'#view [data-lesson-jump],#view [data-copy-lesson-code]'},
      {path:introPath,selector:'#view .lesson-next-prev a[href="'+lessonPath+'"]',click:'#view .lesson-next-prev a[href="'+lessonPath+'"]',title:"Continue to Lesson 2",body:"You're ready to see your first program. Click **Next: Lesson 2** at the bottom of the lesson."},
      {path:lessonPath,selector:'#lessonPracticeToggle',click:'#lessonPracticeToggle',opensPractice:true,title:"Open Practice",body:"Select **Practice** to open the editor beside the lesson. On a phone it opens below the lesson. Try a small C program to see how your instructions become output."},
      {path:lessonPath,selector:'#lesson-topic-2 .lesson-line-guide',prepare:true,whole:true,title:'Understand your first program',body:'Before writing code, read what each line does. The **header** lets us print, **main** is where the program starts, and **printf** shows a message. The line guide explains the other symbols too.\n\nThe goal is to see how your words turn into something the computer can do. Take your time.'},
      {path:lessonPath,selector:'#lesson-topic-2 .lesson-example',prepare:true,extra:'#lesson-topic-2 [data-copy-lesson-code]',title:'Read the first example',body:'This example displays the words **CodeZario ready!**. Look at the complete program. Read the program now. Scroll within the lesson if needed. Select **Next** to type, paste, or load the example in Practice. Typing it yourself helps you remember the symbols.',allow:'#lesson-topic-2 [data-copy-lesson-code]'},
      {path:lessonPath,selector:'#scratchEditor',prepare:true,title:'Write your first program',loadExample:'lesson',reference:'first',optionalAction:'write',body:'Type the program from **Example to type** below, or select **Use example** to load it. If you copied it, paste into the editor. '+pasteHelp+' Keep only one main function.',allow:'#scratchEditor,[data-copy-lesson-code],#scratchRun,#scratchInput,#scratchSend,#scratchStop'},
      {path:lessonPath,selector:'#scratchRun',prepare:true,title:'Run your practice code',optionalAction:'practice-run',body:'Select **Run code** to turn your instructions into a running program. Wait for the result below the editor. No extra window opens. If you prefer to read only, select **Skip action**.',allow:'#scratchEditor,#scratchRun,#scratchInput,#scratchSend,#scratchStop,[data-copy-lesson-code]'},
      {path:lessonPath,selector:'#scratchNotes',prepare:true,title:'Read the output',body:'If you ran the first example, look for **CodeZario ready!**. If you skipped running, no result will appear yet; you can select Run code here. **Program exited: 0** means it finished normally. If a program asks for a number or word, type it in the **input box** below and press Enter. Compare the result with the example. Drag the small handle above the output upward for more room. **Reset layout** restores the original size without changing your code.',allow:'#scratchEditor,#scratchRun,#scratchInput,#scratchSend,#scratchStop,#lessonPracticeReset,.lesson-resize-grip,[data-copy-lesson-code]'},
      {path:lessonPath,selector:'#scratchAddFile',prepare:true,click:'#scratchAddFile',newTab:true,title:'Create a New tab in Practice',body:'Click **New tab** and name it second.c. A new empty file lets you try another program without losing your first one. Confirm the name to continue.'},
      {path:lessonPath,selector:'#lesson-topic-4 .lesson-example',prepare:true,ensureSecond:true,extra:'#lesson-topic-4 [data-copy-lesson-code]',title:'Try a different example',body:'This example prints two messages, one on each line. Look at the **\\n** in both print instructions. It moves the next message to a new line. Read the example now, or scroll to its Copy code button if you prefer. Select **Next** to type, paste or load the example in your new tab.',allow:'#lesson-topic-4 [data-copy-lesson-code]'},
      {path:lessonPath,selector:'#scratchEditor',prepare:true,ensureSecond:true,title:'Write and change your second program',loadExample:'lesson-second',reference:'second',optionalAction:'write',body:'Type from **Example to type** below in this new tab, load it with **Use example**, or paste if you copied it. '+pasteHelp+' Then change the words inside the quotation marks to your own message. You are learning how to make the program do something different.',allow:'#scratchEditor,#scratchFileTabs,#scratchRun,#scratchInput,#scratchSend,#scratchStop,[data-copy-lesson-code]'},
      {path:lessonPath,selector:'#scratchRun',prepare:true,ensureSecond:true,title:'Run your new tab',optionalAction:'practice-run',body:'Select **Run code** and wait for the two lines in Practice output. Click the first file tab to see that your original program is still there. You can keep both programs. Only the selected file runs. Select **Skip action** to continue without running.',allow:'#scratchEditor,#scratchFileTabs,#scratchRun,#scratchInput,#scratchSend,#scratchStop'},
      {path:lessonPath+'/practice',selector:'#view .lesson-matched',whole:true,title:"Try it yourself",body:"These questions are about the lesson you just learned. Try them one at a time. A Completed badge shows the ones you passed."},
      {path:lessonPath+'/practice',selector:'#view .lesson-matched-list a[href="'+lessonExercise+'"]',click:'#view .lesson-matched-list a[href="'+lessonExercise+'"]',title:"Open a lesson exercise",body:"Click the first exercise. You will see a question, a place to write code and a set of tests."},
      {path:lessonExercise,selector:'#detailsPane',whole:true,title:"Read the question",body:"**Question:** what to do.\n**Input:** what the program receives.\n**Output:** what it should print.\nScroll inside the highlighted question panel to see the output instructions and sample runs. Read them before writing your answer."},
      {path:lessonExercise,selector:'#codePane',whole:true,title:'Write your solution',reference:'first',optionalAction:'write',body:'The question asks for Hello, C! Use the first practice program as a reference: find the message in the print instruction and change it to the words in the question. Try typing your own answer. This draft is temporary.',allow:'#editor'},
      {path:lessonExercise,selector:'#run',allow:'#run,#editor',optionalAction:'terminal-run',title:'Run code in a lesson exercise',body:'Select **Run code** to try your program yourself. The terminal shows what it prints. If it asks for input, type a value and press Enter. Close the terminal when done. Running code lets you try your own examples; it does not check every test. Select **Skip action** if you only want to explore the next tool.'},
      {path:lessonExercise,selector:'#check',allow:'#check,#editor',optionalAction:'check',title:'Check code',body:'Select **Check code** to run all the exercise’s tests. This compares your result with the correct answers. Passed means a test worked. If a test fails, compare the outputs and fix your code. Select **Skip action** to continue without checking.'},
      {path:lessonExercise,selector:'#finish',title:"Finish lesson practice",body:"In normal practice, **Finish practice** returns you to the exercises for this lesson. Passing all required tests earns a Completed badge. Select **Next** in the tutorial to return to the lesson’s exercise list."},
      {path:lessonPath+'/practice',selector:'#view .lesson-matched',whole:true,title:"Continue your lesson",body:"Your related exercise list is here. Pick another question to practise the same idea or continue the next lesson."},
      {path:lessonPath+'/practice',selector:null,title:"Next: the complete exercise library",body:"You have seen exercises linked to a lesson. There is also a library with every C question. Let's look at it next."},
      {path:lessonPath+'/practice',selector:'#view .lesson-backbar a',click:'#view .lesson-backbar a',title:"Return to the C course",body:"Click **C course** at the top to return to the course menu."},
      {path:coursePath,selector:courseTab(libraryPath),click:courseTab(libraryPath),title:"Open the exercise library",body:"Click **Lesson exercises** to see all C questions, not just the ones in your current lesson."},
      {path:libraryPath,selector:'#view .unified-catalog',whole:true,catalog:true,title:"Browse the exercise library",body:"Questions are sorted into Beginner, Easy, Medium and Hard. You can see which ones you have completed."},
      {path:libraryPath,selector:'#view .catalog-tools',allow:'#view .cz-select[data-select-id="topicFilter"],#search',title:"All topics and search",body:"Choose the topic you want to practise, like loops or arrays. Or type a question's name in the search box."},
      {path:libraryPath,selector:'#addProblem',allow:'#addProblem',title:"Create an exercise",body:"Make your own question. Add what the program must do, a difficulty, and inputs with the correct outputs. You can try the form with a temporary exercise during the tutorial."},
      {path:libraryPath,selector:'#view #moduleList .item-row:has(a[href="'+catalogExercise+'"])',click:'#view #moduleList a[href="'+catalogExercise+'"]',clickArea:true,title:"Choose a coding challenge",body:"This row shows the exercise name, its progress and the number of tests passed. Click it to open the question. When studying alone, you can choose any exercise in the library.",catalog:true},
      {path:catalogExercise,selector:null,title:"Welcome to the exercise workspace",body:"This looks like the lesson exercise. You have a question, an editor, and results. Because you came from the whole library, you can choose a different question here."},
      {path:catalogExercise,selector:'#workspaceSidebarToggle',sidebarPreview:true,allow:'#workspaceSidebarToggle,#closeWorkspaceSidebar,#sidebarSearch,.sidebar-group-toggle',title:"Show exercises",body:"Click **Show exercises** to open the list on the side. You can search or open a difficulty group. In normal practice, you can pick a different question here."},
      {path:catalogExercise,selector:'#addFile',allow:'#addFile',title:"New tab",body:"Open another file to try a different program without replacing the code in the first tab. Select the tab you want to edit and run."},
      {path:catalogExercise,selector:'#settings',allow:'#settings',title:"Editor settings",body:"Make the code easier to read. Change the text size, spaces used for indentation, editor color, or whether long lines wrap."},
      {path:catalogExercise,selector:'#download',allow:'#download',title:"Download",body:"Save the selected code file to your computer. Select **Download** to see the confirmation, or select **Next** to continue the tour."},
      {path:catalogExercise,selector:'#run',allow:'#run,#editor',optionalAction:'terminal-run',title:"Run code",body:"Select **Run code** to try the program. Hello, C! needs no input, so just look at its printed message. For a program that asks for input, type it in the terminal while it runs. Use **Check code** to test an answer against the question. You can skip this optional run."},
      {path:catalogExercise,selector:'#resultsPane',result:'tests',title:"How to read the Tests panel",body:"**Input:** what the test gives your program.\n**Your program output:** what your code actually prints.\n**Expected program output:** what the answer should look like.\n\nHello, C! has no input. Match the words and punctuation; a final newline is recommended but not required by the checker. **Ready** = not checked. **Passed** = correct. **Mismatch** = your output looks different. Scroll inside the Tests panel to see each sample and result. Check code runs all tests.",allow:'#resultsBody summary,[data-run-case]'},
      {path:catalogExercise,selector:'#resultsPane',result:'console',title:"Read the Console",body:"The Console shows what happened the last time your code ran. The terminal lets you type input when asked. **Program exited: 0** means the program ended normally, but it may still give a wrong answer.",allow:'#reopenTerminal'},
      {path:catalogExercise,selector:'#resultsPane',result:'console',title:"Understand compiler errors",body:"**Example error (not necessarily your current Console):** main.c:5:12: error: expected semicolon.\n\nThis means look at main.c, line 5, position 12. A semicolon is the ; symbol that ends an instruction. Read the first error and look at that line and the previous one. Fix the code, then run again. If the program runs but a test fails, compare its printed answer with the expected output.",allow:'#reopenTerminal'},
      {path:catalogExercise,selector:'#resultsPane',result:'history',title:"History",body:"Review past runs of your program. Open an entry to see what it printed and the code you used at the time.",allow:'#resultsBody [data-history]'},
      {path:catalogExercise,selector:'#resultsPane',result:'help',title:"Help",body:"Stuck? Help explains how to start, shows an example test and gives hints. Try the question yourself before opening the complete answer.",allow:'#resultsBody summary,#helpSolution'},
      {path:catalogExercise,selector:'#tab-playground',click:'#tab-playground',title:"Open Scratch Playground",body:"Click **Scratch Playground** to open a separate editor for trying an idea. It will not replace your exercise answer."},
      {path:catalogExercise,selector:'#scratchPane',prepareScratch:true,title:"Experiment safely",body:"Try a small program here. Create a new tab or click Run scratch. **Use in Code** moves the scratch code into your answer only if you confirm. Closing it keeps your scratch files.",allow:'#scratchEditor,#scratchAddFile,#scratchFileTabs,#scratchRun,#scratchTransfer'},

      {path:catalogExercise,selector:'#resetLayout',closeScratch:true,allow:'#resetLayout',title:"Reset layout",body:"If you changed the sizes of the panels, click Reset layout to put them back the way they started. It does not erase your code."},
      {path:catalogExercise,selector:'#finish',title:"Finish practice",body:"In normal practice, **Finish practice** returns you to Lesson exercises and keeps your draft and results. Select **Next** in the tutorial to return to the exercise library."},
      {path:libraryPath,selector:courseTab('#battle'),click:courseTab('#battle'),title:"Enter C Battle Royal",body:"Click **C Battle Royal** to get a random coding question. It helps you remember what you learned."},
      {path:battlePath,selector:null,title:"Welcome to C Battle Royal",body:"Battle Royal picks a random question for you. Read it, write your code and check it just like other exercises. There is no timer or opponent; it is a way to challenge yourself."},
      {path:battlePath,selector:'#battleNext',title:"Next challenge",body:"In Battle Royal, the highlighted **Next** button opens another random challenge. Select **Next** in the tutorial to continue the walkthrough."},
      {path:battlePath,selector:'#finish',title:"Finish Battle Royal practice",body:"In normal Battle Royal practice, **Finish practice** returns you to Lesson exercises. Select **Next** in the tutorial to return to the C course."},
      {path:coursePath,selector:courseTab(playgroundPath),click:courseTab(playgroundPath),title:"Enter C Playground",body:"Click **C Playground** to write a program of your own. There is no question or grade here."},
      {path:playgroundPath,selector:'#codePane',whole:true,title:"Your own coding space",body:"Try an idea in the editor. It is separate from your exercise answers. You can make mistakes and experiment freely."},
      {path:playgroundPath,selector:'#addFile',allow:'#addFile',title:"New tab",body:"Open another file to try a different program without replacing the code in the first tab. Select the tab you want to edit and run."},
      {path:playgroundPath,selector:'#settings',allow:'#settings',title:"Playground settings",body:"Change how your editor looks, like the text size, colors and spacing."},
      {path:playgroundPath,selector:'#download',allow:'#download',title:"Save your code",body:"Click Download if you want a copy of the selected file on your computer. Select **Download** to see the confirmation, or select **Next** to continue the tour."},
      {path:playgroundPath,selector:'#run',allow:'#run,#editor',optionalAction:'terminal-run',reference:'input',loadExample:'playground-input',title:"Run a program",body:"To try entering input, select **Load input example** (or type the example below). Select **Run code**, enter 18 when asked and press Enter. Look for Age: 18, then close the terminal. You will learn scanf in the input lesson; you do not need to understand every line yet. You can skip this optional run."},
      {path:playgroundPath,selector:'#resultsPane',result:'console',title:"Playground console",body:"Look here for the last program’s messages and its file. If the code changed, the Console marks its output as previous. Enter input only while the program is running; once it has finished, run it again to enter new input."},
      {path:playgroundPath,selector:'#resultsPane',result:'history',title:"Playground history",body:"See earlier runs and the code you used. These are separate from your lesson exercise results."},
      {path:playgroundPath,selector:'#resetLayout',allow:'#resetLayout',title:"Reset the Playground layout",body:"Reset layout puts the editor and output panels back to their original sizes. Your code stays saved."},
      {path:'#study',selector:'#accountMenu > summary',title:"Website tour complete",body:"The website tour is complete, not the C course. Your demo code and results are temporary. Choose a language, then select **Start Lesson 1** to begin your saved learning. Use **Website tutorial** in your profile or on Study area to return to any step."}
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
  function closeDemoSidebar(){
    document.querySelector('#workspaceSidebar:not([hidden]) #closeWorkspaceSidebar')?.click();
  }
  function clearSidebarDock(){
    if(dockedSidebar){dockedSidebar.style.maxHeight=sidebarMaxHeight;dockedSidebar=null;}
    layer?.classList.remove('tour-sidebar-dock');
  }
  function updateSidebarPreview(vw,bottom,margin,gap){
    const step=steps[index];
    const sidebar=step?.sidebarPreview?document.querySelector('#workspaceSidebar:not([hidden])'):null;
    if(!step?.sidebarPreview){sidebarShowing=null;clearSidebarDock();return null;}
    const showing=Boolean(sidebar);
    if(showing!==sidebarShowing){
      sidebarShowing=showing;
      setTourText(showing?'Here are the exercises. Open a difficulty group, or search for a question. You can scroll through the list while the tutorial stays out of the way. Click **Next** when you are ready.':step.body);
    }
    target=sidebar||document.querySelector('#workspaceSidebarToggle');
    if(!sidebar){clearSidebarDock();return null;}
    const r=sidebar.getBoundingClientRect();
    const normalWidth=Math.min(465,vw-28);
    const sideSpace=vw-r.right-gap-margin;
    if(sideSpace>=normalWidth){clearSidebarDock();return 'side';}
    // On narrow screens reserve a bottom strip for the card, rather than covering the exercise list.
    layer.classList.add('tour-sidebar-dock');
    if(dockedSidebar!==sidebar){clearSidebarDock();layer.classList.add('tour-sidebar-dock');dockedSidebar=sidebar;sidebarMaxHeight=sidebar.style.maxHeight;}
    const cardHeight=card.offsetHeight;
    const available=Math.max(96,bottom-cardHeight-margin-gap-Math.max(0,r.top));
    sidebar.style.maxHeight=Math.floor(available)+'px';
    return 'dock';
  }
  function clearLanguageDock(){
    if(dockedLanguage){dockedLanguage.classList.remove('tour-language-side');dockedLanguage.style.removeProperty('--tour-language-reserve');dockedLanguage=null;}
  }
  function clearPanelDock(){
    dockedPanel?.classList.remove('tour-panel-space');
    dockedPanel?.style.removeProperty('--tour-panel-height');
    if(dockedPanel)document.getElementById('view').style.removeProperty('--tour-scroll-room');
    dockedPanel=null;
    layer?.classList.remove('tour-panel-dock');
  }
  // A short, noninteractive pointer stays close to the real control, not the guide.
  // Choose an unobstructed side and keep the arrowhead outside the target.
  function paintPointer(haloRect,guideRect,vw,visibleTop,visibleBottom){
    const pointer=layer?.querySelector('.tour-pointer');
    if(!pointer)return;
    pointer.setAttribute('hidden','');
    if(!haloRect||!target?.isConnected||menuOpen)return;
    const step=steps[index];
    const precise=step.choice?document.querySelector('#view .language-card-active a.language-open'):step.clickArea&&step.click?document.querySelector(step.click):target;
    let r=precise?.getBoundingClientRect();
    // An exercise title's link can span a whole column. Point to its actual text.
    if(step.clickArea&&precise){
      const name=[...precise.childNodes].find(n=>n.nodeType===Node.TEXT_NODE&&n.textContent.trim());
      if(name){const range=document.createRange();range.selectNodeContents(name);const label=range.getBoundingClientRect();if(label.width&&label.height)r=label;}
    }
    // A precise control is used only if it is visible inside the current highlight.
    const inside=r&&r.width>0&&r.height>0&&r.left>=haloRect.left-2&&r.right<=haloRect.right+2&&r.top>=haloRect.top-2&&r.bottom<=haloRect.bottom+2;
    const box=inside?{left:r.left,right:r.right,top:r.top,bottom:r.bottom}:haloRect;
    const cx=(box.left+box.right)/2,cy=(box.top+box.bottom)/2;
    const gx=(guideRect.left+guideRect.right)/2,gy=(guideRect.top+guideRect.bottom)/2;
    const inset=4;
    const sides=[
      {name:'left',x:box.left-inset,y:cy,dx:1,dy:0,space:box.left-inset-3},
      {name:'right',x:box.right+inset,y:cy,dx:-1,dy:0,space:vw-box.right-inset-3},
      {name:'top',x:cx,y:box.top-inset,dx:0,dy:1,space:box.top-visibleTop-inset-3},
      {name:'bottom',x:cx,y:box.bottom+inset,dx:0,dy:-1,space:visibleBottom-box.bottom-inset-3}
    ];
    const contains=(a,b)=>a.left<b.right&&a.right>b.left&&a.top<b.bottom&&a.bottom>b.top;
    // Don't draw the tail across a neighboring clickable control, especially on
    // the language cards where the adjacent "View roadmap" buttons are close.
    const others=[...document.querySelectorAll('#view button,#view a[href],#view input,#view select,#view summary,#protectedLab > .header button,#protectedLab > .header a[href],#protectedLab > .header summary')]
      .filter(e=>e!==precise&&!e.contains(precise)&&!precise?.contains(e)&&e.getClientRects().length&&!e.closest('[hidden]')&&getComputedStyle(e).visibility==='visible'&&(!e.closest('details:not([open])')||e.matches('details > summary')))
      .map(e=>e.getBoundingClientRect()).filter(b=>b.width&&b.height&&b.bottom>visibleTop&&b.top<visibleBottom);
    let best=null;
    for(const side of sides){
      const ideal=Math.min(52,side.space);
      for(let len=ideal;len>=7;len-=3){
        const head=Math.min(13,Math.max(5,len*.35)),half=Math.min(9,head*.72);
        const tailX=side.x-side.dx*len,tailY=side.y-side.dy*len;
        const pad=half+2;
        const pxPad=side.dx?4:pad,pyPad=side.dy?4:pad;
        const bounds={left:Math.min(tailX,side.x)-pxPad,right:Math.max(tailX,side.x)+pxPad,top:Math.min(tailY,side.y)-pyPad,bottom:Math.max(tailY,side.y)+pyPad};
        if(contains(bounds,guideRect)||others.some(b=>contains(bounds,b))||bounds.left<0||bounds.right>vw||bounds.top<visibleTop||bounds.bottom>visibleBottom)continue;
        const vx=gx-cx,vy=gy-cy,dist=Math.hypot(vx,vy)||1;
        const facing=((-side.dx*vx)+(-side.dy*vy))/dist;
        const score=len*2+facing*26;
        if(!best||score>best.score)best={...side,len,head,half,tailX,tailY,score};
        break;
      }
    }
    if(!best){
      // A docked reading/editor panel may occupy the entire width, leaving only
      // the deliberate gap between it and the guide. Use that gap like a callout
      // pointer; the guide hides the tail, and its tip never enters the panel.
      const h=haloRect, g=guideRect, clamp=(v,min,max)=>Math.max(min,Math.min(max,v));
      const options=[
        {name:'bottom',gap:g.top-h.bottom,x:clamp((g.left+g.right)/2,h.left+8,h.right-8),y:h.bottom+2,dx:0,dy:-1},
        {name:'top',gap:h.top-g.bottom,x:clamp((g.left+g.right)/2,h.left+8,h.right-8),y:h.top-2,dx:0,dy:1},
        {name:'right',gap:g.left-h.right,x:h.right+2,y:clamp((g.top+g.bottom)/2,h.top+8,h.bottom-8),dx:-1,dy:0},
        {name:'left',gap:h.left-g.right,x:h.left-2,y:clamp((g.top+g.bottom)/2,h.top+8,h.bottom-8),dx:1,dy:0}
      ].filter(o=>o.gap>=5).sort((a,b)=>b.gap-a.gap);
      const candidate=options[0];
      if(candidate){
        const len=Math.min(24,candidate.gap+2),head=Math.min(11,Math.max(4,candidate.gap-4)),half=Math.min(8,head*.72);
        best={...candidate,len,head,half,tailX:candidate.x-candidate.dx*len,tailY:candidate.y-candidate.dy*len,fallback:true};
      }
    }
    if(!best)return;
    const {x,y,dx,dy,head,half,tailX,tailY}=best;
    const bx=x-dx*head,by=y-dy*head;
    const px=-dy*half,py=dx*half;
    const stem='M '+tailX+' '+tailY+' L '+bx+' '+by;
    const tip='M '+x+' '+y+' L '+(bx+px)+' '+(by+py)+' L '+(bx-px)+' '+(by-py)+' Z';
    pointer.querySelector('.tour-arrow-outline').setAttribute('d',stem);
    pointer.querySelector('.tour-arrow-stem').setAttribute('d',stem);
    pointer.querySelector('.tour-arrow-head').setAttribute('d',tip);
    pointer.dataset.direction=best.name;
    pointer.dataset.target=inside&&!best.fallback?(precise.id||precise.tagName.toLowerCase()):'highlight';
    pointer.dataset.tipX=String(x);pointer.dataset.tipY=String(y);
    pointer.removeAttribute('hidden');
  }
  function place() {
    frame=0;
    if(!card)return;
    const nativeDialog=document.querySelector('dialog[open]');
    layer.classList.toggle('tour-native-dialog',Boolean(nativeDialog));
    if(nativeDialog){
      if(pendingAction?.kind==='check')pendingAction.dialogSeen=true;
      return;
    }
    if(completeTourAction())return;
    const next=card.querySelector('[data-tour-next]');
    const current=steps[index];
    if(mode==='full'&&current?.optionalAction==='write'){
      const w=current.selector==='#scratchEditor'?workspace?.scratch:workspace;
      const code=w?.installEditor?.value()?.trim();
      next.textContent=code&&code!==starter.trim()?'Next':'Skip action';
    }
    next.disabled=Boolean(pendingAction?.w?.job);
    const content=card.querySelector('[data-tour-content]');
    if(content.scrollHeight>content.clientHeight+2&&content.clientHeight)content.tabIndex=0;
    else content.removeAttribute('tabindex');

    const visual=window.visualViewport;
    const vw=document.documentElement.clientWidth;
    const visibleTop=visual?.offsetTop||0;
    const visibleHeight=visual?.height||window.innerHeight;
    const visibleBottom=visibleTop+visibleHeight;
    const margin=12, gap=22;
    const minTop=visibleTop+margin, maxBottom=visibleBottom-margin;
    layer.style.setProperty('--tour-viewport-height',visibleHeight+'px');
    const compact=vw<=600||visibleHeight<=560;
    const reading=Boolean(steps[index]?.whole||steps[index]?.choice||steps[index]?.clickArea||target?.matches('#resultsPane,#detailsPane,.lesson-example,.lesson-line-guide'));
    const canCollapse=Boolean(active&&(reading||steps[index]?.allow?.split(',').some(value=>value==='#editor'||value==='#scratchEditor')));
    const guideToggle=card.querySelector('[data-tour-collapse]');
    guideToggle.hidden=!(compact&&canCollapse)&&!guideCollapsed;
    if(!canCollapse&&guideCollapsed){guideCollapsed=false;card.classList.remove('tour-guide-collapsed');}
    const sidebar=updateSidebarPreview(vw,visibleBottom,margin,gap);
    const header=document.querySelector('#protectedLab > .header');
    const hr=header?.getBoundingClientRect();
    const headerVisible=hr&&hr.bottom>visibleTop&&hr.top<visibleBottom;
    const inHeader=Boolean(header?.contains(target));
    const topLimit=headerVisible&&!inHeader?Math.max(visibleTop+8,hr.bottom+6):visibleTop+4;
    const bottomLimit=headerVisible&&inHeader?Math.min(visibleBottom-4,hr.bottom-2):visibleBottom-4;
    const languageGrid=steps[index]?.choice&&target?.matches('.lounge-grid')?target:null;
    const languageSide=Boolean(languageGrid&&vw>=1060&&visibleHeight>=580&&!guideCollapsed&&!menuOpen);
    if(languageSide){
      if(dockedLanguage!==languageGrid){clearLanguageDock();dockedLanguage=languageGrid;dockedLanguage.classList.add('tour-language-side');}
      languageGrid.style.setProperty('--tour-language-reserve',Math.ceil(card.offsetWidth+gap+margin)+'px');
    }else clearLanguageDock();
    const panel=target?.matches('#resultsPane,#detailsPane,#codePane,#scratchPane,#scratchNotes,#scratchEditor,#editor,.lounge-grid,.lesson-example,.lesson-line-guide,.lesson-reading-body,.lesson-matched,.stage-list,.unified-catalog')?target:null;
    let r=target?.isConnected?target.getBoundingClientRect():null;
    const naturalWidth=Math.min(465,vw-24);
    const hasSideSpace=r&&(r.left-gap-naturalWidth>=margin||r.right+gap+naturalWidth<=vw-margin);
    const dock=Boolean(panel&&!hasSideSpace&&!menuOpen);
    if(dock){
      if(dockedPanel!==panel){clearPanelDock();dockedPanel=panel;panel.classList.add('tour-panel-space');}
      layer.classList.add('tour-panel-dock');
      const panelTop=vw>850&&panel.closest('.workbench')?Math.max(topLimit,r.top):topLimit;
      const cardHeight=card.offsetHeight;
      document.getElementById('view').style.setProperty('--tour-scroll-room',(cardHeight+44)+'px');
      const reserve=Math.max(110,Math.floor(maxBottom-cardHeight-gap-panelTop-8));
      panel.style.setProperty('--tour-panel-height',reserve+'px');
      r=panel.getBoundingClientRect();
    }else if(!menuOpen)clearPanelDock();

    const tight=Boolean(target?.matches('button,a,input,select'));
    halo.classList.toggle('tour-tight',tight);
    halo.style.borderRadius=tight?getComputedStyle(target).borderRadius:'';
    const pad=tight?0:6, edge=tight?2:8;
    let rect=r&&r.width&&r.height?{
      left:Math.max(edge,r.left-pad),right:Math.min(vw-edge,r.right+pad),
      top:Math.max(topLimit,r.top-pad),bottom:Math.min(bottomLimit,r.bottom+pad)
    }:null;
    if(rect&&(rect.left>=rect.right||rect.top>=rect.bottom))rect=null;

    const w=card.offsetWidth,h=card.offsetHeight;
    const boundTop=y=>Math.max(minTop,Math.min(maxBottom-h,y));
    const boundLeft=x=>Math.max(margin,Math.min(vw-w-margin,x));
    let top=boundTop(visibleTop+(visibleHeight-h)/2),left=boundLeft((vw-w)/2);
    if(rect){
      const expanded=target?.querySelector('.cz-select-menu:not([hidden])')?.getBoundingClientRect();
      const avoid=expanded?{
        left:Math.min(rect.left,expanded.left),right:Math.max(rect.right,expanded.right),
        top:Math.min(rect.top,expanded.top),bottom:Math.max(rect.bottom,expanded.bottom)
      }:rect;
      const scratch=target?.closest('#scratchPane')?.getBoundingClientRect();
      left=boundLeft((avoid.left+avoid.right-w)/2);
      if(languageSide){left=boundLeft(rect.right+gap);top=boundTop(rect.top);}
      else if(dock&&!hasSideSpace){top=boundTop(maxBottom-h);left=boundLeft((vw-w)/2);}
      else if(sidebar==='side'){left=boundLeft(rect.right+gap);top=boundTop(rect.top);}
      else if(sidebar==='dock'){top=boundTop(maxBottom-h);}
      else if(scratch&&scratch.left-gap-w>=margin){left=boundLeft(scratch.left-gap-w);top=boundTop(rect.top);}
      else if(scratch&&scratch.right+gap+w<=vw-margin){left=boundLeft(scratch.right+gap);top=boundTop(rect.top);}
      else if(dock&&avoid.bottom+gap+h<=maxBottom){top=boundTop(maxBottom-h);}
      else if(avoid.bottom+gap+h<=maxBottom){top=avoid.bottom+gap;}
      else if(avoid.top-gap-h>=minTop){top=avoid.top-gap-h;}
      else if(avoid.right+gap+w<=vw-margin){left=boundLeft(avoid.right+gap);top=boundTop(avoid.top);}
      else if(avoid.left-gap-w>=margin){left=boundLeft(avoid.left-gap-w);top=boundTop(avoid.top);}
      else {
        const clearAbove=Math.max(0,avoid.top-minTop);
        const clearBelow=Math.max(0,maxBottom-avoid.bottom);
        top=clearAbove>clearBelow?minTop:boundTop(maxBottom-h);
      }

      // When a viewport-sized target extends under the dock, keep the halo within the exposed viewport.
      if(left<rect.right&&left+w>rect.left&&top<rect.bottom&&top+h>rect.top){
        const above=top-4;
        const below=top+h+4;
        if(above-rect.top>=rect.bottom-below)rect.bottom=above;
        else rect.top=below;
        if(rect.bottom<=rect.top)rect=null;
      }
    }
    halo.hidden=!rect;
    layer.classList.toggle('tour-no-spotlight',!rect);
    if(rect)Object.assign(halo.style,{left:rect.left+'px',top:rect.top+'px',width:(rect.right-rect.left)+'px',height:(rect.bottom-rect.top)+'px'});
    Object.assign(card.style,{top:top+'px',left:left+'px'});
    paintPointer(rect,card.getBoundingClientRect(),vw,visibleTop,visibleBottom);
    const cue=card.querySelector('[data-tour-more]');
    const overflow=!guideCollapsed&&!menuOpen&&content.clientHeight>0&&content.scrollHeight>content.clientHeight+2;
    cue.hidden=!overflow;
    if(overflow)cue.textContent=content.scrollTop+content.clientHeight>=content.scrollHeight-3?'↑ Back to top':'↓ More instructions';
  }
  function toggleGuide(show) {
    if(!card)return;
    guideCollapsed=show===undefined?!guideCollapsed:!show;
    card.classList.toggle('tour-guide-collapsed',guideCollapsed);
    const button=card.querySelector('[data-tour-collapse]');
    button.textContent=guideCollapsed?'Show guide':'Hide guide';
    button.setAttribute('aria-expanded',String(!guideCollapsed));
    place();
    if(guideCollapsed){
      const editor=steps[index]?.allow?.split(',').find(value=>value==='#editor'||value==='#scratchEditor');
      const element=editor&&document.querySelector(editor);
      if(element){
        element.scrollIntoView({block:'center',inline:'nearest',behavior:'instant'});
        try{ace.edit(element).renderer.scrollCursorIntoView();}catch{}
      }else if(target?.isConnected){
        target.scrollIntoView({block:'start',inline:'nearest',behavior:'instant'});
      }
    }
    schedulePlace();
  }
  function schedulePlace() { if(card && !frame) frame=requestAnimationFrame(place); }
  function closeStepMenu(restoreFocus=false) {
    if(!card||!menuOpen)return;
    menuOpen=false;card.classList.remove('tour-menu-open');
    card.querySelector('[data-tour-menu]').hidden=true;
    const toggle=card.querySelector('[data-tour-toggle]');
    toggle.setAttribute('aria-expanded','false');
    if(restoreFocus)toggle.focus({preventScroll:true});
    schedulePlace();
  }
  function drawStepMenu(query='') {
    const list=card.querySelector('[data-tour-list]');
    list.replaceChildren();
    const filter=query.trim().toLowerCase();
    for(const [i,step] of steps.entries()){
      if(filter&&!('step '+(i+1)+' '+step.title).toLowerCase().includes(filter))continue;
      const chapters={0:'Getting started',15:'Lesson Practice',25:'Lesson exercises',33:'Exercise library',45:'Code, tests and tools',55:'Battle Royal',59:'Playground and finish'};
      if(mode==='full'&&!filter&&chapters[i]&&steps.length>=69){
        const group=document.createElement('p');group.className='tour-step-chapter';group.textContent=chapters[i];list.append(group);
      }
      const option=document.createElement('button');
      option.type='button';option.className='tour-step-option';
      option.setAttribute('data-tour-step',String(i));
      option.disabled=false;
      if(i===index)option.setAttribute('aria-current','step');
      const number=document.createElement('span');number.className='tour-step-number';number.textContent=String(i+1).padStart(2,'0');
      const title=document.createElement('span');title.textContent=step.title;
      option.append(number,title);
      option.onclick=()=>{if(i===index){closeStepMenu(true);return;}index=i;closeStepMenu();display();};
      list.append(option);
    }
    if(!list.childElementCount){
      const empty=document.createElement('p');empty.className='tour-step-empty';empty.textContent='No matching tutorial steps.';list.append(empty);
    }
    list.scrollTop=0;
    if(!filter){
      const current=list.querySelector('[aria-current="step"]');
      if(current)list.scrollTop=Math.max(0,current.offsetTop-list.clientHeight/2);
    }
  }
  function toggleStepMenu() {
    if(menuOpen){closeStepMenu(true);return;}
    menuOpen=true;card.classList.add('tour-menu-open');
    const menu=card.querySelector('[data-tour-menu]'),search=card.querySelector('[data-tour-search]');
    menu.hidden=false;card.querySelector('[data-tour-toggle]').setAttribute('aria-expanded','true');
    search.value='';drawStepMenu();
    place();schedulePlace();
    search.focus({preventScroll:true});
  }
  function setTourText(value){
    const content=card.querySelector('[data-tour-text]');
    content.replaceChildren();
    for(const part of String(value).split(/(\*\*[^*]+\*\*)/g)){
      if(part.startsWith('**')&&part.endsWith('**')){const strong=document.createElement('strong');strong.textContent=part.slice(2,-2);content.append(strong);}
      else content.append(document.createTextNode(part));
    }
  }
  function referenceProgram(kind){
    return kind==='input'?studyLessons[courseLessonOrder[3]]?.topics.find(t=>t.title==='Reading with scanf')?.code||'':
      studyLessons[courseLessonOrder[1]]?.topics[kind==='second'?4:2]?.code||'';
  }
  function display(rebuildWorkspace=false) {
    if(!active)return;
    closeStepMenu();
    if(guideCollapsed)toggleGuide(true);
    card.querySelector('[data-tour-diff]').hidden=true;
    const reference=card.querySelector('[data-tour-reference]');
    reference.hidden=true;reference.open=false;
    document.querySelector('[data-tour-return]')?.remove();
    clearSidebarDock();clearPanelDock();clearLanguageDock();sidebarShowing=null;pendingAction=null;
    const step = steps[index];
    preparing=true;
    if(!rebuildWorkspace&&!step.sidebarPreview)closeDemoSidebar();
    if(rebuildWorkspace&&location.hash===step.path)route();else navigate(step.path);
    if(!step.sidebarPreview)closeDemoSidebar();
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
    if(step.result){
      if(step.result==='tests'&&workspace?.openCases)workspace.openCases.add(0);
      document.querySelector('#view [data-result="'+step.result+'"]')?.click();
    }
    if(step.prepareScratch&&workspace&&document.querySelector('#scratchPane')?.hidden)showScratchPane(workspace,true);
    if(step.closeScratch&&workspace&&!scratchOpen&&document.querySelector('#scratchPane')&&!document.querySelector('#scratchPane').hidden)showScratchPane(workspace,false);
    if(step.prepare) {
      const toggle = document.getElementById('lessonPracticeToggle');
      if(toggle?.getAttribute('aria-expanded')==='false') toggle.click();
    }
    if(step.ensureSecond&&workspace?.scratch?.ephemeral&&workspace.scratch.file==='main.c'){
      const w=workspace.scratch;
      const existing=Object.keys(w.files).find(name=>name!=='main.c'&&name.endsWith('.c'));
      const name=existing||'second.c';
      if(!Object.hasOwn(w.files,name))w.files[name]='';
      w.file=name;w.installEditor.set(w.files[name]);renderFiles(w);saveDraft(w);
    }
    preparing=false;
    copyTarget?.classList.remove('tour-copy-target');copyTarget=null;
    target=step.selector?document.querySelector(step.selector):null;
    if(step.extra){copyTarget=document.querySelector(step.extra);copyTarget?.classList.add('tour-copy-target');}
    const interactive=Boolean(step.choice||step.click||step.allow);
    card.setAttribute('aria-modal',String(!target&&!interactive));
    card.querySelector('[data-tour-count]').textContent='STEP '+(index+1)+' OF '+steps.length;
    card.querySelector('h2').textContent=step.title;
    const compactReading=(window.innerWidth<=600||window.innerHeight<=560)&&(step.whole||step.choice||step.clickArea||target?.matches('#resultsPane,#detailsPane,.lesson-example,.lesson-line-guide'));
    setTourText(step.body+(compactReading?'\n\nOn a small screen, choose **Hide guide** to see more of the page. Choose **Show guide** to continue.':''));
    if(step.reference){
      const example=referenceProgram(step.reference);
      reference.hidden=!example;
      reference.querySelector('pre').textContent=example;
      // Keep the compact tour card usable; code can be expanded at any viewport.
      reference.open=window.innerWidth>850&&window.innerHeight>660;
    }
    const editor=step.allow?.split(',').find(selector=>selector==='#editor'||selector==='#scratchEditor');
    if(editor)placeEditorReturn(editor);
    card.querySelector('[data-tour-editor-help]').hidden=!editor||matchMedia('(any-pointer:coarse) and (not (any-hover:hover))').matches;
    card.querySelector('[data-tour-retry]').hidden=true;
    card.querySelector('[data-tour-retry]').textContent='Retry';
    card.querySelector('progress').max=steps.length;
    card.querySelector('progress').value=index+1;
    card.querySelector('[data-tour-percent]').textContent=Math.round((index+1)/steps.length*100)+'%';
    card.querySelector('[data-tour-prev]').disabled=index===0;
    const next=card.querySelector('[data-tour-next]');
    const alreadyOpen=step.opensPractice&&target?.getAttribute('aria-expanded')==='true';
    next.hidden=Boolean(step.choice||step.click&&!alreadyOpen||step.awaits);
    next.textContent=alreadyOpen?'Continue to editor':step.next||(index===steps.length-1?'Choose your language':step.optionalAction?'Skip action':'Next');
    if(alreadyOpen)setTourText('Practice is open. Select **Continue to editor** when you are ready.');
    const load=card.querySelector('[data-tour-load]');
    load.hidden=!step.loadExample;
    load.textContent=step.loadExample==='playground-input'?'Load input example':step.loadExample==='exercise'?'Use practice code':'Use example';
    card.querySelector('[data-tour-content]').scrollTop=0;

    place();
    target?.scrollIntoView({block:step.whole||dockedPanel||step.clickArea||target?.matches('.stage-lesson-link,.lesson-matched-list a')?'start':'center',inline:'nearest',behavior:'instant'});
    place();schedulePlace();
    const focus=step.choice?document.querySelector('#view .language-card-active a.language-open')
      :step.click&&!alreadyOpen?document.querySelector(step.click)
      :(step.awaits||step.optionalAction&&target?.matches('button'))?target:next.disabled?load:next;
    (focus||card.querySelector('h2')).focus({preventScroll:true});
  }
  function loadExample(){
    const step=steps[index];
    const scratch=step.loadExample?.startsWith('lesson');
    const w=scratch?workspace?.scratch:workspace;
    if(!w?.ephemeral||!w.installEditor)return;
    const current=w.installEditor.value();
    if(current.trim()&&(scratch||current!==starter)){
      setTourText(step.body+'\n\nYour editor already has code. To load the example, first clear the code in this tutorial editor.');
      schedulePlace();return;
    }
    const example=step.loadExample==='playground-input'?referenceProgram('input'):step.loadExample==='lesson-second'?referenceProgram('second'):
      document.querySelector(demoExample)?.textContent||tutorialDraft.files['main.c'];
    if(!example.trim()){
      setTourText(step.body+'\n\nType your answer directly in the exercise editor.');
      return;
    }
    w.installEditor.set(example);
    w.files[w.file]=example;
    if(scratch){
      saveDraft(w);
      setTourText('Example loaded. Read it in the editor or change its message. Select **Next** when you are ready to run it.');
      place();
      card.querySelector('[data-tour-next]').focus({preventScroll:true});
    }else{
      draftChanged(w);
      setTourText(step.loadExample==='playground-input'?'Input example loaded. Select **Run code**, enter 18 when asked and press Enter. Read Age: 18, close the terminal and select **Next**.':step.body+'\n\nPractice code loaded. Edit the message, then select **Next**.');
      document.querySelector('#editor textarea')?.focus({preventScroll:true});
      schedulePlace();
    }
  }
  function checkPassed(w){
    if(w?.lastCheck){
      const {complete,outputMatched,passed,total}=w.lastCheck;
      return complete===true&&outputMatched===true&&total>0&&passed===total;
    }
    const score=w?.data?.score;
    return Boolean(score?.total&&score.passed===score.total&&score.requirement!==false&&score.file===w.file);
  }
  function completeTourAction(){
    if(!pendingAction)return false;
    const {kind,w,history,previousOutput,previousCheck,dialogSeen}=pendingAction;
    const practiceRun=kind==='run'||kind==='practice-run';
    if(w!==(practiceRun?workspace?.scratch:workspace)){pendingAction=null;return false;}
    if(w.job)return false;
    const latest=w.data.history[0];
    const checked=w.lastCheck!==previousCheck||latest!==history;
    if(!checked&&!dialogSeen&&(kind==='check'||w.consoleOutput===previousOutput))return false;
    pendingAction=null;
    const worked=kind!=='check'?w.consoleOutput.includes('[Program exited: 0]'):checked&&checkPassed(w);
    if(mode==='full'){
      const next=card.querySelector('[data-tour-next]'),retry=card.querySelector('[data-tour-retry]'),diff=card.querySelector('[data-tour-diff]');
      next.disabled=false;diff.hidden=true;retry.hidden=true;
      if(worked){
        next.textContent='Next';
        setTourText(steps[index].body.replace(/ Select \*\*Skip action\*\*[^.]*\.| You can skip this optional run\.| Select \*\*Skip action\*\*[^.]*\./g,'')+'\n\n'+(kind==='check'?'Your demo passed the tests. Read the results before selecting **Next**.':'Your program finished. Read its output, then select **Next** when ready.'));
      }else{
        next.textContent='Skip action';
        const first=w.results?.[w.lastCheck?.firstFailure],expected=w.cases?.[w.lastCheck?.firstFailure]?.expected;
        const mismatch=kind==='check'&&w.lastCheck?.outcome==='mismatch'&&first&&typeof expected==='string';
        const guidance=mismatch?'Your answer printed something different from the expected result. Compare them below.':
          kind==='check'&&w.lastCheck?.outcome==='compile'?diagnosticHelp(first||w.lastCheck):
          'The program or check did not finish successfully. Read the message in the output or tests.';
        setTourText(guidance+' Select **Edit code** to correct it, then run or check again. Select **Skip action** only if you want to continue without passing this demo.');
        if(mismatch){
          const summary=value=>String(value??'').length>160?String(value).slice(0,160)+'…':String(value??'')||'(nothing printed)';
          diff.querySelector('[data-tour-actual]').textContent=summary(first.output);
          diff.querySelector('[data-tour-expected]').textContent=summary(expected);
          diff.hidden=false;
        }
        if(guideCollapsed)toggleGuide(true);
        retry.hidden=false;retry.textContent='Edit code';retry.focus({preventScroll:true});
      }
      if(document.activeElement===document.body)restoreActionFocus();
      return false;
    }
    return false;
  }
  function placeEditorReturn(editor){
    const bar=document.querySelector(editor==='#scratchEditor'?'#scratchPane .scratch-title':'#codePane .editor-tools');
    if(!bar)return;
    const button=document.createElement('button');
    button.type='button';
    button.className='quiet small tour-editor-return';
    button.dataset.tourReturn='';
    button.textContent='Tour controls';
    button.onclick=()=>focusTour();
    bar.append(button);
  }
  function focusTour(){
    if(guideCollapsed)toggleGuide(true);
    card.querySelector('[data-tour-toggle]').focus({preventScroll:true});
  }
  function restoreActionFocus(){
    if(!active||!card||document.querySelector('dialog[open]'))return;
    if(mode!=='full')return;
    layer.classList.remove('tour-native-dialog');
    if(guideCollapsed)toggleGuide(true);
    const next=card.querySelector('[data-tour-next]');
    if(next&&!next.hidden&&!pendingAction?.w?.job)next.disabled=false;
    (next&&!next.hidden&&!next.disabled?next:card.querySelector('h2'))?.focus({preventScroll:true});
  }
  function advance(){
    if(index===steps.length-1){end(true);return;}
    index++;
    display();
  }
  function end(completed=false,external=false) {
    if(!card)return;
    const wasActive=active;
    const destination=external?location.hash:completed?'#study':origin;
    active=false;pendingAction=null;
    clearSidebarDock();clearPanelDock();clearLanguageDock();sidebarShowing=null;
    clearInterval(tracker);tracker=null;
    copyTarget?.classList.remove('tour-copy-target');copyTarget=null;
    cancelAnimationFrame(frame);frame=0;
    window.removeEventListener('resize',schedulePlace);
    window.visualViewport?.removeEventListener('resize',schedulePlace);
    window.visualViewport?.removeEventListener('scroll',schedulePlace);
    document.removeEventListener('scroll',schedulePlace,true);
    document.removeEventListener('keydown',onKey,true);
    document.removeEventListener('click',onPick,true);
    window.removeEventListener('hashchange',onExternalNavigation);
    document.querySelector('[data-tour-return]')?.remove();
    layer.remove();layer=card=halo=target=null;
    if(catalogSnapshot){Object.assign(catalog,catalogSnapshot);catalogSnapshot=null;}
    if(wasActive){
      if(location.hash===destination)route();else navigate(destination);
    }
    if(completed&&mode==='full'){try{localStorage.removeItem(accountStorageKey(pauseKey));}catch{}}
    tutorialDraft=null;mode=null;
    syncOffer();
    const destinationHeading=wasActive&&document.querySelector('#view h1,#view h2');
    if(destinationHeading&&!destinationHeading.hasAttribute('tabindex'))destinationHeading.tabIndex=-1;
    const focus=destinationHeading||(opener?.isConnected?opener:document.querySelector('#accountMenu > summary'));
    focus?.focus({preventScroll:true});
    opener=null;
  }
  function onPick(event) {
    if(!card||preparing||card.contains(event.target)||document.querySelector('dialog[open]'))return;
    if(!active){event.preventDefault();event.stopImmediatePropagation();return;}
    if(menuOpen){event.preventDefault();event.stopImmediatePropagation();closeStepMenu(true);return;}
    if(event.target.closest?.('[data-tour-return]'))return;
    const step=steps[index];
    if(step.choice){
      const link=event.target.closest?.('#view .language-card-active a.language-open[href]');
      const selected=link&&languageCourses.find(c=>c.available&&link.getAttribute('href')==='#language/'+c.id);
      event.preventDefault();event.stopImmediatePropagation();
      if(!selected){
        if(event.target.closest?.('#view .language-card'))card.querySelector('[data-tour-text]').textContent='That course is planned. Choose an available course to continue the tutorial.';
        return;
      }
      if(origin==='#study')origin=link.getAttribute('href');
      steps=listSteps(selected.id);advance();return;
    }
    if(step.click){
      const clicked=event.target.closest?.(step.click)||(step.clickArea&&event.target.closest?.(step.selector)?document.querySelector(step.click):null);
      event.preventDefault();event.stopImmediatePropagation();
      if(clicked){
        if(step.opensPractice){
          // The capture handler consumes the original activation. Invoke the app handler once.
          if(clicked.getAttribute('aria-expanded')!=='true')clicked.onclick?.(event);
          if(clicked.getAttribute('aria-expanded')!=='true'){
            setTourText('Practice did not open. Select **Practice** again when you are ready.');
            return;
          }
        }
        if(step.newTab){
          const w=workspace?.scratch;if(!w)return;
          const prior=new Set(Object.keys(w.files));
          const previous=steps[index];
          dialog.addEventListener('close',()=>{
            if(!active||steps[index]!==previous||workspace?.scratch!==w)return;
            const created=Object.keys(w.files).find(name=>!prior.has(name)&&name.endsWith('.c'));
            if(created)advance();
            else {setTourText('Create a new file ending in .c (for example second.c), or choose a different tutorial step from the step menu.');schedulePlace();}
          },{once:true});
          clicked.onclick?.();return;
        }
        advance();
      }
      return;
    }
    if(step.allow&&event.target.closest?.(step.allow)){
      const kind=step.awaits||step.optionalAction;
      if(kind&&kind!=='write'&&event.target.closest(step.selector)){
        const w=kind==='run'||kind==='practice-run'?workspace?.scratch:workspace;
        if(w&&!w.job){
          pendingAction={kind,w,history:w.data.history[0],previousOutput:w.consoleOutput,previousCheck:w.lastCheck};
        }
      }
      return;
    }
    event.preventDefault();event.stopImmediatePropagation();
  }
  function onExternalNavigation(){if(card)end(false,true);}
  function visibleControls(roots){
    const options=new Set();
    for(const root of roots){
      if(root.matches(focusable))options.add(root);
      root.querySelectorAll(focusable).forEach(control=>options.add(control));
    }
    return Array.from(options).filter(control=>
      !control.matches(':disabled,[aria-disabled="true"]')&&
      !control.closest('[hidden],[inert]')&&
      (control.tabIndex>=0||control.matches('summary,.cz-select-option[role="option"]'))&&
      control.getClientRects().length&&getComputedStyle(control).visibility==='visible'
    );
  }
  function onKey(e) {
    if(!card)return;
    const nativeDialog=document.querySelector('dialog[open]');
    const focused=document.activeElement;
    if(e.key==='Escape'){
      if(typeof codeZarioOpenSelect!=='undefined'&&codeZarioOpenSelect){
        e.preventDefault();e.stopImmediatePropagation();closeCodeZarioSelect(true);return;
      }
      if(nativeDialog)return;
      e.preventDefault();e.stopImmediatePropagation();
      if(menuOpen)closeStepMenu(true);
      else if(focused?.closest(editors))focusTour();
      else end();
      return;
    }
    if(nativeDialog)return;
    if(e.key==='F6'&&active&&focused?.closest(editors)){
      e.preventDefault();e.stopImmediatePropagation();
      focusTour();return;
    }
    if(menuOpen&&(e.key==='ArrowDown'||e.key==='ArrowUp')){
      const items=visibleControls(card.querySelectorAll('[data-tour-step]'));
      if(!items.length)return;
      e.preventDefault();
      const pos=items.indexOf(focused);
      items[pos<0?0:Math.max(0,Math.min(items.length-1,pos+(e.key==='ArrowDown'?1:-1)))].focus();
      return;
    }
    if(e.key!=='Tab'||focused?.closest('.ace_editor'))return;
    const step=steps[index];
    const selector=active&&!menuOpen&&(step.choice?'#view .language-card-active a.language-open[href]':step.click||step.allow);
    const roots=selector?Array.from(document.querySelectorAll(selector)):[];
    const editorReturn=document.querySelector('[data-tour-return]');
    if(!menuOpen&&editorReturn)roots.push(editorReturn);
    const options=visibleControls([...roots,card]);
    const pos=options.indexOf(focused);
    if(!options.length)return;
    e.preventDefault();
    const next=pos<0?(e.shiftKey?options.length-1:0):(pos+(e.shiftKey?-1:1)+options.length)%options.length;
    options[next].focus();
  }
  function pauseTour(){
    if(!active||mode!=='full')return;
    const checkpoint={index,count:steps.length,title:steps[index].title};
    end(false);
    // Only the pointer to a tutorial step is saved, never temporary code or grading.
    write(pauseKey,checkpoint);
    syncOffer();
  }
  function beginTour(choice,resumeIndex=0){
    if(active)return;
    if(!active&&choice==='full'){try{localStorage.removeItem(accountStorageKey(pauseKey));}catch{}}
    if(!active){
      catalogSnapshot={...catalog,expanded:new Set(catalog.expanded)};
      tutorialDraft={score:null,history:[],files:{'main.c':''},file:'main.c'};
      active=true;
    }
    mode='full';steps=listSteps('c');index=Math.max(0,Math.min(steps.length-1,resumeIndex));
    card.classList.remove('tour-chooser');
    card.querySelector('[data-tour-choices]').hidden=true;
    card.querySelector('[data-tour-toggle]').hidden=false;
    card.querySelector('.tour-progress').hidden=false;
    card.querySelector('footer').hidden=false;
    card.querySelector('[data-tour-skip]').textContent='Skip tour';
    display(true);
  }
  function pausedCheckpoint(){
    const saved=read(pauseKey,null),fullSteps=listSteps();
    return saved&&saved.count===fullSteps.length&&Number.isInteger(saved.index)&&fullSteps[saved.index]?.title===saved.title?saved:null;
  }
  function syncOffer(){
    if(card||!['#study','#language/c'].includes(location.hash))return;
    const room=location.hash==='#study';
    const heading=document.querySelector(room?'#view .catalog.lounge > .lounge-heading':'#view .course-path .language-heading');
    if(!heading)return;
    let button=heading.querySelector('[data-tour-offer]');
    if(!button){
      button=document.createElement('button');button.type='button';button.className='quiet tour-course-offer';button.dataset.tourOffer='';
      (room?heading.firstElementChild:heading).append(button);
    }
    const paused=pausedCheckpoint();
    button.textContent=paused?'Resume website tutorial · step '+(paused.index+1):'Website tutorial';
    button.onclick=()=>start({choice:paused?'resume':'full',source:button});
  }
  function start({automatic=false,choice,source=document.activeElement}={}) {
    if(automatic||card||document.querySelector('dialog[open]'))return false;
    opener=source?.closest('#accountMenu')?document.querySelector('#accountMenu > summary'):source;
    origin=location.hash||'#study';menuOpen=false;target=null;
    const paused=pausedCheckpoint();
    document.getElementById('accountMenu').open=false;
    layer=document.createElement('div');layer.className='codezario-tour';
    layer.innerHTML=`
      <div class="tour-blocker" aria-hidden="true"></div>
      <div class="tour-halo" aria-hidden="true" hidden></div>
      <svg class="tour-pointer" aria-hidden="true" focusable="false" hidden>
        <path class="tour-arrow-outline"></path>
        <path class="tour-arrow-stem"></path>
        <path class="tour-arrow-head"></path>
      </svg>
      <section class="tour-card tour-chooser" role="dialog" aria-modal="true" aria-labelledby="codezarioTourTitle" aria-describedby="codezarioTourText">
        <header>
          <button type="button" class="tour-step-toggle quiet" data-tour-toggle aria-expanded="false" aria-controls="tourStepMenu" hidden>
            <span data-tour-count></span>
            <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" fill="none"><path d="m4 6 4 4 4-4" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </button>
          <button type="button" class="quiet small tour-guide-toggle" data-tour-collapse hidden aria-controls="tourGuideContent" aria-expanded="true">Hide guide</button>
          <button type="button" class="tour-skip quiet small" data-tour-skip>Skip tutorial</button>
        </header>
        <div id="tourStepMenu" class="tour-step-menu" data-tour-menu hidden aria-label="Tutorial steps">
          <label class="sr-only" for="tourStepSearch">Find a tutorial step</label>
          <input type="search" id="tourStepSearch" placeholder="Find a tutorial step" autocomplete="off" data-tour-search>
          <div class="tour-step-list" data-tour-list></div>
          <button type="button" class="quiet small" data-tour-pause hidden>Pause and resume later</button>
        </div>
        <div class="tour-progress" hidden><progress aria-label="Tutorial progress"></progress><span data-tour-percent aria-hidden="true">0%</span></div>
        <div class="tour-content" id="tourGuideContent" data-tour-content>
          <h2 id="codezarioTourTitle" tabindex="-1">Website tutorial</h2>
          <p id="codezarioTourText" data-tour-text>New here? The website tutorial introduces the platform in 69 steps. Use the step menu to find a chapter, pause and resume, or skip an optional activity. Your practice in the tour is temporary.</p>
          <details class="tour-reference" data-tour-reference hidden><summary>Example to type</summary><pre></pre></details>
          <div class="tour-diff" data-tour-diff hidden><p><strong>Your result:</strong></p><pre data-tour-actual></pre><p><strong>Target result:</strong></p><pre data-tour-expected></pre></div>
          <p class="tour-editor-help" data-tour-editor-help hidden></p>
          <div class="tour-choices" data-tour-choices>
            <button type="button" class="primary" data-tour-mode="full">Start tutorial</button>
            <button type="button" class="primary" data-tour-resume hidden></button>
          </div>
        </div>
        <button type="button" class="quiet tour-more" data-tour-more hidden>↓ More instructions</button>
        <footer hidden>
          <button type="button" class="quiet" data-tour-prev>← Back</button>
          <button type="button" class="quiet" data-tour-load hidden></button>
          <button type="button" class="primary" data-tour-retry hidden>Retry</button>
          <button type="button" class="primary" data-tour-next>Next →</button>
        </footer>
      </section>`;
    document.body.append(layer);card=layer.querySelector('.tour-card');halo=layer.querySelector('.tour-halo');
    guideCollapsed=false;
    card.querySelector('[data-tour-collapse]').onclick=()=>toggleGuide();
    card.querySelector('[data-tour-collapse]').title='Hide the instructions to see more of the highlighted page; show them again to continue.';
    card.querySelector('[data-tour-reference]').addEventListener('toggle',schedulePlace);
    card.querySelector('[data-tour-more]').onclick=()=>{
      const content=card.querySelector('[data-tour-content]');
      if(content.scrollTop+content.clientHeight>=content.scrollHeight-3)content.scrollTop=0;
      else content.scrollBy({top:Math.max(40,content.clientHeight-24),behavior:'instant'});
      schedulePlace();
    };
    card.querySelector('[data-tour-editor-help]').textContent=editorHelp;
    card.querySelector('[data-tour-toggle]').onclick=()=>{
      card.querySelector('[data-tour-pause]').hidden=mode!=='full';
      toggleStepMenu();
    };
    card.querySelector('[data-tour-search]').oninput=e=>drawStepMenu(e.target.value);
    card.querySelector('[data-tour-skip]').onclick=()=>end(false);
    card.querySelector('[data-tour-prev]').onclick=()=>{if(index>0){index--;display();}};
    card.querySelector('[data-tour-next]').onclick=advance;
    card.querySelector('[data-tour-load]').onclick=loadExample;
    card.querySelector('[data-tour-retry]').onclick=()=>{
      if(mode==='full'){
        const selector=steps[index].optionalAction==='practice-run'?'#scratchEditor textarea':'#editor textarea';
        const input=document.querySelector(selector);input?.scrollIntoView({block:'center',behavior:'instant'});input?.focus({preventScroll:true});schedulePlace();return;
      }
      index--;display();document.querySelector('#editor textarea')?.focus({preventScroll:true});
    };
    card.querySelector('[data-tour-pause]').onclick=pauseTour;
    const resume=card.querySelector('[data-tour-resume]');
    if(paused){
      resume.hidden=false;resume.textContent='Resume full tour at step '+(paused.index+1);
      resume.onclick=()=>beginTour('full',paused.index);
    }
    card.querySelectorAll('[data-tour-mode]').forEach(button=>{button.onclick=()=>beginTour(button.dataset.tourMode);});
    window.addEventListener('resize',schedulePlace);
    window.visualViewport?.addEventListener('resize',schedulePlace);
    window.visualViewport?.addEventListener('scroll',schedulePlace);
    document.addEventListener('scroll',schedulePlace,true);
    document.addEventListener('keydown',onKey,true);
    document.addEventListener('click',onPick,true);
    window.addEventListener('hashchange',onExternalNavigation);
    tracker=setInterval(schedulePlace,120);
    if(choice==='resume'&&paused){beginTour('full',paused.index);return true;}
    if(choice==='full'&&!paused){beginTour('full');return true;}
    if(paused)setTourText(card.querySelector('[data-tour-text]').textContent+'\n\nYou paused at step '+(paused.index+1)+'. The tour will return there with fresh demo code; your saved work stays unchanged.');
    place();(paused?resume:card.querySelector('[data-tour-mode="full"]')).focus({preventScroll:true});
    return true;
  }
  const courseView=document.getElementById('view');
  if(courseView)new MutationObserver(syncOffer).observe(courseView,{childList:true});
  syncOffer();
  window.CodeZarioTour={start,restoreActionFocus,get active(){return active;},get scratchDraft(){return active?tutorialDraft:null;}};
})();
