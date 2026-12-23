/* First-time and replayable walkthrough. Navigate real views without changing their saved destinations. */
'use strict';
(() => {
  const key = 'codezario.tour.v1';
  let active = false, index = 0, origin = '', layer, card, halo, target = null, frame = 0, steps = [];
  let mode = null, pendingAction = null, dockedPanel = null;
  const demoExample = '#lesson-topic-2 .lesson-example code';
  const pasteHelp = 'On a phone, touch and hold inside the editor and choose **Paste**. With a keyboard, use Ctrl + V (Command + V on Mac).';
  const editorHelp = 'Press F6 or Escape in the editor to return to tutorial controls.';
  const editors = '#editor,#scratchEditor,.solution-code';
  const focusable = 'a[href],button,input,select,textarea,summary,[contenteditable="true"],[tabindex]';
  let catalogSnapshot=null, preparing=false, tutorialDraft=null, tracker=null, copyTarget=null, menuOpen=false, sidebarShowing=null, dockedSidebar=null, sidebarMaxHeight='';
  function listSteps(courseId='c', selectedMode='full') {
    const intro=courseLessonOrder[0], practiceLesson=courseLessonOrder[1];
    const introPath='#lesson/'+intro, lessonPath='#lesson/'+practiceLesson;
    const sample=lessonExerciseItems(practiceLesson)[0];
    const lessonExercise=lessonExerciseHref(sample,practiceLesson);
    const catalogExercise='#exercise/'+sample.id;
    const battlePath='#battle/'+sample.id;
    const coursePath='#language/c', libraryPath='#language/c/exercises', playgroundPath='#playground/c';
    const courseTab=(href)=>'#view .c-course-tabs a[href="'+href+'"]';
    const lessonLink=(i)=>'#view .stage-topics a[href="#lesson/'+i+'"]';
    if(selectedMode==='quick')return [
      {path:lessonPath,selector:'#lessonPracticeToggle',click:'#lessonPracticeToggle',title:'Open C Practice',body:'Select **Practice** to open the editor. On a phone it opens below the lesson. Your tutorial work stays in this session.'},
      {path:lessonPath,selector:'#scratchEditor',prepare:true,allow:'#scratchEditor',loadExample:'lesson',title:'Enter your first program',body:'Select **Use example** to put the lesson’s C program into Practice. You can also type it yourself. **main** starts the program, **printf** displays the message, and **\\n** moves to a new line.'},
      {path:lessonPath,selector:'#scratchRun',prepare:true,allow:'#scratchRun,#scratchStop,#scratchEditor,#scratchInput,#scratchSend',awaits:'run',title:'Run your C program',body:'Select **Run code**. The C runner compiles your program and runs it. If you changed the example, fix any errors and try again.'},
      {path:lessonPath,selector:'#scratchNotes',prepare:true,title:'Read your first output',body:'The example prints **CodeZario ready!**. **Program exited: 0** means that C program finished successfully.'},
      {path:lessonPath+'/practice',selector:'.lesson-matched-list a[href="'+lessonExercise+'"]',click:'.lesson-matched-list a[href="'+lessonExercise+'"]',title:'Open the first exercise',body:'Select **'+sample.title+'** to try a short question based on the program you just ran.'},
      {path:lessonExercise,selector:'#detailsPane',whole:true,title:'Read what to print',body:'Read the exact output in the question. This exercise needs no input. Include the punctuation and the final new line.'},
      {path:lessonExercise,selector:'#editor',allow:'#editor',loadExample:'exercise',title:'Write your exercise answer',body:'Use the same printf instruction with the words from the question. Select **Use practice code** if you want to start with the program you ran. Change its message and predict whether it will print **Hello, C!** before you check.'},
      {path:lessonExercise,selector:'#check',allow:'#check,#editor',awaits:'check',title:'Check your answer',body:'Select **Check code**. CodeZario runs the exercise tests and compares your output with the expected result. Close the results to continue.'},
      {path:lessonExercise,selector:'#resultsPane',result:'tests',allow:'#resultsBody summary',title:'Review your first check',body:'Open the result to compare your output with the expected output. Use **Back** to edit and check again, or select **Done** to return to the lesson.'}
    ];
    const full=[
      {path:'#study',selector:null,next:'Start tour →',title:"Welcome to CodeZario",body:"Learn to code from the beginning, even if you have never written a program. Read simple lessons, try real code, and solve small challenges at your own pace."},
      {path:'#study',selector:'#studyLink',title:"Study area",body:"This is where you learn. Pick a language, read its lessons, and see which exercises you have finished."},
      {path:'#study',selector:'#view > .catalog.lounge',whole:true,choice:true,title:"Choose a language",body:"Click **Open course** on a language marked Available now. Planned courses are not ready yet. You choose where to start."},
      {path:coursePath,selector:null,title:"Welcome to the C course",body:"C is a language for giving the computer instructions. Here you can learn one small idea at a time, try programs, and practise solving problems."},
      {path:coursePath,selector:courseTab(coursePath),title:"Lesson",body:"Start here if you are new. The lessons explain each idea in order, from your first line of code to harder programs."},
      {path:coursePath,selector:courseTab(libraryPath),title:"Lesson exercises",body:"Here are the coding questions for every lesson. Pick a question, write your answer, and check whether it works."},
      {path:coursePath,selector:courseTab('#battle'),title:"C Battle Royal",body:"Practise with questions chosen at random. It helps you remember what you learned without knowing which question is next."},
      {path:coursePath,selector:courseTab(playgroundPath),title:"C Playground",body:"Try your own ideas here. You can write and run any C program without changing your exercise answers."},
      {path:coursePath,selector:'#view .stage-list',whole:true,title:"Follow the learning path",body:"Start with Lesson 1 and work down the list. Each lesson builds on the one before it. You can return to any lesson when you need help."},
      {path:coursePath,selector:lessonLink(intro),click:lessonLink(intro),title:"Start Lesson 1",body:"Click **Introduction to C programming**. Learn what a program is and why people use C before writing code."},
      {path:introPath,selector:'#view .lesson-focus .lounge-heading',whole:true,title:"Read the lesson introduction",body:"This tells you what the lesson is about. You do not need to know any programming yet."},
      {path:introPath,selector:'#view .lesson-goals',whole:true,title:"What you will learn",body:"These are the things you should understand after reading the lesson. Read them before starting."},
      {path:introPath,selector:'#view .lesson-contents',title:"In this lesson",body:"This list shows the topics inside the lesson. Click one to jump right to it.",allow:'#view [data-lesson-jump]'},
      {path:introPath,selector:'#view .lesson-reading-body',whole:true,title:"Read each topic",body:"Read these small sections in order. Look at the examples. Take as much time as you need before moving on.",allow:'#view [data-lesson-jump],#view [data-copy-lesson-code]'},
      {path:introPath,selector:'#view .lesson-next-prev a[href="'+lessonPath+'"]',click:'#view .lesson-next-prev a[href="'+lessonPath+'"]',title:"Continue to Lesson 2",body:"You're ready to see your first program. Click **Next: Lesson 2** at the bottom of the lesson."},
      {path:lessonPath,selector:'#lessonPracticeToggle',click:'#lessonPracticeToggle',title:"Open Practice",body:"Select **Practice** to open the editor beside the lesson. On a phone it opens below the lesson. Try a small C program to see how your instructions become output."},
      {path:lessonPath,selector:'#lesson-topic-2 .lesson-line-guide',prepare:true,whole:true,title:'Understand your first program',body:'Before writing code, read what each line does. The **header** lets us print, **main** is where the program starts, and **printf** shows a message. The line guide explains the other symbols too.\n\nThe goal is to see how your words turn into something the computer can do. Take your time.'},
      {path:lessonPath,selector:'#lesson-topic-2 .lesson-example',prepare:true,extra:'#lesson-topic-2 [data-copy-lesson-code]',title:'Read the first example',body:'This example displays the words **CodeZario ready!**. Look at the complete program. Try typing it yourself in Practice so you remember the symbols. You can also use **Copy code** if you need help. Copying is optional.',allow:'#lesson-topic-2 [data-copy-lesson-code]'},
      {path:lessonPath,selector:'#scratchEditor',prepare:true,title:'Write your first program',loadExample:'lesson',body:'Type the example or select **Use example**. If you copied it, paste into the editor. '+pasteHelp+' Keep only one main function.',allow:'#scratchEditor,[data-copy-lesson-code],#scratchRun,#scratchInput,#scratchSend,#scratchStop'},
      {path:lessonPath,selector:'#scratchRun',prepare:true,title:'Run your practice code',body:'Click **Run code**. This checks your code and runs it. You can watch the result in **Practice output**, just below the editor. No extra window opens.',allow:'#scratchEditor,#scratchRun,#scratchInput,#scratchSend,#scratchStop,[data-copy-lesson-code]'},
      {path:lessonPath,selector:'#scratchNotes',prepare:true,title:'Read the output',body:'If your first program worked, you should see **CodeZario ready!**. Program exited: 0 means it finished normally. If a program asks for a number or word, type it in the **input box** below and press Enter. Compare the result with the example. Drag the small handle above the output upward for more room. **Reset layout** restores the original size without changing your code.',allow:'#scratchEditor,#scratchRun,#scratchInput,#scratchSend,#scratchStop,#lessonPracticeReset,.lesson-resize-grip,[data-copy-lesson-code]'},
      {path:lessonPath,selector:'#scratchAddFile',prepare:true,click:'#scratchAddFile',newTab:true,title:'Create a New tab in Practice',body:'Click **New tab** and name it second.c. A new empty file lets you try another program without losing your first one. Confirm the name to continue.'},
      {path:lessonPath,selector:'#lesson-topic-4 .lesson-example',prepare:true,ensureSecond:true,extra:'#lesson-topic-4 [data-copy-lesson-code]',title:'Try a different example',body:'This example prints two messages, one on each line. Look at the **\\n** in both print instructions. It moves the next message to a new line. Type the example in your new tab, or copy it if you need help.',allow:'#lesson-topic-4 [data-copy-lesson-code]'},
      {path:lessonPath,selector:'#scratchEditor',prepare:true,ensureSecond:true,title:'Write and change your second program',body:'Type the second example in this new tab, or paste it if you copied it. '+pasteHelp+' Then change the words inside the quotation marks to your own message. You are learning how to make the program do something different.',allow:'#scratchEditor,#scratchFileTabs,#scratchRun,#scratchInput,#scratchSend,#scratchStop,[data-copy-lesson-code]'},
      {path:lessonPath,selector:'#scratchRun',prepare:true,ensureSecond:true,title:'Run your new tab',body:'Click **Run code** and check the two lines in Practice output. Click the first file tab to see that your original program is still there. You can keep both programs and run whichever tab is selected.',allow:'#scratchEditor,#scratchFileTabs,#scratchRun,#scratchInput,#scratchSend,#scratchStop'},
      {path:lessonPath+'/practice',selector:'#view .lesson-matched',whole:true,title:"Try it yourself",body:"These questions are about the lesson you just learned. Try them one at a time. A Completed badge shows the ones you passed."},
      {path:lessonPath+'/practice',selector:'#view .lesson-matched-list a[href="'+lessonExercise+'"]',click:'#view .lesson-matched-list a[href="'+lessonExercise+'"]',title:"Open a lesson exercise",body:"Click the first exercise. You will see a question, a place to write code and a set of tests."},
      {path:lessonExercise,selector:'#detailsPane',whole:true,title:"Read the question",body:"**Question:** what to do.\n**Input:** what the program receives.\n**Output:** what it should print.\nRead the examples before writing your answer."},
      {path:lessonExercise,selector:'#codePane',whole:true,title:'Write your solution',body:'Write your answer in this editor. Read the question first, then try to write the code yourself. During the tour, this draft stays in the tutorial session.',allow:'#editor'},
      {path:lessonExercise,selector:'#run',allow:'#run,#editor',title:'Run code in a lesson exercise',body:'Click **Run code** to try your program yourself. The terminal shows what it prints. If it asks for input, type a value and press Enter. Close the terminal when done. Running code lets you try your own examples; it does not check every test.'},
      {path:lessonExercise,selector:'#check',allow:'#check,#editor',title:'Check code',body:'Click **Check code** to run all the exercise’s tests. This compares your result with the correct answers. Passed means a test worked. If a test fails, compare the outputs and fix your code.'},
      {path:lessonExercise,selector:'#finish',title:"Finish lesson practice",body:"In normal practice, **Finish practice** returns you to the exercises for this lesson. Passing all required tests earns a Completed badge. Select **Next** in the tutorial to return to the lesson’s exercise list."},
      {path:lessonPath+'/practice',selector:'#view .lesson-matched',whole:true,title:"Continue your lesson",body:"Your related exercise list is here. Pick another question to practise the same idea or continue the next lesson."},
      {path:lessonPath+'/practice',selector:null,title:"Next: the complete exercise library",body:"You have seen exercises linked to a lesson. There is also a library with every C question. Let's look at it next."},
      {path:lessonPath+'/practice',selector:'#view .lesson-backbar a',click:'#view .lesson-backbar a',title:"Return to the C course",body:"Click **C course** at the top to return to the course menu."},
      {path:coursePath,selector:courseTab(libraryPath),click:courseTab(libraryPath),title:"Open the exercise library",body:"Click **Lesson exercises** to see all C questions, not just the ones in your current lesson."},
      {path:libraryPath,selector:'#view .unified-catalog',whole:true,catalog:true,title:"Browse the exercise library",body:"Questions are sorted into Beginner, Easy, Medium and Hard. You can see which ones you have completed."},
      {path:libraryPath,selector:'#view .cz-select[data-select-id="topicFilter"]',allow:'#view .cz-select[data-select-id="topicFilter"],#search',title:"All topics",body:"Choose the topic you want to practise, like loops or arrays. Or type a question's name in the search box."},
      {path:libraryPath,selector:'#addProblem',allow:'#addProblem',title:"Create an exercise",body:"Make your own question. Add what the program must do, a difficulty, and inputs with the correct outputs. You can try the form with a temporary exercise during the tutorial."},
      {path:libraryPath,selector:'#view #moduleList .item-row:has(a[href="'+catalogExercise+'"])',click:'#view #moduleList a[href="'+catalogExercise+'"]',clickArea:true,title:"Choose a coding challenge",body:"This row shows the exercise name, its progress and the number of tests passed. Click it to open the question. When studying alone, you can choose any exercise in the library.",catalog:true},
      {path:catalogExercise,selector:null,title:"Welcome to the exercise workspace",body:"This looks like the lesson exercise. You have a question, an editor, and results. Because you came from the whole library, you can choose a different question here."},
      {path:catalogExercise,selector:'#workspaceSidebarToggle',sidebarPreview:true,allow:'#workspaceSidebarToggle,#closeWorkspaceSidebar,#sidebarSearch,.sidebar-group-toggle',title:"Show exercises",body:"Click **Show exercises** to open the list on the side. You can search or open a difficulty group. In normal practice, you can pick a different question here."},
      {path:catalogExercise,selector:'#addFile',allow:'#addFile',title:"New tab",body:"Open another file to try a different program without replacing the code in the first tab. Select the tab you want to edit and run."},
      {path:catalogExercise,selector:'#settings',allow:'#settings',title:"Editor settings",body:"Make the code easier to read. Change the text size, spaces used for indentation, editor color, or whether long lines wrap."},
      {path:catalogExercise,selector:'#download',title:"Download",body:"Save the selected code file to your computer. CodeZario asks you to confirm first. Select **Next** in the tutorial to continue."},
      {path:catalogExercise,selector:'#run',allow:'#run,#editor',title:"Run code",body:"Click **Run code** to check whether your program can run. Try your own input in the terminal. Then use Check code to see if it answers the question correctly."},
      {path:catalogExercise,selector:'#resultsPane',result:'tests',title:"How to read the Tests panel",body:"**Input:** what the test gives your program.\n**Your output:** what your code actually prints.\n**Expected console:** what the answer should look like.\n\nHello, C! has no input. Print the exact message and a new line. **Ready** = not checked. **Passed** = correct. **Mismatch** = your output looks different. Check code runs all tests.",allow:'#resultsBody summary,[data-run-case]'},
      {path:catalogExercise,selector:'#resultsPane',result:'console',title:"Read the Console",body:"The Console shows what happened the last time your code ran. The terminal lets you type input when asked. **Program exited: 0** means the program ended normally, but it may still give a wrong answer.",allow:'#reopenTerminal'},
      {path:catalogExercise,selector:'#resultsPane',result:'console',title:"Understand compiler errors",body:"**Example:** main.c:5:12: error: expected semicolon.\n\nmain.c is the file. 5 is the line number. 12 is the position on that line. Read the first error. Look at that line and the one just before it. Fix it, then run again. If your program runs but a test fails, compare the two outputs.",allow:'#reopenTerminal'},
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
      {path:playgroundPath,selector:'#download',title:"Save your code",body:"Click Download if you want a copy of the selected file on your computer. Confirm the filename before downloading. Select **Next** in the tutorial to continue."},
      {path:playgroundPath,selector:'#run',allow:'#run,#editor',title:"Run a program",body:"Click Run code to check and run what you wrote. Try changing the code or giving it different inputs."},
      {path:playgroundPath,selector:'#resultsPane',result:'console',title:"Playground console",body:"Look here to see what the last program printed. Reopen the terminal if you need to type input."},
      {path:playgroundPath,selector:'#resultsPane',result:'history',title:"Playground history",body:"See earlier runs and the code you used. These are separate from your lesson exercise results."},
      {path:playgroundPath,selector:'#resetLayout',allow:'#resetLayout',title:"Reset the Playground",body:"Reset layout puts the editor and output panels back to their original sizes. Your code stays saved."},
      {path:'#study',selector:'#accountMenu > summary',title:"You’re ready to code",body:"You can now choose what you want to learn. Open your profile to change Appearance or return to any part of this tutorial whenever you need help."}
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
  function clearPanelDock(){
    dockedPanel?.classList.remove('tour-panel-space');
    dockedPanel?.style.removeProperty('--tour-panel-height');
    dockedPanel=null;
    layer?.classList.remove('tour-panel-dock');
  }
  function place() {
    frame=0;
    if(!card)return;
    const nativeDialog=document.querySelector('dialog[open]');
    layer.classList.toggle('tour-native-dialog',Boolean(nativeDialog));
    if(nativeDialog||completeQuickAction())return;
    const next=card.querySelector('[data-tour-next]');
    next.disabled=mode==='quick'&&steps[index]?.loadExample==='lesson'&&!workspace?.scratch?.installEditor.value().trim();

    const visual=window.visualViewport;
    const vw=document.documentElement.clientWidth;
    const visibleTop=visual?.offsetTop||0;
    const visibleHeight=visual?.height||window.innerHeight;
    const visibleBottom=visibleTop+visibleHeight;
    const margin=12, gap=12;
    const minTop=visibleTop+margin, maxBottom=visibleBottom-margin;
    layer.style.setProperty('--tour-viewport-height',visibleHeight+'px');
    const sidebar=updateSidebarPreview(vw,visibleBottom,margin,gap);
    const header=document.querySelector('#protectedLab > .header');
    const hr=header?.getBoundingClientRect();
    const headerVisible=hr&&hr.bottom>visibleTop&&hr.top<visibleBottom;
    const inHeader=Boolean(header?.contains(target));
    const topLimit=headerVisible&&!inHeader?Math.max(visibleTop+8,hr.bottom+6):visibleTop+4;
    const bottomLimit=headerVisible&&inHeader?Math.min(visibleBottom-4,hr.bottom-2):visibleBottom-4;
    const panel=target?.matches('#resultsPane,#detailsPane,#codePane,#scratchPane,#scratchNotes,#scratchEditor,#editor')?target:null;
    let r=target?.isConnected?target.getBoundingClientRect():null;
    const naturalWidth=Math.min(465,vw-24);
    const hasSideSpace=r&&(r.left-gap-naturalWidth>=margin||r.right+gap+naturalWidth<=vw-margin);
    const dock=Boolean(panel&&!hasSideSpace&&!menuOpen);
    if(dock){
      if(dockedPanel!==panel){clearPanelDock();dockedPanel=panel;panel.classList.add('tour-panel-space');}
      layer.classList.add('tour-panel-dock');
      const panelTop=vw>850&&panel.closest('.workbench')?Math.max(topLimit,r.top):topLimit;
      const reserve=Math.max(110,Math.floor(maxBottom-card.offsetHeight-gap-panelTop-8));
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
      if(sidebar==='side'){left=boundLeft(rect.right+gap);top=boundTop(rect.top);}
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
  }
  function schedulePlace() { if(active && !frame) frame=requestAnimationFrame(place); }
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
      const option=document.createElement('button');
      option.type='button';option.className='tour-step-option';
      option.setAttribute('data-tour-step',String(i));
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
  function display(rebuildWorkspace=false) {
    if(!active)return;
    closeStepMenu();
    clearSidebarDock();clearPanelDock();sidebarShowing=null;pendingAction=null;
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
    card.querySelector('[data-tour-count]').textContent=(mode==='quick'?'QUICK START · ':'STEP ')+(index+1)+' OF '+steps.length;
    card.querySelector('h2').textContent=step.title;
    setTourText(step.body);
    card.querySelector('[data-tour-editor-help]').hidden=!step.allow?.split(',').some(selector=>selector==='#editor'||selector==='#scratchEditor');
    card.querySelector('progress').max=steps.length;
    card.querySelector('progress').value=index+1;
    card.querySelector('[data-tour-percent]').textContent=Math.round((index+1)/steps.length*100)+'%';
    card.querySelector('[data-tour-prev]').disabled=index===0;
    const next=card.querySelector('[data-tour-next]');
    next.hidden=Boolean(step.choice||step.click||step.awaits);
    next.textContent=index===steps.length-1?'Done':(step.next||'Next →');
    const load=card.querySelector('[data-tour-load]');
    load.hidden=!step.loadExample;
    load.textContent=step.loadExample==='exercise'?'Use practice code':'Use example';
    card.querySelector('[data-tour-content]').scrollTop=0;

    place();
    target?.scrollIntoView({block:step.whole||dockedPanel?'start':'center',inline:'nearest',behavior:'instant'});
    place();schedulePlace();
    const focus=step.choice?document.querySelector('#view .language-card-active a.language-open')
      :step.click?document.querySelector(step.click)
      :step.awaits?target:next.disabled?load:next;
    (focus||card.querySelector('h2')).focus({preventScroll:true});
  }
  function loadExample(){
    const step=steps[index];
    const scratch=step.loadExample==='lesson';
    const w=scratch?workspace?.scratch:workspace;
    if(!w?.installEditor)return;
    const current=w.installEditor.value();
    if(current.trim()&&(scratch||current!==starter)){
      setTourText(step.body+'\n\nYour editor already has code. To load the example, first clear the code in this tutorial editor.');
      schedulePlace();return;
    }
    const example=document.querySelector(demoExample)?.textContent||tutorialDraft.files['main.c'];
    if(!example.trim()){
      setTourText(step.body+'\n\nType your answer directly in the exercise editor.');
      return;
    }
    w.installEditor.set(example);
    w.files[w.file]=example;
    if(scratch){
      saveDraft(w);
      advance();
    }else{
      draftChanged(w);
      setTourText(step.body+'\n\nPractice code loaded. Edit the message, then select **Next**.');
      document.querySelector('#editor textarea')?.focus({preventScroll:true});
      schedulePlace();
    }
  }
  function completeQuickAction(){
    if(!pendingAction)return false;
    const {kind,w,history,previousOutput}=pendingAction;
    if(w!==(kind==='run'?workspace?.scratch:workspace)){pendingAction=null;return false;}
    if(w.job)return false;
    if(w.data.history[0]===history&&(kind!=='run'||w.consoleOutput===previousOutput))return false;
    pendingAction=null;
    const worked=kind==='run'?w.consoleOutput.includes('[Program exited: 0]'):!w.data.history[0]?.summary.includes('unavailable');
    if(worked){advance();return true;}
    setTourText(steps[index].body+'\n\n'+(kind==='run'
      ?'Read the compiler or runner message in Practice output. Update your code and select Run code again.'
      :'Some tests could not run. Review the diagnostics and select Check code again.'));
    return false;
  }
  function advance(){
    if(index===steps.length-1){end(true);return;}
    index++;display();
  }
  function end(completed=false) {
    if(!card)return;
    const wasActive=active;
    const destination=completed?(mode==='quick'?steps[0].path:'#study'):origin;
    active=false;pendingAction=null;
    clearSidebarDock();clearPanelDock();sidebarShowing=null;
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
    layer.remove();layer=card=halo=target=null;
    write(key,true);
    if(catalogSnapshot){Object.assign(catalog,catalogSnapshot);catalogSnapshot=null;}
    if(wasActive){
      if(location.hash===destination)route();else navigate(destination);
    }
    tutorialDraft=null;mode=null;
    document.querySelector('#accountMenu > summary')?.focus({preventScroll:true});
  }
  function onPick(event) {
    if(!card||preparing||card.contains(event.target)||document.querySelector('dialog[open]'))return;
    if(!active){event.preventDefault();event.stopImmediatePropagation();return;}
    if(menuOpen){event.preventDefault();event.stopImmediatePropagation();closeStepMenu(true);return;}
    const step=steps[index];
    if(step.choice){
      const link=event.target.closest?.('#view .language-card-active a.language-open[href]');
      const selected=link&&languageCourses.find(c=>c.available&&link.getAttribute('href')==='#language/'+c.id);
      event.preventDefault();event.stopImmediatePropagation();
      if(!selected){
        if(event.target.closest?.('#view .language-card'))card.querySelector('[data-tour-text]').textContent='That course is planned. Choose an available course to continue the tutorial.';
        return;
      }
      steps=listSteps(selected.id);advance();return;
    }
    if(step.click){
      const clicked=event.target.closest?.(step.click)||(step.clickArea&&event.target.closest?.(step.selector)?document.querySelector(step.click):null);
      event.preventDefault();event.stopImmediatePropagation();
      if(clicked){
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
      if(step.awaits&&event.target.closest(step.selector)){
        const w=step.awaits==='run'?workspace?.scratch:workspace;
        if(w&&!w.job)pendingAction={kind:step.awaits,w,history:w.data.history[0],previousOutput:w.consoleOutput};
      }
      return;
    }
    event.preventDefault();event.stopImmediatePropagation();
  }
  function onExternalNavigation(){if(card)end();}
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
      else if(focused?.closest(editors))card.querySelector('[data-tour-toggle]').focus({preventScroll:true});
      else end();
      return;
    }
    if(nativeDialog)return;
    if(e.key==='F6'&&active&&focused?.closest(editors)){
      e.preventDefault();e.stopImmediatePropagation();
      card.querySelector('[data-tour-toggle]').focus({preventScroll:true});return;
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
    const options=visibleControls([...roots,card]);
    const pos=options.indexOf(focused);
    if(!options.length)return;
    e.preventDefault();
    const next=pos<0?(e.shiftKey?options.length-1:0):(pos+(e.shiftKey?-1:1)+options.length)%options.length;
    options[next].focus();
  }
  function beginTour(choice){
    if(active&&mode!=='quick')return;
    if(!active){
      catalogSnapshot={...catalog,expanded:new Set(catalog.expanded)};
      tutorialDraft={score:null,history:[],files:{'main.c':''},file:'main.c'};
      active=true;
    }
    mode=choice;steps=listSteps('c',choice);index=0;
    card.classList.remove('tour-chooser');
    card.querySelector('[data-tour-choices]').hidden=true;
    card.querySelector('[data-tour-toggle]').hidden=false;
    card.querySelector('.tour-progress').hidden=false;
    card.querySelector('footer').hidden=false;
    card.querySelector('[data-tour-skip]').textContent='Skip tour';
    display(true);
  }
  function start({automatic=false}={}) {
    if(card||document.querySelector('dialog[open]')||(automatic&&read(key,false)))return false;
    origin=location.hash||'#study';menuOpen=false;target=null;
    document.getElementById('accountMenu').open=false;
    layer=document.createElement('div');layer.className='codezario-tour';
    layer.innerHTML=`
      <div class="tour-blocker" aria-hidden="true"></div>
      <div class="tour-halo" aria-hidden="true" hidden></div>
      <section class="tour-card tour-chooser" role="dialog" aria-modal="true" aria-labelledby="codezarioTourTitle" aria-describedby="codezarioTourText">
        <header>
          <button type="button" class="tour-step-toggle quiet" data-tour-toggle aria-expanded="false" aria-controls="tourStepMenu" hidden>
            <span data-tour-count></span>
            <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" fill="none"><path d="m4 6 4 4 4-4" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </button>
          <button type="button" class="tour-skip quiet small" data-tour-skip>Skip tutorial</button>
        </header>
        <div id="tourStepMenu" class="tour-step-menu" data-tour-menu hidden aria-label="Tutorial steps">
          <label class="sr-only" for="tourStepSearch">Find a tutorial step</label>
          <input type="search" id="tourStepSearch" placeholder="Find a tutorial step" autocomplete="off" data-tour-search>
          <div class="tour-step-list" data-tour-list></div>
          <button type="button" class="quiet small" data-tour-full>Open full tutorial</button>
        </div>
        <div class="tour-progress" hidden><progress aria-label="Tutorial progress"></progress><span data-tour-percent aria-hidden="true">0%</span></div>
        <div class="tour-content" data-tour-content>
          <h2 id="codezarioTourTitle" tabindex="-1">Website tutorial</h2>
          <p id="codezarioTourText" data-tour-text>Try your first C program and check an exercise in nine steps, or explore the full CodeZario walkthrough.</p>
          <p class="tour-editor-help" data-tour-editor-help hidden></p>
          <div class="tour-choices" data-tour-choices>
            <button type="button" class="primary" data-tour-mode="quick">Quick Start</button>
            <button type="button" class="quiet" data-tour-mode="full">Full tutorial</button>
          </div>
        </div>
        <footer hidden>
          <button type="button" class="quiet" data-tour-prev>← Back</button>
          <button type="button" class="quiet" data-tour-load hidden></button>
          <button type="button" class="primary" data-tour-next>Next →</button>
        </footer>
      </section>`;
    document.body.append(layer);card=layer.querySelector('.tour-card');halo=layer.querySelector('.tour-halo');
    card.querySelector('[data-tour-editor-help]').textContent=editorHelp;
    card.querySelector('[data-tour-toggle]').onclick=()=>{
      card.querySelector('[data-tour-full]').hidden=mode!=='quick';
      toggleStepMenu();
    };
    card.querySelector('[data-tour-search]').oninput=e=>drawStepMenu(e.target.value);
    card.querySelector('[data-tour-skip]').onclick=()=>end(false);
    card.querySelector('[data-tour-prev]').onclick=()=>{if(index>0){index--;display();}};
    card.querySelector('[data-tour-next]').onclick=advance;
    card.querySelector('[data-tour-load]').onclick=loadExample;
    card.querySelector('[data-tour-full]').onclick=()=>beginTour('full');
    card.querySelectorAll('[data-tour-mode]').forEach(button=>{button.onclick=()=>beginTour(button.dataset.tourMode);});
    window.addEventListener('resize',schedulePlace);
    window.visualViewport?.addEventListener('resize',schedulePlace);
    window.visualViewport?.addEventListener('scroll',schedulePlace);
    document.addEventListener('scroll',schedulePlace,true);
    document.addEventListener('keydown',onKey,true);
    document.addEventListener('click',onPick,true);
    window.addEventListener('hashchange',onExternalNavigation);
    tracker=setInterval(schedulePlace,120);
    place();card.querySelector('[data-tour-mode="quick"]').focus({preventScroll:true});
    return true;
  }
  window.CodeZarioTour={start,get active(){return active;},get scratchDraft(){return active?tutorialDraft:null;}};
})();
