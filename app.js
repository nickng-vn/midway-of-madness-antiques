function chip(p){
  if(p=="Recipe") return `<figure>${img(U+X.Recipe,"Recipe")}<figcaption>Recipe</figcaption></figure>`;
  if(/^R\d+$/.test(p)) return `<figure>${img(U+X.Recipe,"Recipe")}<figcaption>Recipe<br>${g(+p.slice(1))}g</figcaption></figure>`;
  const k=LOOK[p]?` data-i="${p}" tabindex=0 role=button title="Show recipe"`:"";
  return `<figure${k}>${img(src(p),p)}<figcaption>${p}</figcaption></figure>`;
}
function recipe(r){
  const alts=r.split("|");
  return `<div class=recipe>`+alts.map((a,i)=>(alts.length>1?`<span class=alt>Option ${i+1}</span>`:"")+a.split("+").map(chip).join('<span class=plus>+</span>')).join("")+`</div>`;
}
function card(o){
  return `<details ${o.hn?`data-hn="${o.name}" `:""}data-n="${o.name.toLowerCase()}" data-t="${(o.recipe.replace(/[R\d|+]+/g," ")).toLowerCase()}" ${o.id?`id="${o.id}"`:""}>
<summary><div class=top>${img(o.icon,o.name)}<div><h3>${o.name}${o.tag?`<span class=tag>${o.tag}</span>`:""}</h3><span class=cost>${g(o.cost)} gold</span></div><button class=add data-p="${o.name}" aria-pressed="false">+ Plan</button></div>
${recipe(o.recipe)}
<div class=pool>${o.poolText}${o.pct!=null?`<i><b style="width:${o.pct}%"></b></i>`:""}</div></summary>
<div class=body><h4>Heroes who can build this (${o.heroes.length})</h4>${o.heroes.length==HEROES.length?`<p>All ${HEROES.length} heroes</p>`:heroGroups(o.name).map(gr=>`${gr.label?`<h5>${gr.label} (${gr.heroes.length})</h5>`:""}<div class=hchips>${gr.heroes.map(h=>`<span class=hc>${h}</span>`).join("")}</div>`).join("")}<h4>Stats</h4><ul>${o.stats.split("; ").map(s=>`<li>${s}</li>`).join("")}</ul>${o.desc?`<h4>Abilities</h4><p>${o.desc}</p>`:""}</div></details>`;
}
const AD=A.map(a=>({heroes:heroesFor(a[0]),name:a[0],icon:U+a[1],cost:a[2],pool:a[3],recipe:a[4],stats:a[5],desc:a[6],pct:a[3]/29*100,hn:1,poolText:a[0]=="Vambrace"?`Buildable by ${a[3]} of 29 heroes (${a[3]-2} as a step to Treads of Ermacor, 2 on its own)`:`In the pools of ${a[3]} of 29 heroes`,tag:a[0]=="Trident"?"not in achievement":""}));
const CD=C.map(c=>({heroes:heroesFor(c[0]),name:c[0],icon:src(c[0]),cost:c[1],pool:c[3],recipe:c[4],stats:c[5],desc:c[6],pct:null,poolText:`Upgrades into ${c[2]} (${c[3]} heroes)`,id:"c-"+c[0].replace(/\W/g,"")}));
let sort="name",all=[...AD,...CD];
function draw(){
  const q=document.getElementById("q").value.trim().toLowerCase();
  const by={name:(a,b)=>a.name.localeCompare(b.name),cost:(a,b)=>b.cost-a.cost,pool:(a,b)=>b.pool-a.pool}[sort];
  const f=l=>l.filter(o=>!q||o.name.toLowerCase().includes(q)||o.recipe.toLowerCase().includes(q)).sort(by);
  const put=(id,l)=>{const r=f(l);document.getElementById(id).innerHTML=r.length?r.map(card).join(""):`<p class=none>Nothing matches "${q}".</p>`};
  put("a",AD);put("c",CD);syncBtns();
}
document.getElementById("q").oninput=draw;
document.querySelectorAll("[data-s]").forEach(b=>b.onclick=()=>{sort=b.dataset.s;document.querySelectorAll("[data-s]").forEach(x=>x.setAttribute("aria-pressed",x===b));draw()});
let open=false;document.getElementById("tog").onclick=e=>{open=!open;document.querySelectorAll("details").forEach(d=>d.open=open);e.target.textContent=open?"Collapse all":"Expand all"};
addEventListener("hashchange",()=>{const d=document.getElementById(location.hash.slice(1));if(d)d.open=true});
const D=document.getElementById("d");let st=[];
function show(n){
  const r=LOOK[n].split("|")[0];
  D.innerHTML=`<h3>${n}</h3><span class=cost>Recipe</span><div class="recipe row">${r.split("+").map(chip).join('<span class=plus>+</span>')}</div><p class=note>${st.length>0?"":"Tap a dotted component to go deeper."}</p><div class=row>${st.length>0?'<button id="bk">Back</button>':""}<button id="cl">Close</button></div>`;
  D.querySelector("#cl").onclick=()=>D.close();
  const b=D.querySelector("#bk");if(b)b.onclick=()=>{st.pop();show(st.pop())};
  st.push(n);if(!D.open)D.showModal();
}
function pick(e){const f=e.target.closest("figure[data-i]");if(!f)return;if(e.type=="keydown"&&e.key!="Enter"&&e.key!=" ")return;e.preventDefault();if(!D.open)st=[];show(f.dataset.i)}
document.addEventListener("click",pick);document.addEventListener("keydown",pick);
D.addEventListener("click",e=>{if(e.target===D)D.close()});D.addEventListener("close",()=>st=[]);

function syncBtns(){document.querySelectorAll("button.add").forEach(b=>{const on=S.plan.includes(b.dataset.p);b.setAttribute("aria-pressed",on);b.textContent=on?"✓ In plan":"+ Plan"});document.getElementById("pb").textContent="Open planner ("+S.plan.length+") →"}
document.addEventListener("click",e=>{const a=e.target.closest("button.add");if(!a)return;e.preventDefault();const n=a.dataset.p;S.plan=S.plan.includes(n)?S.plan.filter(x=>x!=n):[...S.plan,n];saveS();syncBtns()});
draw();

// Hover panel (shared, see hover.js): stats + abilities beside a big antique card
attachHover(document.getElementById("a"),{skip:el=>el.open});
document.getElementById("a").addEventListener("toggle",e=>{if(e.target.open)hideHover()},true);
