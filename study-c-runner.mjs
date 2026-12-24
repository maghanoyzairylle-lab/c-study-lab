import { WorkerHost, commandsForRuntime, fetchWASIFS } from './vendor/runno/runno.js';

const MAX_SOURCE = 24_000;
const MAX_INPUT = 7000;
const MAX_OUT = 32768;
const text = new TextEncoder();
const jobs = new Map();
const pendingBatch = new Set();
let sysroot;
// Small in-page cache keyed by exact source and header contents. Never cache failed compilations.
const compiledPrograms = new Map();
// Fetch the two large compiler modules before starting their CPU deadline.
const compilerAssets = new Map();
async function loadCompilerAsset(job, url) {
  if (compilerAssets.has(url)) return compilerAssets.get(url);
  const previous = job.phase;
  job.phase = 'loading';
  const controller = new AbortController();
  job.cancelLoad = () => controller.abort();
  const timer = setTimeout(() => controller.abort(), 300_000);
  try {
    const response = await fetch(url, {signal:controller.signal});
    if (!response.ok) throw new Error('Compiler download returned HTTP ' + response.status + '.');
    const data = await response.blob();
    if (job.stopped) throw new Error(job.reason);
    const binary = data.type === 'application/wasm' ? data : new Blob([data], {type:'application/wasm'});
    compilerAssets.set(url,binary);
    job.phase = previous;
    return binary;
  } catch (error) {
    if (job.stopped) throw new Error(job.reason);
    throw new Error('The compiler download did not finish. Check your connection and try again.');
  } finally {
    clearTimeout(timer);
    job.cancelLoad = null;
  }
}
const CACHE_LIMIT = 4;
const CACHE_MAX_BYTES = 8 * 1024 * 1024;
function cachedProgram(key) {
  const hit = compiledPrograms.get(key);
  if (hit) { compiledPrograms.delete(key); compiledPrograms.set(key, hit); }
  return hit;
}
function rememberProgram(key, program) {
  if (program.content.byteLength > CACHE_MAX_BYTES) return;
  compiledPrograms.set(key, program);
  while (compiledPrograms.size > CACHE_LIMIT) compiledPrograms.delete(compiledPrograms.keys().next().value);
}
const available = () => Boolean(window.crossOriginIsolated && typeof SharedArrayBuffer === 'function');
const system = () => sysroot ||= fetchWASIFS(new URL('./vendor/runno/langs/clang-fs.tar.gz', import.meta.url).href).catch(error => { sysroot=null; throw error; });
const clock = () => new Date();
const validFilename = /^[a-zA-Z0-9_-]{1,44}\.[ch]$/;
const validProgramLabel = /^[a-zA-Z0-9_-]{1,46}\.c$/;
const validHeaderFilename = /^[a-zA-Z0-9_-]{1,46}\.h$/;

function plainTerminalText(value) {
  return value
    .replace(/(?:\x1b\]|\x9d)[^\x07\x1b\x9c]*(?:\x07|\x1b\\|\x9c)/g, '')
    .replace(/(?:\x1b[PX^_]|[\x90\x98\x9e\x9f])[^\x1b\x9c]*(?:\x1b\\|\x9c)/g, '')
    .replace(/(?:\x1b\[|\x9b)[0-?]*[ -/]*[@-~]|\x1b[ -/]*[@-Z\\-_]/g, '');
}

function filesFS(files, filename, programPath) {
  if (!files || typeof files !== 'object' || !Object.hasOwn(files,'main.c')) throw new Error('Provide main.c.');
  if (typeof filename !== 'string' || !validProgramLabel.test(filename) ||
      (programPath !== 'main.c' && Object.hasOwn(files, programPath))) {
    throw new Error('Use a valid .c filename for the selected program.');
  }
  const rows=Object.entries(files);
  if(rows.length>10) throw new Error('Use up to ten files.');
  return Object.fromEntries(rows.map(([name,contents])=>{
    const validName = validFilename.test(name) || validHeaderFilename.test(name);
    if (!validName || typeof contents !== 'string' || text.encode(contents).length > MAX_SOURCE) {
      throw new Error('Use short .c and .h filenames and files under 24 KB.');
    }
    // WASI stdout may be buffered even for a terminal. Initialize unbuffered
    // output before main, preserving learner source and diagnostic line numbers.
    const source = name==='main.c' ? '#include <stdio.h>\n__attribute__((constructor)) static void __codezario_unbuffered_stdio(void) { setvbuf(stdout, NULL, _IONBF, 0); }\n#line 1 "' + filename + '"\n' + contents : contents;
    const path = name==='main.c' ? programPath : name;
    return ['/'+path,{path,mode:'string',content:source,timestamps:{access:clock(),modification:clock(),change:clock()}}];
  }));
}
function createJob() {
  return {output:'',diagnostic:'',transcript:'',done:false,exit:null,host:null,stopped:false,queue:[],queuedBytes:0,reason:null,phase:'loading'};
}
function stop(job, reason) {
  if (job.stopped || job.done) return;
  job.stopped=true; job.reason=reason;
  job.cancelLoad?.();
  try { job.host?.kill(); } catch {}
}
function write(job, key, chunk) {
  if (job.stopped) return;
  const room=MAX_OUT-job.transcript.length;
  const bounded=String(chunk).slice(0,Math.max(0,room));
  if(key!=='input') job[key]+=bounded;
  job.transcript+=bounded;
  if(String(chunk).length>room) stop(job,'Output limit reached.');
}
function snapshot(job) {
  return { output:job.output, diagnostic:plainTerminalText(job.diagnostic), transcript:plainTerminalText(job.transcript),
    done:job.done, exit:job.exit, phase:job.phase, outcome:job.outcome };
}
async function consumeInput(job, host, eof) {
  const view=new DataView(host.stdinBuffer);
  while(!job.stopped && !job.done && job.host===host) {
    if (view.getInt32(0)===0) {
      const line=job.queue.shift();
      if(line!==undefined) {
        job.queuedBytes-=text.encode(line).length;
        await host.pushStdin(line);
      } else if(eof) { await host.pushEOF(); break; }
    }
    await new Promise(resolve=>setTimeout(resolve,40));
  }
}
async function one(job, command, fs, seconds, inputMode) {
  if(job.stopped) throw new Error(job.reason);
  let blob;
  try {
    const target=command.fsPath
      ? (blob=URL.createObjectURL(new Blob([fs[command.fsPath].content],{type:'application/wasm'})))
      : (blob=URL.createObjectURL(await loadCompilerAsset(job,command.binaryURL)));
    if(job.stopped) throw new Error(job.reason);
    const host=job.host=new WorkerHost(target,{
      args:[command.binaryName,...(command.args||[])],env:{},fs,isTTY:inputMode==='interactive',
      stdout:chunk=>write(job,inputMode?'output':'diagnostic',chunk),
      stderr:chunk=>write(job,'diagnostic',chunk)
    });
    const run=host.start();
    const deadline=setTimeout(()=>stop(job, inputMode ? 'Time limit reached.' : 'Compiler preparation timed out. Try again.'),seconds*1000);
    if(inputMode) void consumeInput(job,host,inputMode==='batch').catch(()=>{});
    try { return await run; }
    finally { clearTimeout(deadline); if(job.host===host) job.host=null; }
  } finally { if(blob) URL.revokeObjectURL(blob); }
}
async function execute(job, files, inputMode, filename) {
  try {
    // Older drafts allowed a 48-character tab name. Keep its source label while using a short file on disk.
    const programPath = typeof filename === 'string' && validFilename.test(filename) ? filename : 'main.c';
    const sources=filesFS(files, filename, programPath);
    const key=JSON.stringify([filename, Object.entries(files).sort(([a],[b])=>a.localeCompare(b))]);
    const template=commandsForRuntime('clang','/'+programPath);
    let program=cachedProgram(key);
    if(!program) {
      job.phase='loading';
      const base=await Promise.race([system(),new Promise((_,reject)=>{
        job.cancelLoad=()=>reject(new Error(job.reason));
        job.loadTimer=setTimeout(()=>reject(new Error('The compiler download did not finish. Check your connection and try again.')),90000);
      })]).finally(()=>{
        clearTimeout(job.loadTimer);
        job.cancelLoad=null;
      });
      if(job.stopped) throw new Error(job.reason);
      job.phase='compiling';
      const [compile,link]=template.prepare;
      const entries=Object.keys(sources).filter(name=>name.endsWith('.c'));
      const objects=[];
      for(const [index,path] of entries.entries()) {
        const object='/unit-'+index+'.o';
        const result=await one(job,{...compile,args:compile.args.slice(0,-2).concat(object,path)}, {...base,...sources}, 12);
        if(result.exitCode!==0 || !result.fs[object]) {job.exit=result.exitCode||1;return;}
        objects.push(result.fs[object]);
      }
      job.phase='linking';
      const filesForLink={...base,...Object.fromEntries(objects.map((f,j)=>['/unit-'+j+'.o',f]))};
      const linker={...link,args:link.args.flatMap(arg=>arg==='/program.o'?objects.map((_,i)=>'/unit-'+i+'.o'):arg==='-lc'?['-lc','-lm']:[arg])};
      const built=await one(job,linker,filesForLink,12);
      if(built.exitCode!==0||!built.fs['/program.wasm']) {job.exit=built.exitCode||1;return;}
      program=built.fs['/program.wasm'];
      rememberProgram(key, program);
    }
    // Each input gets a new process and its own executable bytes.
    job.phase='running';
    const executable={...program,content:program.content.slice()};
    const run=await one(job,template.run,{'/program.wasm':executable}, inputMode==='batch'?6:90,inputMode);
    job.exit=run.exitCode;
  } catch(error) {
    job.exit=job.reason?.includes('Time limit')?124:1;
    const message=job.reason||error?.message||'Compiler failed.';
    job.diagnostic+=message+'\n'; job.transcript+='\n'+message+'\n';
  } finally {
    if (job.reason === 'Stopped.') job.outcome = 'stopped';
    else if (job.exit === 0) job.outcome = 'exit';
    else if (job.phase === 'running') job.outcome = 'runtime';
    else if (!job.stopped && ['compiling', 'linking'].includes(job.phase)) job.outcome = 'compile';
    else job.outcome = 'unavailable';
    job.phase='done';job.done=true;job.ended=Date.now();
  }
}
async function request(path, body={}) {
  if(path==='/api/status') return {interactive:available()};
  if(!available()) throw new Error('This browser cannot start the isolated C runner. Use a current desktop browser.');
  if(path==='/api/prewarm') { void system().catch(()=>{}); return {ok:true}; }
  for(const [id,job] of jobs) if(job.done && Date.now()-job.ended>120000) jobs.delete(id);
  if(path==='/api/batch'||path==='/api/start') {
    if([...pendingBatch, ...jobs.values()].some(job=>!job.done && !job.stopped)) throw new Error('Finish your current run first.');
    const job=createJob();
    const filename=body.filename ?? 'main.c';
    const mode=path==='/api/batch'?'batch':'interactive';
    if(mode==='batch') {
      const input=body.input??'';
      if(typeof input!=='string'||text.encode(input).length>MAX_INPUT) throw new Error('Input is too long.');
      const signal = body.signal;
      signal?.throwIfAborted();
      if(input) {job.queue.push(input);job.queuedBytes=text.encode(input).length;}
      const cancel = () => stop(job, 'Stopped.');
      signal?.addEventListener('abort', cancel, { once: true });
      pendingBatch.add(job);
      try {await execute(job,body.files,mode,filename);return snapshot(job);}
      finally {
        signal?.removeEventListener('abort', cancel);
        pendingBatch.delete(job);
      }
    }
    const id=crypto.randomUUID(); jobs.set(id,job);
    void execute(job,body.files,mode,filename);
    return {id};
  }
  const id=path.startsWith('/api/run/')?path.slice('/api/run/'.length):body.id;
  const job=jobs.get(id);
  if(!job) throw new Error('That run has expired.');
  if(path==='/api/stop') {if(!job.done) stop(job,'Stopped.');return {ok:true};}
  if(path==='/api/input') {
    if(job.done||job.stopped) throw new Error('The run is no longer accepting input.');
    const line=body.line;
    if(typeof line!=='string'||/[\r\n]/.test(line)) throw new Error('Send one input line.');
    const bytes=text.encode(line+'\n').length;
    if(bytes+job.queuedBytes>MAX_INPUT) throw new Error('Input buffer is full.');
    job.queue.push(line+'\n');job.queuedBytes+=bytes;
    write(job,'input',line+'\n');
    return {ok:true};
  }
  if(path.startsWith('/api/run/')) return snapshot(job);
  throw new Error('Unknown runner action.');
}
export {request,available};


