/* CodeSaathi catalogue. Only the curriculum index can confer lesson availability.
 * Project outlines and future feature names never create completion or hiring records. */
(() => {
  "use strict";
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
  const icon = name => `<svg class="cs-icon" aria-hidden="true" focusable="false"><use href="/art/icons.svg#${name}"/></svg>`;
  const byId = new Map(), courses = new Map(), routes = new Map(), lessons = new Map();
  const view = $("#view"), home = $("#homePanel"), menu = $("#cs-nav"), toggle = $("#csToggle");
  const query = $("#query"), suggestions = $("#suggestions"), dialog = $("#lessonDialog");
  const normalize = s => s.toLowerCase().replace(/[\s·–—_-]+/g," ").trim();
  const number = n => n.toLocaleString("en-IN");
  const read = async path => {
    const response = await fetch("/content/" + path + ".json", {cache:"no-cache"});
    if (!response.ok) throw Error(path);
    return response.json();
  };
  const primaryNames = {integrated:"Integrated Web Projects","web-platform":"Web Platform",foundation:"Programming Foundations",html:"HTML",css:"CSS",javascript:"JavaScript",c:"C",cpp:"C++",python:"Python",sql:"SQL",java:"Java"};
  const names = {integrated:"Web design","web-platform":"Web design",html:"Web design",css:"Web design",javascript:"JavaScript & UI",sql:"Backend & databases"};
  const homeLinks = ["","home","main","goals","courses","how","practice"];
  const features = [
    ["Virtual Software Company","company","BriefcaseBusiness"],["Bug Hunting Arena","bugs","Puzzle"],
    ["Technical labs","labs","FlaskConical"],["Skill verification","verify","ShieldCheck"],
    ["AI Code Verification Academy","audit","Bot"],["Competitions","competitions","Trophy"],
    ["Developer Skill Passport","passport","BadgeCheck"],["Top 100 developers","rankings","Trophy"],
    ["Freelance marketplace","talent","BriefcaseBusiness"],["Mentors & interviews","mentors","Users"],
    ["Institutions","institutions","School"],["Learning plans","plans","Layers3"],
    ["Build Academy","build","Hammer"],["Programming Academy","learn","BookOpen"],
    ["All projects","projects","LayoutGrid"],["Master Curriculum","curriculum","ListTree"],["My learning","learning","BookMarked"],
    ["Career center","careers","GraduationCap"],["Code playgrounds","practice","Terminal"]
  ];
  const tools = [...document.querySelectorAll(".cs-tools a")].map(a=>[a.textContent,a.getAttribute("href")]);
  let api, paths = [], records = [], ready = false, error = false;
  const resource = Promise.all([window.CodeSaathiCourses, read("topic-catalogue"), read("build-paths")]);
  function soon(title) {
    $("#soonTitle").textContent = title;
    $("#soonEnglish").hidden = document.documentElement.lang === "te";
    if (!$("#coming").open) $("#coming").showModal();
  }
  function related(id, container) {
    const linked = paths.filter(p=>p.steps.some(s=>s[1]===id));
    if (!linked.length) return;
    const block=document.createElement("section");
    block.className="cs-related";
    block.innerHTML = `<h3>What can you build?</h3><div class="cs-related-cards">${linked.map(p=>`<a href="#build/${p.id}"><img loading="lazy" src="/art/track-${p.art}.webp" alt=""><span>${esc(p.projects[0])}<small>${esc(p.steps.find(s=>s[1]===id)[0])}</small></span></a>`).join("")}</div>`;
    container.append(block);
  }
  window.CodeSaathiAcademy = Object.freeze({soon,related});
  function menuState(open) {
    menu.classList.toggle("open",open);
    toggle.setAttribute("aria-expanded",String(open));
    toggle.innerHTML=icon(open?"X":"Menu");
    if (!open) $$("details",menu).forEach(d=>d.open=false);
  }
  toggle.addEventListener("click",()=>menuState(!menu.classList.contains("open")));
  $$("details",menu).forEach(item=>item.addEventListener("toggle",()=>{
    if (item.open) $$("details",menu).forEach(other=>{if(other!==item)other.open=false;});
  }));
  document.addEventListener("keydown",e=>{
    if (e.key==="Escape") {
      if(!suggestions.hidden) {suggestions.hidden=true;query.focus();}
      if(menu.querySelector("details[open]")||menu.classList.contains("open")){
        const focus=menu.classList.contains("open")?toggle:menu.querySelector("details[open] summary");
        menuState(false);focus?.focus();
      }
    }
    if ((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"&&!document.querySelector("dialog[open]")){
      e.preventDefault();
      if(!home.hidden){query.focus();query.select();}else go("search");
    }
  });
  $("#coming").addEventListener("click",e=>{if(e.target===$("#coming"))$("#coming").close();});
  const go = dest => {
    if(location.hash==="#"+dest)render();
    else location.hash=dest;
  };
  document.addEventListener("click",e=>{
    if(!e.target.closest(".cs-copy"))suggestions.hidden=true;
    const a=e.target.closest("a");
    if(a||!e.target.closest("#cs-nav,#csToggle"))menuState(false);
    if(a?.hash && a.getAttribute("href").startsWith("#")){
      if(dialog.open)dialog.close();
      if(a.hash===location.hash){e.preventDefault();render();}
    }
    const b=e.target.closest("button");
    if(!b)return;
    const d=b.dataset;
    if(d.soon!==undefined){soon(d.soon);return;}
    if(d.route!==undefined)go(d.route);
    if(d.open)go("course/"+d.open);
    if(d.lesson&&lessons.has(d.lesson))api.openLesson(lessons.get(d.lesson));
    if(d.result!==undefined){
      const r=records[Number(d.result)];
      suggestions.hidden=true;
      if(r?.lesson)api.openLesson(lessons.get(r.lesson));
      else if(r?.dest)go(r.dest);
      else if(r?.tool)location.assign(r.tool);
      else if(r)soon(r.title);
    }
  });
  function buildIndex(list,builds){
    const sections=new Map(list.map(c=>[c.id,c]));
    // A few legacy subjects have lesson records without a landing-page card.
    // Group both spellings for navigation while preserving the stored topic paths.
    const keyFor=id=>id==="web_platform"?"web-platform":id;
    const indexed=new Set([...api.index.courses,...api.index.topics.map(t=>keyFor(t.courseId))]);
    for(const id of indexed){
      const course={...sections.get(id),id,title:primaryNames[id]||id,group:names[id]||"Programming",sections:sections.get(id)?.sections||{},actual:[]};
      courses.set(id,course);
    }
    for(const t of api.index.topics){
      const c=courses.get(keyFor(t.courseId));
      if(c&&t.languages?.en){c.actual.push(t);lessons.set(t.topicId,t);}
    }
    for(const c of list)if(!courses.has(c.id))courses.set(c.id,{...c,actual:[]});
    for(const c of courses.values()){
      const rows=[], seen=new Set();
      c.actual.sort((x,y)=>x.topicId.localeCompare(y.topicId,"en",{numeric:true}));
      for(const lesson of c.actual){
        const title=lesson.title||lesson.topicId;
        rows.push({title,module:lesson.moduleId,lesson:lesson.topicId});
        seen.add(normalize(title));
      }
      for(const [module,titles] of Object.entries(c.sections))for(const title of titles){
        if(seen.has(normalize(title)))continue;
        const match=c.links?.[title] || title.match(/^(CSH\d+\.\d+) · /)?.[1];
        rows.push({title,module,lesson:match&&lessons.get(match)?.courseId===c.id?match:null});
        seen.add(normalize(title));
      }
      c.rows=rows;
      byId.set(normalize(c.title),c.id);
    }
    paths=builds;
    const add=r=>records.push({...r,n:records.length,key:normalize(r.title),hay:normalize([r.title,r.lesson,r.meta,r.terms].filter(Boolean).join(" "))});
    for(const c of courses.values())add({title:c.title,meta:c.group+" · "+number(c.rows.length)+" topics",dest:"course/"+c.id,kind:"Course",terms:c.id+" "+({"aws-ml":"Math for machine learning",csharp:"C Sharp .NET",cpp:"cpp",dsa:"Data structures and algorithms",javascript:"JS",react:"React.js",vue:"Vue.js",cybersecurity:"Ethical hacking Cyber Security",python:"py"}[c.id]||"")});
    for(const p of paths){
      routes.set(p.id,p);
      add({title:p.title,meta:p.stack,kind:"Build path",dest:"build/"+p.id,terms:p.topics.flat(2).join(" ")});
      for(const [i,title] of p.projects.entries())add({title,meta:p.title,kind:"Project",dest:i===0?"build/"+p.id:null});
    }
    for(const [title,id] of features)add({title,kind:"Explore",meta:"CodeSaathi",dest:id});
    for(const [title,url] of tools)add({title,kind:"Playground",meta:"Practice",tool:url});
    for(const c of courses.values())for(const t of c.rows)add({...t,kind:t.lesson?"Lesson":"Upcoming",meta:c.title+" · "+t.module});
  }
  function search(q){
    const key=normalize(q),words=key.split(" ");
    if(!key)return records.slice(0,9);
    const buckets=[[],[],[],[],[],[]];
    for(const r of records){
      if(!words.every(w=>r.hay.includes(w)))continue;
      const exact=r.key===key||r.lesson?.toLowerCase()===key||(r.kind==="Course"&&({js:"JavaScript",py:"Python",cpp:"C++","c sharp":"C#","math for machine learning":"Math for ML"})[key]===r.title);
      const starts=r.key.startsWith(key);
      buckets[exact?0:starts&&r.kind!=="Upcoming"?1:starts?2:r.key.includes(key)?3:r.kind==="Upcoming"?5:4].push(r);
    }
    return buckets.flat();
  }
  const result = r => `<button class="cs-result" data-result="${r.n}"><span>${esc(r.title)}<small>${esc(r.lesson?r.lesson+" · ":"")}${esc(r.meta)}</small></span><span class="cs-kind">${r.kind}</span>${icon(r.kind==="Upcoming"?"Clock3":"ArrowUpRight")}</button>`;
  function suggest(){
    const q=query.value.trim();
    suggestions.hidden=!q;
    if(!q)return;
    if(!ready){suggestions.textContent=error?"Unable to load topics. Reload to try again.":"Finding topics…";return;}
    suggestions.innerHTML=search(q).slice(0,5).map(result).join("")+`<button class="cs-more" data-route="search/${esc(encodeURIComponent(q))}">See all results ${icon("ArrowRight")}</button>`;
  }
  query.addEventListener("input",suggest);
  query.addEventListener("focus",suggest);
  $(".cs-copy").addEventListener("focusout",e=>{if(e.relatedTarget&&!e.currentTarget.contains(e.relatedTarget))suggestions.hidden=true;});
  $("#finder").addEventListener("submit",e=>{
    e.preventDefault();suggestions.hidden=true;
    go("search/"+encodeURIComponent(query.value.trim()));
  });
  const head=(title,description="",parent="",img=0)=>`<div class="cs-page-head"><div><div class="cs-crumb"><a href="#home">Home</a>${parent?icon('ChevronRight')+`<a href="#${parent[0]}">${esc(parent[1])}</a>`:""}</div><h1 tabindex="-1">${esc(title)}</h1>${description?`<p>${esc(description)}</p>`:""}</div>${img?`<img src="/art/track-${img}.webp" alt="">`:""}</div>`;
  const field=(hint,id,initial="")=>`<label class="cs-input">${icon('Search')}<input type="search" id="${id}" placeholder="${esc(hint)}" aria-label="${esc(hint)}" value="${esc(initial)}" maxlength="120" autocomplete="off"></label>`;
  const quiet=(msg)=>`<div class="cs-empty">${esc(msg)}</div>`;
  const pending=(title,kind="cs-action")=>`<button class="${kind}" data-soon="${esc(title)}">${esc(title)}${icon("Clock3")}</button>`;
  const row=(t,meta="")=>`<button data-soon="${esc(t)}"><span>${esc(t)}${meta?`<small>${esc(meta)}</small>`:""}</span>${icon("Clock3")}</button>`;
  const panel=(title,items)=>`<article class="cs-panel"><h2>${esc(title)}</h2><div class="cs-rows">${items.map(t=>typeof t==="string"?row(t):row(...t)).join("")}</div></article>`;
  const directory=ids=>`<div class="cs-list-cards">${ids.map(k=>{const [title,id,i]=features.find(f=>f[1]===k);return `<a class="cs-info" href="#${id}"><span class="cs-bubble">${icon(i)}</span><strong>${title}</strong>${icon('ChevronRight')}</a>`;}).join("")}</div>`;
  const filters=(values,active,id="tabs")=>`<div class="cs-filters" id="${id}">${values.map(t=>`<button data-filter="${esc(t)}" aria-pressed="${active===t}">${esc(t)}</button>`).join("")}</div>`;
  function onFilter(id,fn){
    $(id).addEventListener("click",e=>{
      const b=e.target.closest("[data-filter]");if(!b)return;
      $$("button",$(id)).forEach(el=>el.setAttribute("aria-pressed",String(el===b)));
      fn(b.dataset.filter);
    });
  }
  function listResults(initial){
    view.innerHTML=head("Search results")+field("Search courses, projects or topics…","fullSearch",initial)+'<p class="cs-status" id="matchCount" role="status"></p><div id="matches" class="cs-rows"></div><button id="showMore" class="cs-action">Show more</button>';
    const input=$("#fullSearch"),out=$("#matches"),more=$("#showMore");
    let hits=[],shown=0;
    const batch=()=>{
      const rows=hits.slice(shown,shown+40);shown+=rows.length;
      out.insertAdjacentHTML("beforeend",rows.map(result).join(""));
      more.hidden=shown>=hits.length;
    };
    function update(){
      hits=search(input.value);shown=0;out.replaceChildren();
      $("#matchCount").textContent=input.value.trim()?number(hits.length)+" results":"Start with a course";
      if(!hits.length)out.innerHTML=quiet("No matches. Try a technology, project or lesson ID.");
      batch();
    }
    input.addEventListener("input",()=>{update();history.replaceState(null,"","#search/"+encodeURIComponent(input.value));});
    more.addEventListener("click",batch);
    update();input.focus();
  }
  function browse(){
    view.innerHTML=head("Programming Academy","Choose a course to explore its lessons and upcoming topics.")+
      `<div class="cs-pair">${field("Find a course or technology","courseSearch")}<a class="cs-text-link" href="#curriculum">All topics ${icon("ArrowRight")}</a></div>`+
      filters(["All","With lessons",...new Set([...courses.values()].map(c=>c.group))],"All")+
      '<div id="catalogList"></div>';
    let group="All";
    const input=$("#courseSearch"),out=$("#catalogList");
    const update=()=>{
      const sets=new Map();
      for(const c of courses.values()){
        if(group!=="All"&&(group==="With lessons"?!c.actual.length:group!==c.group))continue;
        if(!records.find(r=>r.dest==="course/"+c.id).hay.includes(normalize(input.value)))continue;
        const key=c.actual.length?"With lessons":c.group;
        if(!sets.has(key))sets.set(key,[]);
        sets.get(key).push(c);
      }
      out.innerHTML=[...sets].map(([key,cards])=>`<section class="cs-cgroup"><h2>${esc(key)}</h2><div class="cs-tgrid">${cards.map(c=>`<a class="cs-topic-card" href="#course/${c.id}"><span class="cs-bubble">${icon(c.actual.length?'BookOpen':'ListTree')}</span><span><strong>${esc(c.title)}</strong><small>${number(c.rows.length)} topics · ${c.actual.length?number(c.actual.length)+' lessons':'Upcoming'}</small></span>${icon('ChevronRight')}</a>`).join("")}</div></section>`).join("")||quiet("No courses found. Try another name or group.");
    };
    input.oninput=update;onFilter("#tabs",g=>{group=g;update();});update();
  }
  function topicButton(t){
    return `<button class="cs-topic" ${t.lesson?`data-lesson="${esc(t.lesson)}"`:`data-soon="${esc(t.title)}"`}><span>${t.lesson?`<small>${esc(t.lesson)}</small>`:""}${esc(t.title)}</span><span>${t.lesson?"Open lesson":"Coming soon"} ${icon(t.lesson?"ArrowUpRight":"Clock3")}</span></button>`;
  }
  function curriculum(c){
    const all=!c;
    const opts=[...courses.values()].map(v=>`<option value="${v.id}">${esc(v.title)}</option>`).join("");
    view.innerHTML=head(c?.title||"Master Curriculum",c?(c.actual.length?number(c.actual.length)+" lessons available. Explore the full list below.":"Course outline · Lessons coming soon."):`${number(courses.size)} subject areas · ${number(lessons.size)} indexed lessons. The clock marks upcoming topics.`,["learn","Programming Academy"])+
      `<div class="cs-pair">${field("Search by topic, module or lesson ID","inventorySearch")}${all?`<select id="courseFilter" aria-label="Course"><option value="all">All courses</option>${opts}</select>`:c.actual.length?`<button data-lesson="${esc(c.actual[0].topicId)}" class="cs-btn">Start learning ${icon('ArrowRight')}</button>`:""}</div>
      <div class="cs-pair">${filters(["All","Available","Upcoming"],"All")}<div class="cs-expand"><button id="expandAll" class="cs-text-link">Expand all</button><button id="collapseAll" class="cs-text-link">Collapse all</button></div></div><p role="status" id="inventoryStatus"></p><div id="inventoryResults"></div>`;
    let status="All";
    const input=$("#inventorySearch"),select=$("#courseFilter"),out=$("#inventoryResults");
    function update(){
      const q=normalize(input.value);
      const selected=c?.id||select.value;
      out.replaceChildren();
      let count=0;
      for(const crs of courses.values()){
        if(selected!=="all"&&selected!==crs.id)continue;
        const mods=new Map();
        for(const t of crs.rows){
          if((status==="Available"&&!t.lesson)||(status==="Upcoming"&&t.lesson))continue;
          if(q&&!normalize([crs.title,t.lesson,t.module,t.title].join(" ")).includes(q))continue;
          if(!mods.has(t.module))mods.set(t.module,[]);
          mods.get(t.module).push(t);count++;
        }
        if(!mods.size)continue;
        const container=document.createElement("details");
        container.className="cs-inventory";container.open=selected!=="all"||Boolean(q);
        const total=[...mods.values()].reduce((n,a)=>n+a.length,0);
        container.innerHTML=`<summary>${icon('ChevronDown')}<strong>${esc(crs.title)}</strong><small>${number(total)} topics</small></summary>`;
        let i=0;
        for(const [name,items] of mods){
          const block=document.createElement("details");
          block.className="cs-module";
          const first=items[0];
          const display=/^[A-Z]+\d+$/.test(name)?name+" · "+first.title:name;
          block.innerHTML=`<summary>${icon('ChevronDown')}<span>${esc(display)}</span><small>${number(items.length)}</small></summary>`;
          const fill=()=>{if(block.open&&!block.querySelector("button"))block.insertAdjacentHTML("beforeend",items.map(topicButton).join(""));};
          block.addEventListener("toggle",fill);
          block.open=Boolean(q)||((selected!=="all")&&i===0);
          fill();container.append(block);i++;
        }
        out.append(container);
      }
      $("#inventoryStatus").textContent=count?number(count)+" topic entries":"No matching topics. Try another name or filter.";
    }
    onFilter("#tabs",s=>{status=s;update();});
    input.oninput=update;if(select)select.onchange=update;
    $("#expandAll").onclick=()=>$$("details",out).forEach(d=>d.open=true);
    $("#collapseAll").onclick=()=>$$("details",out).forEach(d=>d.open=false);
    update();
  }

  const pathCard=p=>`<a class="cs-path" href="#build/${p.id}"><img loading="lazy" src="/art/track-${p.art}.webp" alt=""><div><strong>${esc(p.title)}</strong>${icon("ArrowUpRight")}<small>${esc(p.stack)}</small></div></a>`;
  const toolsNav=()=>`<div class="cs-tools">${tools.map(([t,h])=>`<a href="${esc(h)}">${esc(t)}</a>`).join("")}</div>`;
  function buildGallery(projects){
    view.innerHTML=head(projects?"All projects":"Build Academy",projects?"Choose a project outline or see which builds are coming next.":"Choose what to build, see the tools you need and open a lesson for each linked step.")+
      `<div class="cs-pair">${field("Find a project, skill or field","buildSearch")}<a class="cs-text-link" href="${projects?"#build":"#projects"}">${projects?"Build paths":"All projects"} ${icon("ArrowRight")}</a></div><div id="buildGallery" class="${projects?"cs-three":"cs-paths"}"></div>`;
    const input=$("#buildSearch"),out=$("#buildGallery");
    function update(){
      const q=normalize(input.value);
      out.innerHTML=paths.map(p=>{
        const any=normalize([p.title,p.stack,...p.topics.flat(2)].join(" ")).includes(q);
        const subset=p.projects.filter(t=>any||normalize(t).includes(q));
        if(!subset.length)return "";
        if(!projects)return pathCard(p);
        return `<article class="cs-panel"><h2>${esc(p.title)}</h2><div class="cs-rows">${subset.map(t=>t===p.projects[0]?`<a href="#build/${p.id}">${esc(t)}${icon("ArrowUpRight")}</a>`:row(t)).join("")}</div></article>`;
      }).join("")||quiet("Try another technology or project name.");
    }
    input.oninput=update;update();
  }
  function buildPage(p){
    const progress=api.readProgress();
    const skill=t=>{
      const id=byId.get(normalize(t));
      return id?`<a class="cs-tag live" href="#course/${id}">${esc(t)} ${icon("ArrowUpRight")}</a>`:pending(t,"cs-tag");
    };
    view.innerHTML=head(p.title,p.stack,["build","Build Academy"],p.art)+
      `<div class="cs-columns"><article class="cs-panel"><p class="cs-kicker">Project outline</p><h2>${esc(p.projects[0])}</h2>
      <ol class="cs-steps">${p.steps.map(([step,id],i)=>{
        const t=lessons.get(id);
        return `<li><button ${t?`data-lesson="${esc(id)}"`:`data-soon="${esc(step)}"`}><span class="cs-num">${i+1}</span><span>${esc(step)}<small>${t?esc(id+" · "+t.title)+(progress[id]?.completed?" · Lesson complete":""):"Coming soon"}</small></span>${icon(t?"BookOpen":"Clock3")}</button></li>`;
      }).join("")}</ol></article>
      <div class="cs-stack"><article class="cs-panel"><h2>What to learn</h2>${p.topics.map(([title,items])=>`<h3>${esc(title)}</h3><div class="cs-tags">${items.map(skill).join("")}</div>`).join("")}</article>
      ${panel("More projects",p.projects.slice(1))}</div></div>`;
  }
  function learning(){
    const progress=api.readProgress();
    const history=[...lessons.values()].filter(t=>progress[t.topicId]?.completed).sort((a,b)=>String(progress[b.topicId].completedAt).localeCompare(String(progress[a.topicId].completedAt)));
    view.innerHTML=head("My learning","Your completed lessons are saved in this browser on this device.")+
      (history.length?`<h2>Completed lessons</h2><div class="cs-rows">${history.map(t=>topicButton({lesson:t.topicId,title:t.title})).join("")}</div>`:quiet("No lessons marked complete yet. Pick a course below to get started."))+
      `<div class="cs-three">${[...courses.values()].filter(c=>c.actual.length).map(c=>{
        const n=c.actual.filter(t=>progress[t.topicId]?.completed).length;
        return `<a class="cs-panel" href="#course/${c.id}"><h2>${esc(c.title)}</h2><progress value="${n}" max="${c.actual.length}" aria-label="${esc(c.title)}"></progress><small>${n} of ${c.actual.length} completed</small></a>`;
      }).join("")}</div>`;
  }
  const sections={
    company:[22,"Preview a team board for a practice inventory app. These are sample tasks.",[
      ["Project brief",["Client requirements","Acceptance criteria","Deadlines & milestones","GitHub issues"]],
      ["Development",["Stock entry form","Client change request","Bug report · duplicate sale","Commits & pull requests"]],
      ["Review & release",["Code review","Test reports","Deployment checklist","Project defence"]]
    ],["bugs","verify","audit"]],
    bugs:[23,"Choose a debugging challenge. Practice cases are coming soon.",[
      ["Business logic",["Duplicate payment","Incorrect stock balance","Rounding in reports"]],
      ["User interface",["Form validation","Mobile layout","Keyboard navigation"]],
      ["Quality checks",["Reproduce a bug","Write a regression test","Fix a failed build"]]
    ],["company","labs","competitions"]],
    audit:[4,"Review AI-assisted code and explain which suggestions to keep.",[
      ["Correctness",["Check assumptions","Trace edge cases","Compare expected results"]],
      ["Maintainability",["Refactoring","Test quality","Performance review"]],
      ["Responsible use",["Protect sensitive data","Check dependencies","Document AI assistance"]]
    ],["company","verify","labs"]],
    labs:[23,"Open an existing playground or explore upcoming lab topics.",[
      ["Project labs",["Full-stack applications","Databases & APIs","Mobile development","Automation"]],
      ["Cybersecurity & ethical hacking",["Authorized lab boundaries","Secure coding","Access controls","Defensive log analysis"]],
      ["Cloud & delivery",["GitHub workflow","CI and testing","Deployment","Monitoring"]]
    ],["bugs","audit","company"]],
    verify:[5,"Preview assessment modes. Verified scores and hiring eligibility are coming later.",[
      ["Learning",["Guided tasks","AI, examples & hints","Personal progress"]],
      ["Professional",["AI assistance disclosure","Client revisions","Explain your solution"]],
      ["Verified examination",["Varied tasks of comparable difficulty","Live modifications","Project defence","Accommodations & appeals"]]
    ],["audit","passport","rankings"]],
    competitions:[21,"Explore upcoming individual and team events.",[
      ["Practice events",["Daily coding","Debugging sprint","UI challenge"]],
      ["Team events",["Weekend hackathon","Open-source sprint","Project showcase"]],
      ["Verified events",["Independent challenge","Live code review","Results & appeals"]]
    ],["rankings","company","verify"]],
    passport:[24,"A preview of your future skill profile. No credentials have been issued.",[
      ["Portfolio",["Projects","GitHub work","Code reviews"]],
      ["Skill records",["Assessment mode","Verified skills","Review history","Retests"]],
      ["Public profile",["Visibility & consent","Share portfolio","Availability for work"]]
    ],["learning","verify","talent"]],
    mentors:[24,"Preview the mentoring and interview options.",[
      ["Mentoring",["Find a mentor","Request a code review","Project feedback"]],
      ["Interview preparation",["Technical interview","System design","Project defence"]],
      ["Work experience",["Internships","Job opportunities","Portfolio review"]]
    ],["passport","talent","institutions"]],
    institutions:[24,"Explore the planned college and training centre workspace.",[
      ["Classroom",["Student groups","Learning paths","Assignments"]],
      ["Evaluation",["Examinations","Project reports","Review requests"]],
      ["Administration",["Faculty access","Skill analytics","Placement support"]]
    ],["plans","verify","mentors"]]
  };
  function preview(id){
    const [art,description,panels,links]=sections[id];
    view.innerHTML=head(features.find(f=>f[1]===id)[0],description,"",art)+(id==="labs"?toolsNav():"")+
      `<div class="cs-three">${panels.map(p=>panel(...p)).join("")}</div>`+
      (id==="verify"?`<section class="cs-panel"><h2>Proposed assessment · 1,000 points</h2><div class="cs-rubric">${Object.entries({"Project functionality":200,"Code understanding":150,"Debugging":150,"Live modification":150,"Security knowledge":100,"Code quality":75,"Testing and deployment":75,"GitHub workflow":50,"Client communication":25,"Deadline management":25}).map(([t,n])=>`<div><span>${t}</span><strong>${n}</strong></div>`).join("")}</div></section>`:"")+directory(links);
  }
  function rankings(){
    view.innerHTML=head("Top 100 developers","Only reviewed results shared by eligible learners will appear here.",["careers","Career center"],21)+
      filters(["Global","Frontend","Backend","Full stack","Python","C# / .NET","Android","Games","Security"],"Global")+
      `<div class="cs-pair">${filters(["All time","Monthly"],"All time","period")}<select aria-label="Level" id="level"><option>All levels</option><option>Beginner</option><option>Intermediate</option><option>Advanced</option></select></div>
      <div class="cs-panel"><div class="cs-board"><strong>Rank</strong><strong>Developer</strong><strong>Verified score</strong></div><div id="boardStatus" role="status" class="cs-empty"></div></div>`+directory(["verify","passport","talent"]);
    const update=()=>$("#boardStatus").textContent=[$("#tabs [aria-pressed=true]").textContent,$("#period [aria-pressed=true]").textContent,$("#level").value].join(" · ")+" — No verified rankings yet.";
    onFilter("#tabs",update);onFilter("#period",update);$("#level").onchange=update;update();
  }
  function talent(){
    const options={
      "Hire developers":[["Discover",["Browse skill profiles","Filter by project type","Shortlist developers"]],["Post a project",["Scope & budget","Milestones & deadline","Review proposals"]],["Delivery",["Client messages","Approve work","Reviews & disputes"]]],
      "Find work":[["Profile",["Portfolio","Skills & availability","Rates"]],["Projects",["Find freelance projects","Saved opportunities","Send a proposal"]],["My work",["Active milestones","Submit work","Client feedback"]]]
    };
    view.innerHTML=head("Freelance marketplace","Talent Hub preview. Hiring, proposals and payments are coming later.",["careers","Career center"],22)+filters(Object.keys(options),"Hire developers")+'<div class="cs-three" id="market"></div>'+directory(["rankings","passport","mentors"]);
    const update=key=>$("#market").innerHTML=options[key].map(p=>panel(...p)).join("");
    onFilter("#tabs",update);update("Hire developers");
  }
  function render(){
    const [id,part=""]=location.hash.slice(1).split("/");
    menuState(false);suggestions.hidden=true;
    if(dialog.open)dialog.close();
    if($("#coming").open)$("#coming").close();
    const isHome=homeLinks.includes(id);
    home.hidden=!isHome;view.hidden=isHome;
    view.replaceChildren();
    if(isHome){
      document.title="CodeSaathi · Learn to code by building";
      if(id&&id!=="home")document.getElementById(id)?.scrollIntoView();
      else if(id==="home")window.scrollTo(0,0);
      return;
    }
    if(!ready){
      view.innerHTML=error?quiet("Unable to load the catalogue. Check your connection and reload.")+'<button class="cs-btn" id="reload">Reload</button>':quiet("Loading topics…");
      if(error)$("#reload").onclick=()=>location.reload();
      return;
    }
    if(id==="learn")browse();
    else if(id==="curriculum")curriculum();
    else if(id==="course"&&courses.has(part))curriculum(courses.get(part));
    else if(id==="build"&&routes.has(part))buildPage(routes.get(part));
    else if(id==="build"||id==="projects")buildGallery(id==="projects");
    else if(id==="search"){
      let q="";try{q=decodeURIComponent(part);}catch{}
      listResults(q.slice(0,120));
    }
    else if(id==="learning")learning();
    else if(id==="talent")talent();
    else if(id==="rankings")rankings();
    else if(id==="careers")view.innerHTML=head("Career center","Explore project experience, assessments and career options.","",22)+directory(["company","verify","passport","rankings","talent","mentors","competitions","institutions","plans"]);
    else if(id==="plans")view.innerHTML=head("Learning plans","Explore the free tools now. Paid plans are previews and checkout is disabled.")+toolsNav()+`<a class="cs-btn" href="#learn">Explore free lessons ${icon("ArrowRight")}</a><div class="cs-three">${panel("Student Pro",["Guided builds","Advanced labs","AI assistance"])}${panel("Developer Pro",["Professional assessments","Interviews","Mentor reviews"])}${panel("Institution",["Class management","Exam tools","Cohort reports"])}</div>`;
    else if(Object.hasOwn(sections,id))preview(id);
    else view.innerHTML=head("Page unavailable")+'<a class="cs-btn" href="#home">Go home</a>';
    document.title=($("h1",view)?.textContent||"Learn")+" · CodeSaathi";
    window.scrollTo(0,0);
    if(id!=="search")$("h1",view)?.focus({preventScroll:true});
  }
  window.addEventListener("hashchange",render);
  dialog.addEventListener("close",()=>{
    if(!dialog.open&&(location.hash==="#learning"||location.hash.startsWith("#build/")))render();
  });
  if(!homeLinks.includes(location.hash.slice(1)))render();
  resource.then(([a,topics,builds])=>{
    if(!a)throw Error("Missing curriculum");
    api=a;buildIndex(topics,builds);ready=true;
    $("#morePaths").innerHTML=paths.slice(4).map(pathCard).join("");
    $("#homeCourses").innerHTML=[...courses.values()].filter(c=>!api.index.courses.includes(c.id)).map(c=>`<a href="#course/${c.id}" class="cs-tag">${esc(c.title)}</a>`).join("");
    $("#homeFeatures").innerHTML=directory(["bugs","audit","competitions","mentors","institutions","plans"]);
    if(!homeLinks.includes(location.hash.slice(1)))render();
    if(!suggestions.hidden)suggest();
  }).catch(e=>{
    console.error("Unable to load the catalogue",e);error=true;
    $("#homeCourses").textContent="Course list unavailable. Please reload.";
    if(!homeLinks.includes(location.hash.slice(1)))render();
  });
})();
