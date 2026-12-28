import json,re,html,sys,os
from html.parser import HTMLParser
S=os.path.dirname(os.path.abspath(__file__))+'/'
D=json.load(open(S+'items.json')); BUD=130000
KEEP='code|b|strong|em|ul|ol|li|p|br|pre'
L={'he':dict(dir='rtl',ans='תשובה',exp='הסבר',hint='רמז',all='כל התרגילים בדף',b='מתחילים',m='בינוני',a='מתקדמים',upd=''),'en':dict(dir='ltr',ans='Answer',exp='Explanation',hint='Hint',all='All exercises on this page',b='Beginner',m='Intermediate',a='Advanced'),'zh':dict(dir='ltr',ans='答案',exp='讲解',hint='提示',all='本页全部练习',b='初级',m='中级',a='高级')}
EMO=re.compile('[\U0001F1E6-\U0001FAFF\u2600-\u27BF\uFE0F\u200d]')
def rich(s):
    s=EMO.sub('',str(s or '')).strip(); s=re.sub(r'<(script|style|svg)\b.*?</\1>','',s,flags=re.S)
    s=re.sub(r'`([^`\n]+)`',lambda m:'<code>'+m[1]+'</code>',s)
    s=re.sub(r'\*\*(.+?)\*\*',r'<b>\1</b>',s)
    out=[];p=0
    for m in re.finditer(r'</?([a-zA-Z][a-zA-Z0-9]*)(?:\s[^<>]*)?/?>',s):
        out.append(txt(s[p:m.start()])); t=m[1].lower(); cl=m[0][1]=='/'
        if re.fullmatch(KEEP,t): out.append(f'</{t}>' if cl else f'<{t}>')
        elif t in('div','h1','h2','h3','h4','h5','tr','table'): out.append(' ')
        elif t in('span','i','a','u','small','td','th','tbody','thead','sub','sup','mark','kbd','section'): out.append(' ' if t[0]=='t' else '')
        else: out.append(txt(m[0]))
        p=m.end()
    out.append(txt(s[p:])); r=''.join(out)
    # balance simple tags
    for t in ('p','ul','ol','li','pre'):
        if r.count(f'<{t}>')!=r.count(f'</{t}>'): r=re.sub(f'</?{t}>',' ',r)
    for t in ('code','b','strong','em'):
        if r.count(f'<{t}>')!=r.count(f'</{t}>'): r=re.sub(f'</?{t}>','',r)
    return r.strip()
def txt(s): return html.escape(html.unescape(s),quote=False)
def plain(s): return re.sub(r'\s+',' ',re.sub(r'<[^>]+>',' ',s)).strip()
def codeh(s,tag): 
    s=str(s)
    if tag: s=html.unescape(re.sub(r'</?span\b[^>]*>','',s))
    return '<pre dir="ltr"><code>'+html.escape(s.strip('\n'),quote=False)+'</code></pre>'
def wrap(r): return r if re.search(r'<(p|ul|ol|pre)>',r) else f'<p>{r}</p>'
CODEY=re.compile(r"^\s*(SELECT|WITH|CREATE|INSERT|UPDATE|DELETE|DROP|ALTER|df|pd\.|EVALUATE)\b.*",re.S)
def item(x,l,n):
    t=rich(x.get('t')); q=rich(x.get('q')); T=L[l]; o=''
    if t: o+=f'<h3>{plain(t)}</h3>'+(wrap(q) if q else '')
    elif q: o+=(f'<h3>{plain(q)}</h3>' if '<ul>' not in q and len(plain(q))<220 else wrap(q))
    if x.get('th'): o+=wrap(rich(x['th']))
    if x.get('c'): o+=codeh(x['c'],0)
    a=x.get('a')
    if a not in (None,''):
        heb=re.search('[א-ת\u4e00-\u9fff]',re.sub(r"'[^']*'",'',str(a)))
        if x.get('code') or ('\n' in str(a) and CODEY.match(str(a)) and not heb): o+=codeh(a,x.get('tag'))
        else: o+=f'<p><strong>{T["ans"]}:</strong> {rich(a)}</p>'
    if x.get('h') and plain(rich(x['h']))!=plain(q): o+=f'<p>{T["hint"]}: {plain_code(x["h"])}</p>'
    if x.get('e'): o+=wrap(rich(x['e']))
    return o
def plain_code(s): return re.sub('</?(p|ul|ol|li|br|pre)>',' ',rich(s)).strip()
class Pos(HTMLParser):
    def __init__(s): super().__init__(convert_charrefs=False); s.st=[];s.n=0;s.inb=False;s.pos=None
    VOID={'br','img','input','meta','link','hr','source','path','col','wbr','area','base','embed','track','param'}
    def handle_starttag(s,t,a):
        if t=='body': s.inb=True;return
        if not s.inb or s.pos: return
        if t=='script' and not s.st and s.n>=8: s.pos=s.getpos()
        if t not in s.VOID: s.st.append(t)
        s.n+=1
    def handle_endtag(s,t):
        if s.inb and t in s.st:
            while s.st.pop()!=t: pass
def find(s):
    p=Pos(); p.feed(s)
    if not p.pos: return None
    ls=s.split('\n'); return sum(len(x)+1 for x in ls[:p.pos[0]-1])+p.pos[1]
HEAD='''<!-- prerender:head -->
<script>document.documentElement.classList.add('has-js')</script>
<style>.has-js .prerender{display:none}.prerender{max-width:900px;margin:2rem auto;padding:1rem 1.25rem;line-height:1.75}.prerender pre{overflow-x:auto;padding:.75rem;border:1px solid rgba(127,127,127,.35);border-radius:8px}</style>
<noscript><style>html,body{overflow:auto!important;height:auto!important}</style></noscript>
<!-- /prerender:head -->
'''
def strip(s):
    s=re.sub(r'<!-- prerender:head -->.*?<!-- /prerender:head -->\n','',s,flags=re.S)
    return re.sub(r'<!-- prerender:start -->.*?<!-- prerender:end -->\n','',s,flags=re.S)
if __name__=='__main__':
    for f,r in D.items():
        it=r.get('items') or []; l=f[:2] if f[2]=='/' else 'he'; T=L[l]
        base=f.split('/')[-1]
        raw=json.dumps(it,ensure_ascii=False)
        if not it: continue
        if l!='he':
            k=[x for x in it if len(re.findall('[א-ת]',json.dumps(x,ensure_ascii=False)))<8]
            if len(k)<len(it)*.9: print('HEB dropped',f,len(it)-len(k))
            it=k
            if not it: continue
        for x in it:
            if x.get('raw'):
                o=x['raw']; x.update(q=o['question'],a=o.get('hintCode',''),code=1,h=o.get('hintText',''),e=(o.get('explanation') or '')+' '+(o.get('insight') or ''))
            if base.startswith('simulator-'): x['g']=T[x['g']]
            if base=='pandas-100.html': x['g']=''
        s=strip(open(f,newline='',encoding='utf8').read())
        title=html.unescape(re.search(r'<title>(.*?)</title>',s,re.S)[1]).split(' | ')[0]; desc=html.unescape(re.search(r'name="description"[^>]*content="([^"]*)',s)[1])
        R=[item(x,l,i) for i,x in enumerate(it)]
        bud=45000 if base=='python-simulator.html' else BUD
        tot=sum(len(z.encode()) for z in R); n=len(R)
        if tot<=bud: full=set(range(n))
        else:
            k=int(n*bud/tot); full={round(i*n/k) for i in range(k)}
        body='';g=None
        for i in sorted(full):
            if i>=n: continue
            if it[i].get('g')!=g and len(full)==n and it[i].get('g'): g=it[i]['g']; body+=f'<h2>{plain(rich(g))}</h2>\n'
            body+=R[i]+'\n'
        rest=''
        if len(full)<n:
            rest=f'<h2>{T["all"]} ({n})</h2>\n<ol>'+''.join(f'<li>{plain(rich(x.get("t") or x.get("q")))[:110]}</li>' for x in it)+'</ol>\n'
        H='h1' if '<h1' not in re.sub(r'<script.*?</script>','',s[s.index('<body'):],flags=re.S) else 'h2'
        block=f'''<!-- prerender:start -->
<div class="prerender" dir="{T['dir']}">
<{H}>{html.escape(title,quote=False)}</{H}>
<p>{html.escape(desc,quote=False)}</p>
{body}{rest}</div>
<script>document.querySelectorAll('.prerender').forEach(function(e){{e.remove()}})</script>
<!-- prerender:end -->
'''
        i=s.find('<!-- about:start -->'); i=i if i>0 else find(s)
        if not i: print('NOPOS',f); continue
        s=s[:i]+block+s[i:]
        s=re.sub(r'(<head[^>]*>\n?)',lambda m:m[1]+HEAD,s,count=1)
        open(f,'w',newline='',encoding='utf8').write(s)
        print(f,n,'full',len(full),'kb',len(block.encode())//1000)
