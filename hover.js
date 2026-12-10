// Shared hover panel: shows an antique's stats + abilities beside whatever has data-hn="<antique name>".
// Used by index.html (recipe cards) and planner.html (planned items, tree root, picker).
(function(){
  const byName={};
  A.forEach(a=>byName[a[0]]={name:a[0],icon:U+a[1],cost:a[2],stats:a[5],desc:a[6]});
  const HP=document.body.appendChild(Object.assign(document.createElement("div"),{id:"hp"}));
  let cur=null;
  function place(a){
    const r=a.getBoundingClientRect(),w=HP.offsetWidth,h=HP.offsetHeight,m=12;
    const right=innerWidth-r.right>=w+m*2;
    let x=right?r.right+m:r.left-w-m;
    if(!right&&x<m)x=Math.max(m,Math.min(r.right+m,innerWidth-w-m));
    const y=Math.max(m,Math.min(r.top,innerHeight-h-m));
    HP.style.left=x+"px";HP.style.top=y+"px";
    HP.style.setProperty("--dx",(right?-8:8)+"px");
  }
  function hide(){cur=null;HP.classList.remove("on")}
  function show(el,anchor){
    const o=byName[el.dataset.hn];if(!o)return hide();
    cur=el;const hs=heroesFor(o.name);
    HP.innerHTML=`<div class=hd>${img(o.icon,o.name)}<div><h3>${o.name}</h3><span class=cost>${g(o.cost)} gold</span></div></div><h4>Stats</h4><ul>${o.stats.split("; ").map(s=>`<li>${s}</li>`).join("")}</ul>${o.desc?`<h4>Abilities</h4><p>${o.desc}</p>`:""}<h4>Heroes who can build it (${hs.length})</h4>${hs.length==HEROES.length?"<p>All "+HEROES.length+" heroes</p>":heroGroups(o.name).map(gr=>`${gr.label?`<p class=gl>${gr.label} (${gr.heroes.length}):</p>`:""}<p>${gr.heroes.join(", ")}</p>`).join("")}`;
    place(anchor);HP.classList.add("on");
  }
  window.hideHover=hide;
  // opts.anchor(el): element the panel sits beside (default el). opts.skip(el): true = don't show.
  window.attachHover=function(root,opts){
    const anchor=(opts&&opts.anchor)||(e=>e),skip=(opts&&opts.skip)||(()=>false);
    root.addEventListener("mouseover",e=>{
      const el=e.target.closest("[data-hn]");
      if(!el||!root.contains(el)||el===cur)return;
      if(!matchMedia("(hover:hover)").matches||skip(el))return hide();
      show(el,anchor(el));
    });
    root.addEventListener("mouseout",e=>{const el=e.target.closest("[data-hn]");if(el&&!el.contains(e.relatedTarget))hide()});
  };
  addEventListener("scroll",hide,{passive:true});
  document.addEventListener("click",hide);
})();
