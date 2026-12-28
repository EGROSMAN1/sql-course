const {chromium}=require('playwright');const fs=require('fs');const http=require('http');
const root=process.argv[2];const srv=http.createServer((q,r)=>{const f=root+decodeURIComponent(q.url.split('?')[0]);if(!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':f.endsWith('.html')?'text/html; charset=utf-8':f.endsWith('.js')?'text/javascript':'application/octet-stream'});r.end(fs.readFileSync(f))}).listen(8766);
const base='interview-telecom case_study_simulator_v2 practice course python-course pandas-course quiz quiz-beginner quiz-medium quiz-advanced2 quiz-expert quiz-pandas quiz-python-100 pbi-quiz tirgul-kurs tirgul-kurs-2 tirgul-kurs-3 tirgul-kurs-4 tirgul-kurs-5 tirgul-kurs-6 tirgul-kurs-7 pandas-100 sql-algorithms python-200 python-400 sql-basics-200 sql-advanced-400 sql-nba-500 sql-hollywood-1000 simulator-nw simulator-nba simulator-cl python-simulator quiz-pandas-100 python-playground dax-reference projects daily tags pbi-simulator simulator tirgul-makif interview-insurance case_study_simulator_insurance videos videos2 pandas-lesson python-lesson'.split(' ');
(async()=>{const b=await chromium.launch();const out={};
for(const L of ['','en/','zh/'])for(const p of base.filter(x=>!/^(case_study_simulator_insurance|videos2|pbi-quiz|dax-reference)$/.test(x))){const f=L+p+'.html';if(!fs.existsSync(root+'/'+f))continue;
const g=await b.newPage();await g.goto('http://localhost:8766/'+f).catch(()=>{});await g.waitForTimeout(500);
let r=await g.evaluate(([L,p])=>{const G=n=>{try{const v=(0,eval)(n);return v&&typeof v=='object'?v:null}catch(e){return null}};const lk=L=='en/'?'en':'he';let I=[];const A=x=>I.push(x);
const ex=(o,g)=>A({g,t:o.title||'',q:o.desc||o.q||o.text||o.task||'',a:o.solution||'',code:1,h:o.hint||'',e:Array.isArray(o.explanation)?o.explanation.map(x=>`${x.exp}`).join(' '):(o.explanation||o.explain||'')});
let v;
if(p.startsWith('tirgul-kurs')&&(v=G('DATA'))){for(const k of Object.keys(v))for(const o of v[k])A({g:o.t,q:o.q,c:o.code||'',a:o.o[0][0],e:o.sum,w:o.o[0][1]})}
else if(p=='practice'&&(v=G('lessons'))){v.forEach(l=>l.questions.forEach(q=>A({g:l.title,q:q.q,a:q.code,code:1,tag:1,e:q.hint})))}
else if(p=='course'&&(v=G('chapters'))){v.forEach(c=>{A({g:c.title,q:c.desc,a:c.syntax||'',code:1});(c.concepts||[]).forEach(x=>A({g:c.title,t:x.label,q:x.text}));(c.sections||[]).forEach(s=>(s.examples||[]).forEach(e=>A({g:c.title,t:e.title||e.label||e.t||'',q:e.desc||e.text||e.d||'',a:e.code||e.sql||e.c||'',code:1,tag:1})))})}
else if(/^(python|pandas)-course$/.test(p)&&(v=G(p.startsWith('py')?'PYTHON_COURSE':'PANDAS_COURSE'))){if(L)v.modules.forEach(m=>A({g:'',t:m.title,q:m.desc+' '+m.topics.map(t=>t.title).join('; ')+'.'}))}
else if(/^(python|pandas)-(course|lesson)$/.test(p)&&(v=G(p.startsWith('py')?'PYTHON_COURSE':'PANDAS_COURSE'))){v.modules.forEach(m=>m.topics.forEach(t=>{A({g:m.title,t:t.title,q:'',th:p.endsWith('lesson')||1?t.theory:''});t.exercises.forEach(e=>ex(e,m.title))}))}
else if(/^quiz/.test(p)&&(v=G('questions')||G('Q'))&&Array.isArray(v)){v.forEach(o=>{const op=o.options||o.o,c=o.correct??o.c;A({g:(o.section||o.topic||o.s||''),q:o.text||o.t||o.m||o.q,op,a:op&&op[c],e:o.explain||o.e||''})})}
else if(p=='quiz-python-100'&&(v=G('EXERCISES_100')))v.forEach(o=>ex(o,o.topic));
else if(p=='quiz-pandas-100'&&(v=G('PANDAS_QUIZ')))v.forEach(o=>ex(o,o.topic));
else if(p=='pandas-100'&&(v=G('DATA')))v.forEach(o=>A({g:o.cat,q:o.desc,a:o.code,code:1}));
else if(p=='sql-algorithms'&&(v=G('QUESTIONS')))v.forEach(o=>A({g:o.category,t:o.title,q:o.q,a:o.solution,code:1,e:o.logic}));
else if(v=G('PY400_EXERCISES')||G('PY200_EXERCISES')||G('SQL200_EXERCISES')){v.forEach(o=>ex(o,(o.tags||[])[0]||''))}
else if(/^simulator-/.test(p)&&(v=G('EX'))){for(const k of ['b','m','a'])(v[k]||[]).forEach(o=>A({g:k,q:o.t,a:o.s,code:1,h:o.h==o.t?'':o.h}))}
else if(p=='python-simulator'&&(v=G('SIM_EXERCISES')))v.forEach(o=>ex(o,o.topic_title));
else if(p=='python-playground'&&(v=G('EXERCISES')))v.forEach(o=>ex(o,o.track=='pandas'?'Pandas':'Python'));
else if(p=='projects'&&(v=G('GUIDED_PROJECTS')))(v[lk]||v.he).forEach(o=>{A({g:o.title,q:o.desc+' '+(o.datasetDesc||'')});o.steps.forEach(s=>A({g:o.title,t:s.title,q:(s.narrative||'')+' '+s.q,a:s.solution,code:1,h:s.hint}))});
else if(p=='daily'&&(v=G('DAILY_CHALLENGES')))(Array.isArray(v)?v:v[lk]).forEach(o=>ex({...o,desc:o.q},o.topic));
else if(p=='tags'&&(v=G('TAGS_DATA')))v.exercises.forEach(o=>A({g:o.course_label,t:o.title,q:o.module+': '+o.tags.join(', ')}));
else if(p=='pbi-simulator'&&(v=G('EXERCISES'))){v.forEach(o=>A({g:o.unit||'',t:o.title,q:[o.concept&&o.concept.body,o.scenario,o.desc].filter(Boolean).join(' '),a:o.solution||o.sol||o.answer||o.ans||'',code:1,h:o.hint||'',k:Object.keys(o).join()}))}
else if(/^(simulator|tirgul-makif)$/.test(p)&&(v=G('CATEGORIES')))v.forEach(c=>c.questions.forEach(o=>{const op=o.options||o.opts;A({g:c.title,q:o.q,op,a:o.solution||(op&&op[o.correct??o.answer??o.a??o.c])||(typeof o.answer=='string'?o.answer:'')||'',code:o.solution?1:0,h:o.hint||'',e:o.explain||o.explanation||'',k:Object.keys(o).join()})}))
else if(/^(interview-(insurance|telecom)|case_study_simulator_v2)$/.test(p)&&(v=G('STEPS')))v.forEach(o=>A({g:'',t:o.title,q:o.question,raw:o,k:Object.keys(o).join()}));
else if(/^videos/.test(p)&&(v=G('videos')))v.forEach(o=>A({g:o.cat||o.category||o.level||'',t:o.title||o.t,q:o.desc||o.d||'',k:Object.keys(o).join()}));
return {items:I}},[L,p]).catch(e=>({err:e.message.slice(0,200)}));
await g.close();out[f]=r;const it=r.items||[];console.log(f,it.length||'-',r.err||'',r.raw||'',it[1]?JSON.stringify(it[1]).slice(0,it.length?230:0):'')}
for(const L of ['','en/']){const rd=(f,re)=>{const l=fs.readFileSync(root+'/'+L+f,'utf8').split('\n').find(l=>re.test(l));return JSON.parse(l.trim().replace(re,'').replace(/;$/,''))};
out[L+'pbi-quiz.html']={items:rd('pbi-quiz.html',/^\s*var DATA = /).map(o=>{const x=o.o.find(z=>z[0]==o.a);return {g:o.t,q:o.q.replace(/^\d+\. /,''),op:o.o.map(z=>z[1]),a:x[1],e:o.e,html:1}})};
out[L+'dax-reference.html']={items:rd('dax-reference.html',/^\s*var DATA = /).map(o=>({g:o.c,t:o.n,q:o.p+(o.ret?(L?' Returns: ':' מחזירה: ')+o.ret:''),a:[o.s,...o.ex.map(z=>z[0])].join('\n\n'),code:1,tag:1,e:[o.note,...(o.trap||[])].filter(Boolean).map(z=>z.replace(/\.*$/,'')+'.').join(' '),html:1}))};}
fs.writeFileSync(__dirname+'/items.json',JSON.stringify(out));await b.close();srv.close()})()
