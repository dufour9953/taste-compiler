/* Taste compiler. Reads window.TASTE_DATA (data.js). */
(function(){
  "use strict";
  var D = window.TASTE_DATA || {why:[],questions:[],feelWords:[],groups:[],samples:[],principles:[],rubric:[],sources:[]};
  var KEY = "taste-compiler-v1";
  var blank = function(){ return {name:"",answers:{},feel:[],sweet:2,marks:{},rules:"",others:[]}; };
  var S = blank();
  try { var raw = localStorage.getItem(KEY); if(raw){ S = Object.assign(blank(), JSON.parse(raw)); } } catch(e){}
  function save(){ try { localStorage.setItem(KEY, JSON.stringify(S)); } catch(e){} }
  function $(id){ return document.getElementById(id); }
  function el(tag, cls, text){ var n=document.createElement(tag); if(cls) n.className=cls; if(text!=null) n.textContent=text; return n; }

  var SWEET = {
    1:"Blend in. Look like the tools this person already trusts. Surprise almost nowhere.",
    2:"Mostly familiar. One or two details that are clearly its own.",
    3:"Balanced. Familiar structure, a distinct voice and look.",
    4:"Distinct. Familiar where it must be to stay usable, bold everywhere else.",
    5:"Stand out. Break the usual pattern on purpose, and accept that some people will bounce."
  };

  /* Animated previews. Built from plain text in data.js with textContent only, so no product's screenshot is copied. */
  var reduce = false;
  try { reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch(e){}
  var stages = [], paused = false;
  function piece(spec){
    var i = spec.indexOf(":"), k = spec.slice(0,i), v = spec.slice(i+1), n, parts;
    if(k==="h") return el("div","m-h",v);
    if(k==="p") return el("div","m-p",v);
    if(k==="in"){ n=el("div","m-in"); if(v){ n.appendChild(el("span","typed",v)); } n.appendChild(el("i","caret")); return n; }
    if(k==="field"){ n=el("div","m-field"); n.appendChild(el("span",null,v)); return n; }
    if(k==="btn") return el("div","m-btn",v);
    if(k==="ghost") return el("div","m-ghost",v);
    if(k==="row"||k==="row2"){ n=el("div","m-row"); v.split("|").forEach(function(x,j){ n.appendChild(el("div",(k==="row2"||j===0)?"m-btn":"m-ghost",x)); }); return n; }
    if(k==="bar"){ n=el("div","m-bar"); var f=el("i"); f.style.width=Math.round(parseFloat(v)*100)+"%"; n.appendChild(f); return n; }
    if(k==="tabs"){ n=el("div","m-tabs"); v.split("|").forEach(function(x,j){ n.appendChild(el("span",j===0?"on":null,x)); }); return n; }
    if(k==="tiles"){ n=el("div","m-tiles"); v.split("|").forEach(function(x){ n.appendChild(el("span",null,x)); }); return n; }
    if(k==="bubble") return el("div","m-bub",v);
    if(k==="me") return el("div","m-bub me",v);
    if(k==="tip") return el("div","m-tip",v);
    if(k==="toast") return el("div","m-toast",v);
    if(k==="check"){ n=el("div","m-check"); v.split(";").forEach(function(x){ parts=x.split("|"); var r=el("div",parts[1]==="1"?"done":null); r.appendChild(el("i")); r.appendChild(el("span",null,parts[0])); n.appendChild(r); }); return n; }
    if(k==="toggle"){ parts=v.split("|"); n=el("div","m-tog"+(parts[1]==="1"?" on":"")); n.appendChild(el("span",null,parts[0])); n.appendChild(el("i")); return n; }
    if(k==="big"){ n=el("div","m-big"); v.split("|").forEach(function(x){ n.appendChild(el("b",null,x)); }); return n; }
    if(k==="grad") return el("div","m-grad",v);
    if(k==="sw"){ n=el("div","m-sw"); v.split("|").forEach(function(x){ var d=el("i"); d.style.background="var(--"+x.replace(/[^a-z-]/g,"")+")"; n.appendChild(d); }); return n; }
    if(k==="type"){ parts=v.split("|"); n=el("div","m-type"); n.appendChild(el("b",null,parts[0])); n.appendChild(el("span",null,parts[1])); return n; }
    if(k==="type3"){ n=el("div","m-type3"); v.split("|").forEach(function(x){ n.appendChild(el("span",null,x)); }); return n; }
    if(k==="split"){ n=el("div","m-split"); v.split("||").forEach(function(col){ var c=el("div"); col.split(";").forEach(function(x){ c.appendChild(piece(x)); }); n.appendChild(c); }); return n; }
    return el("div","m-p",spec);
  }
  function sketch(s){
    var frames = (s.scene && s.scene.length) ? s.scene : [{c:"",e:["p:"+s.line]}];
    var box = el("button","stage"); box.type="button";
    var screen = el("div","screen"), cap = el("div","cap"), dots = el("span","dots"), capText = el("span");
    var nodes = frames.map(function(f){
      var fr = el("div","frame"+(/^(Not|Never) this/.test(f.c)?" bad":""));
      f.e.forEach(function(x){ fr.appendChild(piece(x)); });
      screen.appendChild(fr); dots.appendChild(el("i")); return fr;
    });
    cap.appendChild(dots); cap.appendChild(capText); box.appendChild(screen); box.appendChild(cap);
    var st = {box:box, n:frames.length, i:0, live:false, show:function(i){
      st.i = (i+st.n)%st.n;
      nodes.forEach(function(fr,j){ fr.classList.toggle("on", j===st.i); });
      dots.querySelectorAll("i").forEach(function(d,j){ d.classList.toggle("on", j===st.i); });
      capText.textContent = frames[st.i].c;
      cap.classList.toggle("bad", nodes[st.i].classList.contains("bad"));
      box.setAttribute("aria-label","Preview of "+s.name+", step "+(st.i+1)+" of "+st.n+": "+frames[st.i].c+". Press to see the next step.");
    }};
    if(frames.length<2) dots.hidden = true;
    box.addEventListener("click",function(){ st.show(st.i+1); st.held = 2; });
    st.show(0); stages.push(st);
    return box;
  }
  function runStages(){
    if("IntersectionObserver" in window){
      var io = new IntersectionObserver(function(es){ es.forEach(function(e){ stages.forEach(function(st){ if(st.box===e.target) st.live = e.isIntersecting; }); }); }, {threshold:0.4});
      stages.forEach(function(st){ io.observe(st.box); });
    } else stages.forEach(function(st){ st.live = true; });
    if(reduce) return;   /* still pictures; pressing a preview steps it */
    setInterval(function(){
      if(paused) return;
      stages.forEach(function(st){ if(!st.live || st.n<2) return; if(st.held){ st.held--; return; } st.show(st.i+1); });
    }, 2600);
  }

  function renderStatic(){
    var nav=$("stepNav");
    [["questions","1 Who it is for"],["board","2 Mark the board"],["rules","3 Your rules"],["output","4 Your taste file"],["sources","Why this works"]].forEach(function(x){
      var li=el("li"), a=el("a",null,x[1]); a.href="#"+x[0]; li.appendChild(a); nav.appendChild(li);
    });
    D.why.forEach(function(w){ var d=el("div"); d.appendChild(el("b",null,w.head)); d.appendChild(el("span",null,w.line)); $("whyList").appendChild(d); });
    D.questions.forEach(function(q){
      var lab=el("label","field"); lab.htmlFor="q-"+q.id; lab.appendChild(document.createTextNode(q.ask));
      if(q.hint) lab.appendChild(el("small",null,q.hint));
      var inp=el("input"); inp.type="text"; inp.id="q-"+q.id; inp.autocomplete="off"; if(q.example) inp.placeholder="For example: "+q.example; inp.value=S.answers[q.id]||"";
      inp.addEventListener("input",function(){ S.answers[q.id]=inp.value; changed(); });
      lab.appendChild(inp); $("qList").appendChild(lab);
    });
    D.feelWords.forEach(function(w){
      var b=el("button","chip",w); b.type="button"; b.setAttribute("aria-pressed", S.feel.indexOf(w)>-1);
      b.addEventListener("click",function(){
        var i=S.feel.indexOf(w);
        if(i>-1) S.feel.splice(i,1); else if(S.feel.length<5) S.feel.push(w); $("feelMsg").textContent = (i<0 && S.feel.indexOf(w)<0) ? "Five at most. Take one off to add another." : "";
        b.setAttribute("aria-pressed", S.feel.indexOf(w)>-1); changed();
      });
      $("feelWords").appendChild(b);
    });
    D.groups.forEach(function(g){
      var sec=el("div","group"); sec.appendChild(el("h3",null,g.name)); if(g.line) sec.appendChild(el("p",null,g.line));
      var cards=el("div","cards");
      D.samples.filter(function(s){return s.group===g.id;}).forEach(function(s){ cards.appendChild(card(s)); });
      sec.appendChild(cards); $("groups").appendChild(sec);
    });
    D.principles.forEach(function(p){
      var d=el("div"); d.appendChild(el("b",null,p.name)); d.appendChild(el("em",null,p.says)); d.appendChild(el("span",null,"Rule: "+p.rule)); $("principles").appendChild(d);
    });
    var t=el("table"), hr=el("tr"); ["Check","0","1","2"].forEach(function(h){ hr.appendChild(el("th",null,h)); }); t.appendChild(hr);
    D.rubric.forEach(function(r){ var tr=el("tr"); [r.name,r.zero,r.one,r.two].forEach(function(c){ tr.appendChild(el("td",null,c)); }); t.appendChild(tr); });
    $("rubric").appendChild(t);
    D.sources.forEach(function(s){
      var li=el("li");
      if(/^https:\/\//.test(s.url||"")){ var a=el("a",null,s.title); a.href=s.url; a.rel="noopener"; li.appendChild(a); } else li.textContent=s.title;
      $("srcList").appendChild(li);
    });
  }

  function card(s){
    var c=el("article","card"); c.dataset.id=s.id; c.dataset.mark=S.marks[s.id]||"";
    c.appendChild(sketch(s));
    var b=el("div","cbody"); b.appendChild(el("h4",null,s.name)); b.appendChild(el("p",null,s.line));
    if(s.why || s.backfires || (s.seen && s.seen.length)){
      var d=el("details"); d.appendChild(el("summary",null,"Why, and when it backfires"));
      if(s.why) d.appendChild(el("p",null,s.why)); if(s.backfires) d.appendChild(el("p",null,"Backfires: "+s.backfires)); if(s.seen && s.seen.length) d.appendChild(el("p","seen","Seen in: "+s.seen.join(", "))); b.appendChild(d);
    }
    c.appendChild(b);
    var m=el("div","marks");
    [["like","Want"],["dislike","Never"]].forEach(function(k){
      var btn=el("button","mark "+k[0]); btn.type="button"; btn.appendChild(el("i")); btn.appendChild(document.createTextNode(k[1]));
      btn.setAttribute("aria-pressed", S.marks[s.id]===k[0]); btn.setAttribute("aria-label", k[1]+": "+s.name);
      btn.addEventListener("click",function(){
        if(S.marks[s.id]===k[0]) delete S.marks[s.id]; else S.marks[s.id]=k[0];
        c.dataset.mark=S.marks[s.id]||"";
        m.querySelectorAll(".mark").forEach(function(x){ x.setAttribute("aria-pressed", x.classList.contains(S.marks[s.id]||"none")); });
        changed();
      });
      m.appendChild(btn);
    });
    c.appendChild(m); return c;
  }

  function picked(kind){ return D.samples.filter(function(s){ return S.marks[s.id]===kind; }); }

  /* Votes from everyone: this browser plus any added people. */
  function voters(){ return [{name:"me",marks:S.marks}].concat(S.others||[]); }
  function tallyOf(s){ var l=0,d=0; voters().forEach(function(v){ if(v.marks[s.id]==="like") l++; else if(v.marks[s.id]==="dislike") d++; }); return {l:l,d:d}; }
  function note(k,n){ if(n<2) return ""; return " ("+k+" of "+n+(n>=3&&k===1?", an outlier":k===n?", everyone":"")+")"; }
  function encodeMarks(){ return "taste1:"+btoa(JSON.stringify(S.marks)); }
  function decodeMarks(code){
    try {
      var m=JSON.parse(atob(String(code).trim().replace(/^taste1:/,""))), out={}, ok=false;
      D.samples.forEach(function(s){ if(m[s.id]==="like"||m[s.id]==="dislike"){ out[s.id]=m[s.id]; ok=true; } });
      return ok?out:null;
    } catch(e){ return null; }
  }
  function renderOthers(){
    var ul=$("otherList"); ul.textContent="";
    (S.others||[]).forEach(function(o,i){
      var li=el("li"); li.appendChild(el("span",null,o.name+": "+Object.keys(o.marks).length+" marks"));
      var b=el("button","btn ghost small","Remove"); b.type="button";
      b.addEventListener("click",function(){ S.others.splice(i,1); renderOthers(); changed(); });
      li.appendChild(b); ul.appendChild(li);
    });
  }

  function compile(){
    var L=[], name=(S.name||"").trim()||"Untitled", n=voters().length;
    L.push("# Taste file: "+name, "", "Compiled "+new Date().toISOString().slice(0,10)+" with Taste compiler"+(n>1?" from "+n+" people's marks":"")+".", "An agent reads this before it designs or builds anything a person will see. A second agent scores the result against it.", "");
    L.push("## Who it is for");
    var any=false;
    D.questions.forEach(function(q){ var a=(S.answers[q.id]||"").trim(); if(a){ any=true; L.push("- "+q.short+": "+a); } });
    if(!any) L.push("- Not answered yet.");
    L.push("", "## Feel", "- Words: "+(S.feel.length?S.feel.join(", "):"none picked yet"), "- Sweet spot ("+S.sweet+" of 5): "+SWEET[S.sweet], "");
    var like=[], dis=[], split=[];
    D.samples.forEach(function(s){ var t=tallyOf(s); if(t.l&&t.d) split.push([s,t]); else if(t.l) like.push([s,t]); else if(t.d) dis.push([s,t]); });
    L.push("## Build toward (marked Want)");
    if(!like.length) L.push("- Nothing marked yet.");
    like.forEach(function(x){ L.push("- "+x[0].name+note(x[1].l,n)+": "+(x[0].rule||x[0].line)); });
    L.push("", "## Never (marked Never)");
    if(!dis.length) L.push("- Nothing marked yet.");
    dis.forEach(function(x){ L.push("- "+x[0].name+note(x[1].d,n)+": "+(x[0].never||x[0].line)); });
    if(n>1){
      L.push("", "## Settle before building (people disagree)");
      if(!split.length) L.push("- No disagreements.");
      split.forEach(function(x){ L.push("- "+x[0].name+": "+x[1].l+" want, "+x[1].d+" never. Ask the owner before using or banning it."); });
    }
    var own=(S.rules||"").split("\n").map(function(x){return x.trim();}).filter(Boolean);
    L.push("", "## Locked rules (the owner's own words)");
    if(!own.length) L.push("- None added."); own.forEach(function(r){ L.push("- "+r); });
    L.push("", "## Principles (each is a rule that can be checked)");
    D.principles.forEach(function(p){ L.push("- "+p.name+": "+p.rule); });
    L.push("", "## Basics every screen keeps (added after a blind test)",
      "- Tap targets at least 44px tall. Body text at least 16px.",
      "- Show how far along the person is when there is more than one step.",
      "- What the person entered survives a reload, with a clear way to start over.",
      "- Anything marked done can be undone.",
      "- Say saved, sent or done only when it is true.");
    L.push("", "## Scoring rubric (a reviewer gives each line 0, 1 or 2)");
    D.rubric.forEach(function(r){ L.push("- "+r.name+". 0: "+r.zero+" 1: "+r.one+" 2: "+r.two); });
    L.push("", "## How an agent uses this file",
      "1. Read it whole before proposing anything.",
      "2. Build only from the Build toward list and the locked rules. Treat the Never list as hard stops.",
      "3. When the file does not answer a question, show two or three samples and ask the owner to point. Do not guess from words.",
      "4. A different agent scores the result with the rubric. The builder never scores its own work.",
      "5. Every miss the owner names becomes a new line in this file, so it is not repeated.");
    return L.join("\n");
  }
  function brief(){
    var like=[], dis=[], split=[];
    D.samples.forEach(function(s){ var t=tallyOf(s); if(t.l&&t.d) split.push(s.name); else if(t.l) like.push(s.name); else if(t.d) dis.push(s.name); });
    var out=["Design brief for "+((S.name||"").trim()||"this project")+".",
      "Feel: "+(S.feel.join(", ")||"not set")+". Sweet spot: "+SWEET[S.sweet],
      "Build toward: "+(like.join("; ")||"nothing marked")+".",
      "Never: "+(dis.join("; ")||"nothing marked")+"."];
    if(split.length) out.push("People disagree on, so ask first: "+split.join("; ")+".");
    out.push("Follow the full taste file (TASTE.md). If it does not answer something, show samples and ask the owner to point.");
    return out.join("\n");
  }

  function changed(){
    save();
    $("sweetLine").textContent = SWEET[S.sweet];
    var l=picked("like").length, d=picked("dislike").length;
    var t=$("tally"); t.textContent="";
    [["Want",l],["Never",d],["Unmarked",D.samples.length-l-d]].forEach(function(x){ var s=el("span"); s.appendChild(el("b",null,String(x[1]))); s.appendChild(document.createTextNode(" "+x[0].toLowerCase())); t.appendChild(s); });
    $("out").textContent = compile();
    $("marksCode").value = encodeMarks();
  }
  function copy(text,msg,where){
    var out=$(where||"copied");
    var done=function(ok){ out.textContent = ok?msg:"Copy did not work here. Select the text below and copy it."; setTimeout(function(){ out.textContent=""; },4000); };
    try { navigator.clipboard.writeText(text).then(function(){done(true);},function(){done(false);}); } catch(e){ done(false); }
  }

  renderStatic();
  runStages();
  $("projName").value=S.name; $("projName").addEventListener("input",function(){ S.name=this.value; changed(); });
  $("sweet").value=S.sweet; $("sweet").addEventListener("input",function(){ S.sweet=+this.value; changed(); });
  $("ownRules").value=S.rules; $("ownRules").addEventListener("input",function(){ S.rules=this.value; changed(); });
  $("copyOut").addEventListener("click",function(){ copy(compile(),"Taste file copied."); });
  $("dlOut").addEventListener("click",function(){
    try { var u=URL.createObjectURL(new Blob([compile()],{type:"text/markdown"})), l=el("a"); l.href=u; l.download="TASTE.md"; document.body.appendChild(l); l.click(); l.remove(); setTimeout(function(){ URL.revokeObjectURL(u); },1000); }
    catch(e){ $("copied").textContent="Download did not work here. Use Copy instead."; }
  });
  if(reduce) $("pauseBtn").hidden=true;
  $("pauseBtn").addEventListener("click",function(){ paused=!paused; this.setAttribute("aria-pressed",paused); this.textContent=paused?"Play previews":"Pause previews"; });
  $("copyBrief").addEventListener("click",function(){ copy(brief(),"Brief copied."); });
  var armed=false;
  $("resetAll").addEventListener("click",function(){
    if(!armed){ armed=true; this.textContent="Tap again to clear everything"; var b=this; setTimeout(function(){ armed=false; b.textContent="Start over"; },4000); return; }
    S=blank(); save(); location.reload();
  });
  if(!Array.isArray(S.others)) S.others=[];
  $("copyMarks").addEventListener("click",function(){ copy(encodeMarks(),"Code copied. Send it to whoever is compiling.","copied2"); });
  $("addOther").addEventListener("click",function(){
    var m=decodeMarks($("otherCode").value), nm=$("otherName").value.trim()||("Person "+(S.others.length+2));
    if(!m){ $("otherMsg").textContent="That code did not read. Ask them to copy it again."; return; }
    S.others.push({name:nm,marks:m}); $("otherCode").value=""; $("otherName").value=""; $("otherMsg").textContent="Added "+nm+".";
    renderOthers(); changed();
  });
  renderOthers();
  changed();
})();
