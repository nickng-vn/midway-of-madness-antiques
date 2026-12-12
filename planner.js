const $=id=>document.getElementById(id);
const ALL=[...A.map(a=>({n:a[0],i:U+a[1],c:a[2],k:"Antique"})),...C.map(c=>({n:c[0],i:src(c[0]),c:c[1],k:"Sub-recipe"}))];
const ICON={};ALL.forEach(o=>ICON[o.n]=o.i);
const icon=n=>ICON[n]||src(n);
const qty=n=>S.qty[n]||1, opt=n=>S.opt[n]||0;

function flat(n,mult,depth,top,acc,isTop){
  const r=REC(n,isTop?opt(n):0);
  if(!r||depth<=0){const e=acc[n]||(acc[n]={name:n,n:0,f:new Set()});e.n+=mult;e.f.add(top);return}
  r.split("+").forEach(p=>{
    if(isScroll(p)){const k="Recipe: "+n,e=acc[k]||(acc[k]={name:"Recipe",label:"Recipe for "+n,n:0,f:new Set(),scroll:1});e.n+=mult;e.f.add(top);if(p!="Recipe")e.cost=+p.slice(1)}
    else flat(p,mult,depth-1,top,acc,false)});
}
function keysOf(n,isTop){const r=REC(n,isTop?opt(n):0);return r?r.split("+").flatMap(p=>isScroll(p)?["Recipe: "+n]:keysOf(p,false)):[n]}

/* ---------- graphical build tree ----------
   Antique icon on top, lines down to its components. Click a built item to open/close its
   components (components that have their own recipe open the same way). State is saved. */
const isOpen=p=>!!(S.open&&S.open[p]);
function tnode(o){
  const on=o.keys.filter(k=>S.owned[k]).length,st=on==o.keys.length?"all":on?"part":"none";
  const cls="tnode"+(o.kids?" has":" leaf")+(st=="all"?" done":"")+(o.root?" root":"")+(o.kids&&o.open?" opened":"");
  const attrs=o.kids?`data-t="${o.path}" role=button tabindex=0 aria-expanded="${!!o.open}"`:`data-lk="${o.keys.join("|")}" role=button tabindex=0`;
  return `<div class="${cls}" ${attrs}${o.hn?` data-hn="${o.hn}"`:""} title="${o.name}${o.note?" · "+o.note:""}${o.kids?(o.open?" (click to collapse)":" (click to see components)"):" (click to mark as owned)"}">
<label class=own title="I have this"><input type=checkbox data-ks="${o.keys.join("|")}" data-st="${st}" ${st=="all"?"checked":""} aria-label="Have ${o.name}"></label>
<span class=ic>${img(o.img,o.name)}${o.mult>1?`<b class=mult>×${o.mult}</b>`:""}</span>
<span class=lb>${o.name}${o.note?`<small>${o.note}</small>`:""}</span></div>`;
}
function tree(n,mult,path,isTop){
  const r=REC(n,isTop?opt(n):0);
  if(!r) return `<li class=tn>${tnode({path,img:icon(n),name:n,mult,keys:[n]})}</li>`;
  const keys=[...new Set(keysOf(n,isTop))],open=isTop?isOpen(path)||false:isOpen(path);
  const kids=open?`<ul class=tk>${r.split("+").map((p,i)=>isScroll(p)
    ?`<li class=tn>${tnode({path:path+"/"+i,img:U+X.Recipe,name:"Recipe",mult,keys:["Recipe: "+n],note:/^R\d/.test(p)?g(+p.slice(1))+"g":""})}</li>`
    :tree(p,mult,path+"/"+i,false)).join("")}</ul>`:"";
  return `<li class=tn>${tnode({path,img:icon(n),name:n,mult,keys,kids:1,open,root:isTop,hn:isTop?n:"",note:isTop?"":(COST[n]?g(COST[n])+"g":"")})}${kids}</li>`;
}
function builtPaths(n,path,isTop,out){
  const r=REC(n,isTop?opt(n):0);if(!r)return out;
  out.push(path);
  r.split("+").forEach((p,i)=>{if(!isScroll(p))builtPaths(p,path+"/"+i,false,out)});
  return out;
}
function drawLines(){
  document.querySelectorAll(".org").forEach(org=>{
    org.querySelector("svg")?.remove();
    const base=org.getBoundingClientRect(),sl=org.scrollLeft,st=org.scrollTop;
    let h="";
    org.querySelectorAll("li.tn").forEach(li=>{
      const kids=li.querySelectorAll(":scope>ul.tk>li.tn>.tnode>.ic");if(!kids.length)return;
      const pn=li.querySelector(":scope>.tnode").getBoundingClientRect();
      const x1=pn.left+pn.width/2-base.left+sl,y1=pn.bottom-base.top+st+1;
      kids.forEach(k=>{const r=k.getBoundingClientRect(),x2=r.left+r.width/2-base.left+sl,y2=r.top-base.top+st-1;
        h+=`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`});
    });
    if(h)org.insertAdjacentHTML("beforeend",`<svg class=lines width="${org.scrollWidth}" height="${org.scrollHeight}" aria-hidden=true>${h}</svg>`);
  });
}
addEventListener("resize",drawLines);
function card(n){
  const q=qty(n),alts=ALTS(n),acc={};flat(n,q,9,n,acc,true);
  const ks=Object.keys(acc),on=ks.filter(k=>S.owned[k]).length;
  const no=!canMake(S.hero,n),hs=heroesFor(n);
  return `<article class="pc${no?" nomake":""}">${no?`<p class=warn>Not in ${S.hero}'s antique pool: ${S.hero} can't build this.</p>`:""}<header data-hn="${n}">${img(icon(n),n)}<div class=ti><h3>${n}</h3><span class=cost>${g(COST[n]*q)} gold${q>1?` · ${q} × ${g(COST[n])}`:""}</span></div>
  <div class=qty><button data-q="${n}" data-d="-1" aria-label="Fewer ${n}">−</button><output>${q}</output><button data-q="${n}" data-d="1" aria-label="More ${n}">+</button></div>
  <button class=rm data-rm="${n}" aria-label="Remove ${n}">✕</button></header>
  ${alts.length>1?`<label class=opt>Build option <select data-o="${n}">${alts.map((a,i)=>`<option value=${i} ${i==opt(n)?"selected":""}>${a.split("+").map(p=>/^R\d/.test(p)?"Recipe "+g(+p.slice(1)):p).join(" + ")}</option>`).join("")}</select></label>`:""}
  <p class=prog><progress max=${ks.length} value=${on}></progress><span>${on}/${ks.length} collected</span></p>
  <details class=hl data-hl="${n}" ${S.hl&&S.hl[n]?"open":""}><summary>Heroes who can build this (${hs.length})</summary>${heroGroups(n).map(gr=>`${gr.label?`<h5>${gr.label} (${gr.heroes.length})</h5>`:""}<div class=hchips>${gr.heroes.map(h=>`<button class="hc${h==S.hero?" me":""}" data-hero="${h}" title="Filter the planner for ${h}">${h}</button>`).join("")}</div>`).join("")}</details>
  <div class=tb><button data-ex="${n}">Expand all</button><button data-co="${n}">Collapse all</button><span>Click an item to show its components</span></div>
  <div class=org><ul class=oroot>${tree(n,q,n,true)}</ul></div></article>`;
}
function srow(e,k){
  return `<label class=pr><input type=checkbox data-ks="${k}" ${S.owned[k]?"checked":""}>${img(e.scroll?U+X.Recipe:src(e.name),e.name)}<span><b>${e.n>1?e.n+"× ":""}${e.label||e.name}</b>${e.cost?` <em>${g(e.cost)}g</em>`:""}<small>for ${[...e.f].join(", ")}</small></span></label>`;
}
function heroUI(){
  const hs=$("hs");
  if(!hs.options.length)hs.innerHTML=`<option value="">All heroes</option>`+HEROES.map(h=>`<option value="${h}">${h} (${UNKNOWN.has(h)?"pool not published yet":heroCount(h)+" antiques"})</option>`).join("");
  if(!HEROES.includes(S.hero))S.hero="";
  hs.value=S.hero;
  const n=ALL.filter(o=>canMake(S.hero,o.n)).length,bad=S.plan.filter(x=>!canMake(S.hero,x)).length;
  $("hn").textContent=UNKNOWN.has(S.hero)?`${S.hero} is new: its antique pool hasn't been published yet, so every antique is shown. Check the in-game Learn tab for what it can really build.`:S.hero?`Showing ${n} of ${ALL.length} items ${S.hero} can build.${bad?` ${bad} planned item${bad>1?"s are":" is"} not in the pool.`:""}`:"Pick your hero to show only the antiques you can build.";
}
function render(){
  heroUI();
  const q=$("pq").value.trim().toLowerCase();
  $("pg").innerHTML=ALL.map(o=>`<button class=pick data-add="${o.n}" aria-pressed="${S.plan.includes(o.n)}" ${(q&&!o.n.toLowerCase().includes(q))||!canMake(S.hero,o.n)?"hidden":""}>${img(o.i,o.n)}<span>${o.n}<small>${o.k} · ${g(o.c)}g</small></span></button>`).join("");
  $("plan").innerHTML=S.plan.length?S.plan.map(card).join(""):`<p class=none>Nothing planned yet. Add items above.</p>`;
  const acc={};S.plan.forEach(n=>flat(n,qty(n),S.mode=="full"?9:1,n,acc,true));
  const ks=Object.keys(acc),parts=ks.filter(k=>!acc[k].scroll),sc=ks.filter(k=>acc[k].scroll);
  const done=ks.filter(k=>S.owned[k]).length;
  const gold=S.plan.reduce((t,n)=>t+COST[n]*qty(n),0),scg=sc.reduce((t,k)=>t+(acc[k].cost||0)*acc[k].n,0);
  $("shop").innerHTML=`<h2>Shopping list</h2>
  <div class=seg><button data-m=full aria-pressed=${S.mode=="full"}>Basic parts</button><button data-m=step aria-pressed=${S.mode=="step"}>Next step only</button></div>
  <dl class=tot><div><dt>Items</dt><dd>${S.plan.reduce((t,n)=>t+qty(n),0)}</dd></div><div><dt>Antique total</dt><dd>${g(gold)}g</dd></div><div><dt>Listed scrolls</dt><dd>${g(scg)}g</dd></div></dl>
  <p class=prog><progress max=${ks.length||1} value=${done}></progress><span>${done}/${ks.length}</span></p>
  ${S.plan.length?`<h4>Parts to buy</h4>${parts.map(k=>srow(acc[k],k)).join("")||"<p class=none>None.</p>"}${sc.length?`<h4>Recipe scrolls</h4>${sc.map(k=>srow(acc[k],k)).join("")}`:""}
  <div class=row><button id=cp>Copy list</button><button id=rs>Reset ticks</button><button id=cx>Clear plan</button></div>`:`<p class=none>Your list will appear here.</p>`}`;
  document.querySelectorAll("input[data-st=part]").forEach(i=>i.indeterminate=true);
  window._acc=acc;
  document.querySelectorAll(".pick").forEach(b=>b.dataset.hn=b.dataset.add);
  hideHover();drawLines();
}
document.addEventListener("click",e=>{
  const t=e.target,$c=s=>t.closest(s);let x;
  if(x=$c("[data-add]")){const n=x.dataset.add;S.plan=S.plan.includes(n)?S.plan.filter(v=>v!=n):[...S.plan,n]}
  else if(x=$c("[data-rm]")){S.plan=S.plan.filter(v=>v!=x.dataset.rm)}
  else if(x=$c("[data-q]")){const n=x.dataset.q;S.qty[n]=Math.min(9,Math.max(1,qty(n)+ +x.dataset.d))}
  else if(x=$c("[data-hero]")){S.hero=x.dataset.hero}
  else if($c(".own"))return;   // the checkbox has its own change handler
  else if(x=$c("[data-t]")){const p=x.dataset.t;S.open=S.open||{};if(S.open[p])delete S.open[p];else S.open[p]=1}
  else if(x=$c("[data-lk]")){const ks=x.dataset.lk.split("|"),all=ks.every(k=>S.owned[k]);ks.forEach(k=>S.owned[k]=!all)}
  else if(x=$c("[data-ex]")){S.open=S.open||{};builtPaths(x.dataset.ex,x.dataset.ex,true,[]).forEach(p=>S.open[p]=1)}
  else if(x=$c("[data-co]")){const n=x.dataset.co;Object.keys(S.open||{}).forEach(p=>{if(p==n||p.startsWith(n+"/"))delete S.open[p]})}
  else if(x=$c("[data-m]")){S.mode=x.dataset.m}
  else if($c("#rs")){S.owned={}}
  else if($c("#cx")){S.plan=[];S.owned={}}
  else if($c("#cp")){const a=window._acc,tx=Object.keys(a).map(k=>`${S.owned[k]?"[x]":"[ ]"} ${a[k].n}x ${a[k].label||a[k].name} (for ${[...a[k].f].join(", ")})`).join("\n");try{navigator.clipboard.writeText(tx);t.textContent="Copied"}catch(_){t.textContent="Copy failed"}return}
  else return;
  saveS();render();
});
document.addEventListener("change",e=>{
  const t=e.target;
  if(t.id=="hs"){S.hero=t.value}
  else if(t.dataset.ks){t.dataset.ks.split("|").forEach(k=>S.owned[k]=t.checked)}
  else if(t.dataset.o){S.opt[t.dataset.o]=+t.value}
  else return;
  saveS();render();
});
document.addEventListener("keydown",e=>{
  if(e.key!="Enter"&&e.key!=" ")return;
  const t=e.target.closest&&e.target.closest(".tnode");if(t&&e.target===t){e.preventDefault();t.click()}
});
$("plan").addEventListener("toggle",e=>{const d=e.target;if(d.dataset&&d.dataset.hl){S.hl=S.hl||{};if(d.open)S.hl[d.dataset.hl]=1;else delete S.hl[d.dataset.hl];saveS()}},true);
attachHover($("plan"),{anchor:el=>el.closest(".pc")||el});
attachHover($("pg"));
$("pq").oninput=render;
$("pk").open=!S.plan.length;
render();
