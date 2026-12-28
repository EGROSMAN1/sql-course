const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const only=process.argv.slice(2);
for(const p of only){const g=await b.newPage();await g.route(/fonts|gtag|googletag/,r=>r.abort());await g.goto('http://localhost:8790/'+p+'.html',{waitUntil:'domcontentloaded'});await g.waitForTimeout(9000);
const r=await Promise.race([g.evaluate(()=>{const G=n=>{try{return (0,eval)(n)}catch(e){return null}};const r=[];let n=0;
const X=G('EX');let d=G('db');
if(X&&d&&d.exec&&X.b){for(const k of ['b','m','a'])for(const o of X[k]||[]){n++;try{const z=d.exec(o.s);if(!z.length||!z[0].values.length)r.push(k+o.n+' EMPTY '+o.t.slice(0,60)+' :: '+o.s.slice(0,260))}catch(e){r.push(k+o.n+' ERR '+e.message+' :: '+o.s)}}return n+' bad:\n'+r.join('\n')}
return 'nodb '+typeof X+typeof d}),new Promise(z=>setTimeout(()=>z('TIMEOUT'),60000))]);console.log('==',p,r);await g.close()}await b.close();process.exit()})()
