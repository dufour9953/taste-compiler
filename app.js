/* Taste compiler. Reads window.TASTE_DATA (data.js) and an optional window.TASTE_PRESET (presets/preset.js). */
(function(){
  "use strict";
  var D = window.TASTE_DATA || {why:[],questions:[],feelWords:[],groups:[],samples:[],principles:[],rubric:[],sources:[]};
  var P = window.TASTE_PRESET || null;
  var KEY = "taste-compiler-v1";
  var blank = function(){ return {name:"",answers:{},feel:[],sweet:2,marks:{},rules:""}; };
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

  /* small drawn sketches, so no screenshot of anyone's product is copied */
  var SK = {
    "one-question": ['<div class="sk t m c"></div>','<div class="sk box"></div>','<div class="sk btn a c"></div>'],
    "wall-of-tabs": ['<div class="skrow tabs"><div class="sk"></div><div class="sk"></div><div class="sk"></div><div class="sk"></div><div class="sk"></div><div class="sk"></div></div>','<div class="skgrid"><div class="sk"></div><div class="sk"></div><div class="sk"></div><div class="sk"></div><div class="sk"></div><div class="sk"></div></div>'],
    "progress": ['<div class="skrow dots"><i class="on"></i><i class="on"></i><i></i><i></i></div>','<div class="sk t l"></div>','<div class="sk m"></div>','<div class="sk btn a"></div>'],
    "checklist": ['<div class="skrow"><div class="sk a" style="flex:0 0 10px"></div><div class="sk"></div></div>','<div class="skrow"><div class="sk a" style="flex:0 0 10px"></div><div class="sk"></div></div>','<div class="skrow"><div class="sk" style="flex:0 0 10px"></div><div class="sk"></div></div>','<div class="skrow"><div class="sk" style="flex:0 0 10px"></div><div class="sk"></div></div>'],
    "tour": ['<div class="sk l"></div>','<div class="sk tip"></div>','<div class="sk m"></div>','<div class="sk s"></div>'],
    "empty": ['<div class="sk t s c"></div>','<div class="sk m c"></div>','<div class="sk btn a c"></div>'],
    "chat": ['<div class="sk bubble"></div>','<div class="sk bubble r"></div>','<div class="sk bubble"></div>','<div class="sk box"></div>'],
    "template": ['<div class="sk t s"></div>','<div class="skgrid"><div class="sk a"></div><div class="sk"></div><div class="sk"></div></div>','<div class="sk m"></div>'],
    "wall": ['<div class="sk t m c"></div>','<div class="sk box"></div>','<div class="sk box"></div>','<div class="sk btn a c"></div>'],
    "doc": ['<div class="sk t m"></div>','<div class="sk l"></div>','<div class="sk l"></div>','<div class="sk m"></div>','<div class="sk s"></div>'],
    "one-button": ['<div class="sk t l"></div>','<div class="sk m"></div>','<div class="skrow"><div class="sk btn a" style="flex:0 0 34%"></div><div class="sk s" style="flex:0 0 20%"></div></div>']
  };
  function sketch(kind){
    var box = el("div","sketch"); box.setAttribute("aria-hidden","true");
    box.innerHTML = (SK[kind]||SK.doc).join("");   /* fixed strings from this file only */
    return box;
  }

  function renderStatic(){
    var nav=$("stepNav");
    [["why","Why this works"],["questions","1 Who it is for"],["board","2 Mark the board"],["rules","3 Your rules"],["output","4 Your taste file"],["sources","Sources"]].forEach(function(x){
      var li=el("li"), a=el("a",null,x[1]); a.href="#"+x[0]; li.appendChild(a); nav.appendChild(li);
    });
    D.why.forEach(function(w){ var d=el("div"); d.appendChild(el("b",null,w.head)); d.appendChild(el("span",null,w.line)); $("whyList").appendChild(d); });
    D.questions.forEach(function(q){
      var lab=el("label","field"); lab.htmlFor="q-"+q.id; lab.appendChild(document.createTextNode(q.ask));
      if(q.hint) lab.appendChild(el("small",null,q.hint));
      var inp=el("input"); inp.type="text"; inp.id="q-"+q.id; inp.autocomplete="off"; inp.value=S.answers[q.id]||"";
      inp.addEventListener("input",function(){ S.answers[q.id]=inp.value; changed(); });
      lab.appendChild(inp); $("qList").appendChild(lab);
    });
    D.feelWords.forEach(function(w){
      var b=el("button","chip",w); b.type="button"; b.setAttribute("aria-pressed", S.feel.indexOf(w)>-1);
      b.addEventListener("click",function(){
        var i=S.feel.indexOf(w);
        if(i>-1) S.feel.splice(i,1); else if(S.feel.length<5) S.feel.push(w);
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
    c.appendChild(sketch(s.sketch));
    var b=el("div","cbody"); b.appendChild(el("h4",null,s.name)); b.appendChild(el("p",null,s.line));
    if(s.seen && s.seen.length) b.appendChild(el("span","seen","Seen in: "+s.seen.join(", ")));
    if(s.why || s.backfires){
      var d=el("details"); d.appendChild(el("summary",null,"Why, and when it backfires"));
      if(s.why) d.appendChild(el("p",null,s.why)); if(s.backfires) d.appendChild(el("p",null,"Backfires: "+s.backfires)); b.appendChild(d);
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

  function compile(){
    var L=[], name=(S.name||"").trim()||"Untitled";
    L.push("# Taste file: "+name, "", "Compiled "+new Date().toISOString().slice(0,10)+" with Taste compiler.", "An agent reads this before it designs or builds anything a person will see. A second agent scores the result against it.", "");
    L.push("## Who it is for");
    var any=false;
    D.questions.forEach(function(q){ var a=(S.answers[q.id]||"").trim(); if(a){ any=true; L.push("- "+q.short+": "+a); } });
    if(!any) L.push("- Not answered yet.");
    L.push("", "## Feel", "- Words: "+(S.feel.length?S.feel.join(", "):"none picked yet"), "- Sweet spot ("+S.sweet+" of 5): "+SWEET[S.sweet], "");
    var like=picked("like"), dis=picked("dislike");
    L.push("## Build toward (marked green)");
    if(!like.length) L.push("- Nothing marked yet.");
    like.forEach(function(s){ L.push("- "+s.name+": "+(s.rule||s.line)); });
    L.push("", "## Never (marked red)");
    if(!dis.length) L.push("- Nothing marked yet.");
    dis.forEach(function(s){ L.push("- "+s.name+": "+(s.never||s.line)); });
    var own=(S.rules||"").split("\n").map(function(x){return x.trim();}).filter(Boolean);
    L.push("", "## Locked rules (the owner's own words)");
    if(!own.length) L.push("- None added."); own.forEach(function(r){ L.push("- "+r); });
    L.push("", "## Principles (each is a rule that can be checked)");
    D.principles.forEach(function(p){ L.push("- "+p.name+": "+p.rule); });
    L.push("", "## Scoring rubric (a reviewer gives each line 0, 1 or 2)");
    D.rubric.forEach(function(r){ L.push("- "+r.name+". 0: "+r.zero+" 1: "+r.one+" 2: "+r.two); });
    L.push("", "## How an agent uses this file",
      "1. Read it whole before proposing anything.",
      "2. Build only from the green list and the locked rules. Treat the red list as hard stops.",
      "3. When the file does not answer a question, show two or three samples and ask the owner to point. Do not guess from words.",
      "4. A different agent scores the result with the rubric. The builder never scores its own work.",
      "5. Every miss the owner names becomes a new line in this file, so it is not repeated.");
    return L.join("\n");
  }
  function brief(){
    var like=picked("like").map(function(s){return s.name;}), dis=picked("dislike").map(function(s){return s.name;});
    return ["Design brief for "+((S.name||"").trim()||"this project")+".",
      "Feel: "+(S.feel.join(", ")||"not set")+". Sweet spot: "+SWEET[S.sweet],
      "Build toward: "+(like.join("; ")||"nothing marked")+".",
      "Never: "+(dis.join("; ")||"nothing marked")+".",
      "Follow the full taste file (TASTE.md). If it does not answer something, show samples and ask the owner to point."].join("\n");
  }

  function changed(){
    save();
    $("sweetLine").textContent = SWEET[S.sweet];
    var l=picked("like").length, d=picked("dislike").length;
    var t=$("tally"); t.textContent="";
    [["Want",l],["Never",d],["Unmarked",D.samples.length-l-d]].forEach(function(x){ var s=el("span"); s.appendChild(el("b",null,String(x[1]))); s.appendChild(document.createTextNode(" "+x[0].toLowerCase())); t.appendChild(s); });
    $("out").textContent = compile();
  }
  function copy(text,msg){
    var done=function(ok){ $("copied").textContent = ok?msg:"Copy did not work here. Select the text below and copy it."; setTimeout(function(){ $("copied").textContent=""; },4000); };
    try { navigator.clipboard.writeText(text).then(function(){done(true);},function(){done(false);}); } catch(e){ done(false); }
  }

  renderStatic();
  $("projName").value=S.name; $("projName").addEventListener("input",function(){ S.name=this.value; changed(); });
  $("sweet").value=S.sweet; $("sweet").addEventListener("input",function(){ S.sweet=+this.value; changed(); });
  $("ownRules").value=S.rules; $("ownRules").addEventListener("input",function(){ S.rules=this.value; changed(); });
  $("copyOut").addEventListener("click",function(){ copy(compile(),"Taste file copied."); });
  $("copyBrief").addEventListener("click",function(){ copy(brief(),"Brief copied."); });
  var armed=false;
  $("resetAll").addEventListener("click",function(){
    if(!armed){ armed=true; this.textContent="Tap again to clear everything"; var b=this; setTimeout(function(){ armed=false; b.textContent="Start over"; },4000); return; }
    S=blank(); save(); location.reload();
  });
  if(P && P.name){
    $("presetBox").hidden=false; $("loadPreset").textContent="Load the "+P.name+" example";
    $("loadPreset").addEventListener("click",function(){
      S=Object.assign(blank(),{name:P.name,answers:P.answers||{},feel:(P.feel||[]).slice(0,5),sweet:P.sweet||2,marks:P.marks||{},rules:(P.rules||[]).join("\n")});
      save(); location.reload();
    });
  }
  changed();
})();
