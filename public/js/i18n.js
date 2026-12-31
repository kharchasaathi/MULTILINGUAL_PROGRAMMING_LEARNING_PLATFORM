/* Shared CodeSaathi language layer: translate learner-facing UI, never code syntax. */
(() => {
  "use strict";
  const KEY = "codesaathi.language.v1";
  const SUPPORTED_LOCALES = ["en","te","hi","bn","mr","ta","kn","ml","gu","ur","pa","or","as","ne","brx","doi","ks","kok","mai","mni","sa","sat","sd"];
  const te = {
      "Learn": "నేర్చుకోండి",
  "Build": "నిర్మించండి",
  "Careers": "కెరీర్",
  "My learning": "నా అభ్యాసం",
  "All topics": "అన్ని టాపిక్స్",
  "All courses": "అన్ని కోర్సులు",
  "Learning plans": "అభ్యాస ప్లాన్లు",
  "Search": "వెతకండి",
  "What do you want": "మీరేం",
  "build?": "నిర్మించాలనుకుంటున్నారు?",
  "Learn to code with hands-on projects, interactive lessons and playgrounds in your language.": "మీ భాషలో పాఠాలు చదవండి. కోడ్ రాసి, ప్రాజెక్టులు నిర్మిస్తూ నేర్చుకోండి.",
  "Search courses, projects or topics…": "కోర్సులు, ప్రాజెక్టులు, టాపిక్స్ వెతకండి…",
  "Popular": "ప్రాచుర్యంలో",
  "Explore build paths": "ప్రాజెక్ట్ విభాగాలు",
  "View all 20": "మొత్తం 20 చూడండి",
  "Learn by language": "ప్రోగ్రామింగ్ కోర్సులు",
  "All labs": "అన్ని ల్యాబ్‌లు",
  "Practice & careers": "ప్రాక్టీస్ మరియు కెరీర్",
  "Career center": "కెరీర్ కేంద్రం",
  "Mobile Apps": "మొబైల్ యాప్‌లు",
  "Game Development": "గేమ్ డెవలప్‌మెంట్",
  "Web Development": "వెబ్ డెవలప్‌మెంట్",
  "All projects": "అన్ని ప్రాజెక్టులు",
  "Home": "హోమ్",
  "Got it": "సరే",
  "Skill verification": "నైపుణ్య పరీక్ష",
  "Browse lessons": "పాఠాలు చూడండి",
  "Coming soon": "త్వరలో",
  "All": "అన్నీ",
  "Available": "అందుబాటులో",
  "Upcoming": "త్వరలో",
  "Find a lesson by name or ID": "పాఠం పేరు లేదా ID ఇవ్వండి",
  "No matching lessons.": "సరిపోలే పాఠాలు లేవు.",
  "What can you build?": "దీనితో ఏం నిర్మించవచ్చు?",
  "Browse courses": "కోర్సులు చూడండి",
  "Choose learning language": "నేర్చుకునే భాష ఎంచుకోండి",
  "Explore topics": "టాపిక్స్ చూడండి",
  "Contact": "సంప్రదించండి",
  "Course": "కోర్సు",
  "Lessons": "పాఠాలు",
  "Projects": "ప్రాజెక్టులు",
  "Search results": "శోధన ఫలితాలు",
  "Find a topic": "టాపిక్ వెతకండి",
  "Step-by-step path": "దశల వారీగా",
  "Learn, practise and build in your language.": "మీ భాషలో నేర్చుకోండి, సాధన చేయండి, నిర్మించండి.",
    "Courses":"కోర్సులు","How it works":"ఇది ఎలా పనిచేస్తుంది","Practice":"ప్రాక్టీస్","Language":"భాష",
    "Start learning":"నేర్చుకోవడం ప్రారంభించండి","YOUR JOURNEY INTO TECHNOLOGY STARTS HERE":"సాంకేతిక ప్రపంచంలోకి మీ ప్రయాణం ఇక్కడ ప్రారంభం",
    "Don't just use the web.":"వెబ్‌ను ఉపయోగించడం మాత్రమే కాదు.","Learn to build it.":"వెబ్‌సైట్‌లను నిర్మించడం నేర్చుకోండి.",
    "A friendly, practical path to learning HTML, CSS and JavaScript — one clear lesson at a time.":"HTML, CSS, JavaScript నేర్చుకోవడానికి సులభమైన, ఆచరణాత్మక మార్గం — ఒక్కో పాఠం చొప్పున నేర్చుకోండి.",
    "A friendly, practical path to learning C, HTML, CSS and JavaScript — one clear lesson at a time.":"C, HTML, CSS, JavaScript నేర్చుకోవడానికి సులభమైన, ఆచరణాత్మక మార్గం — ఒక్కో పాఠం చొప్పున నేర్చుకోండి.",
    "Explore courses":"కోర్సులను అన్వేషించండి","See how it works":"ఇది ఎలా పనిచేస్తుందో చూడండి",
    "Start with the fundamentals":"ప్రాథమిక అంశాలతో ప్రారంభించండి","Learn • Practise • Build":"నేర్చుకోండి • సాధన చేయండి • నిర్మించండి",
    "BROWSER PREVIEW":"బ్రౌజర్ ప్రివ్యూ","BUILT FOR BEGINNERS":"ప్రారంభకుల కోసం రూపొందించబడింది",
    "NO EXPERIENCE NEEDED":"ముందస్తు అనుభవం అవసరం లేదు","LEARN AT YOUR PACE":"మీ వేగంతో నేర్చుకోండి",
    "Core web courses":"ప్రధాన వెబ్ కోర్సులు","Programming courses":"ప్రోగ్రామింగ్ కోర్సులు","Step-by-step path":"దశలవారీ అభ్యాస మార్గం",
    "Room to experiment":"ప్రయోగాలు చేయడానికి విస్తృత అవకాశం","Launch offer*":"ప్రారంభ ఆఫర్*",
    "THE FOUNDATIONS":"ప్రాథమిక అంశాలు","Three skills. One big beginning.":"మూడు నైపుణ్యాలు. ఒక గొప్ప ప్రారంభం.","Four skills. One big beginning.":"నాలుగు నైపుణ్యాలు. ఒక గొప్ప ప్రారంభం.",
    "Learn the building blocks behind every modern website.":"ప్రతి ఆధునిక వెబ్‌సైట్‌కు ఆధారమైన అంశాలను నేర్చుకోండి.","Learn C programming and the building blocks behind modern websites.":"C ప్రోగ్రామింగ్‌తో పాటు ఆధునిక వెబ్‌సైట్‌లకు అవసరమైన పునాది అంశాలను నేర్చుకోండి.",
    "A SIMPLE WAY TO LEARN":"నేర్చుకోవడానికి సులభమైన మార్గం","Understand it.":"అర్థం చేసుకోండి.",
    "Try it yourself.":"మీరే ప్రయత్నించండి.","Short explanations, examples you can change, and quick checks that help concepts stick. No complicated setup required.":"సంక్షిప్త వివరణలు, మార్చి చూడగల ఉదాహరణలు, భావనలు గుర్తుండేలా చిన్న పరీక్షలు. క్లిష్టమైన సెటప్ అవసరం లేదు.",
    "Try the code playground":"Code Playgroundలో సాధన చేయండి","Learn one concept":"ఒక్కో భావనను నేర్చుకోండి",
    "Start with a plain-language explanation and a small example.":"సులభమైన వివరణతో, చిన్న ఉదాహరణతో ప్రారంభించండి.",
    "Change the code":"Codeను మార్చండి","Experiment in your browser and see your changes instantly.":"మీ Browserలో ప్రయోగాలు చేసి మార్పులను వెంటనే చూడండి.",
    "Check your understanding":"మీ అవగాహనను పరీక్షించుకోండి","Answer a quick question and keep track of your learning.":"చిన్న ప్రశ్నకు సమాధానం ఇచ్చి మీ అభ్యాస పురోగతిని గమనించండి.",
    "YOUR FIRST EXPERIMENT":"మీ మొదటి ప్రయోగం","Make something. Right here.":"ఇక్కడే ఏదైనా రూపొందించండి.",
    "Edit the HTML and run it. Your browser becomes your classroom.":"HTMLను మార్చి Run చేయండి. మీ Browserనే మీ తరగతి గది.",
    "▶ Run code":"▶ కోడ్‌ను అమలు చేయండి","PREVIEW":"ప్రివ్యూ","● READY":"● సిద్ధంగా ఉంది",
    "TIP: Change the text, then select Run code.":"సూచన: Textను మార్చి, Run code ఎంచుకోండి.",
    "THE CODESAATHI PROMISE":"CodeSaathi హామీ","Made for the curious.":"తెలుసుకోవాలనే ఆసక్తి ఉన్నవారి కోసం.",
    "Built for the doers.":"సాధించి చూపేవారి కోసం.",
    "Start small, practise often, and turn what you learn into things you can share with the world.":"చిన్నగా ప్రారంభించండి, తరచూ సాధన చేయండి, నేర్చుకున్నదాన్ని ప్రపంచంతో పంచుకోగలిగే రూపంలోకి మార్చండి.",
    "Your friendly companion on the journey to building for the web.":"Web అభివృద్ధి నేర్చుకునే మీ ప్రయాణంలో మీకు తోడుగా ఉండే స్నేహితుడు.",
    "Playground":"ప్రాక్టీస్ ప్రదేశం","Contact":"సంప్రదించండి","Learn with curiosity.":"ఆసక్తితో నేర్చుకోండి.",
    "Courses":"కోర్సులు","Explore course ↗":"కోర్సును చూడండి ↗","Explore curriculum ↗":"పాఠ్య ప్రణాళికను చూడండి ↗",
    "FREE PREVIEW":"ఉచిత ప్రివ్యూ","Beginner friendly":"ప్రారంభకులకు అనుకూలం","lessons":"పాఠాలు",
    "launch offer*":"ప్రారంభ ఆఫర్*","of":"లో","completed":"పూర్తయ్యాయి","Course roadmap":"కోర్సు అభ్యాస మార్గం",
    "Start here:":"ఇక్కడ ప్రారంభించండి:","Try it:":"ప్రయత్నించండి:","Practice:":"సాధన:",
    "Mark lesson complete":"పాఠాన్ని పూర్తయినట్లు గుర్తించండి","✓ Lesson saved":"✓ పాఠం భద్రపరచబడింది",
    "STAGE 1 · UNDERSTAND":"దశ 1 · అర్థం చేసుకోండి","Understand the idea":"భావనను అర్థం చేసుకోండి",
    "STAGE 2 · HUMAN EXPLANATION":"దశ 2 · వివరణ","STAGE 2 · EXPLANATION":"దశ 2 · వివరణ",
    "See how it works":"ఇది ఎలా పనిచేస్తుందో తెలుసుకోండి",
    "STAGE 3 · WRITE, RUN, OBSERVE & PRACTISE":"దశ 3 · రాయండి, అమలు చేయండి, గమనించండి, సాధన చేయండి",
    "Try it yourself":"మీరే ప్రయత్నించండి","Open the practice area":"ప్రాక్టీస్ విభాగాన్ని తెరవండి",
    "Knowledge check:":"అవగాహన పరీక్ష:","More knowledge checks":"మరిన్ని అవగాహన పరీక్షలు",
    "Answer:":"సమాధానం:","Guided:":"మార్గదర్శక సాధన:","Independent:":"స్వతంత్ర సాధన:",
    "← Back to ":"← తిరిగి వెళ్లండి:","Loading ":"లోడ్ అవుతోంది: ",
    "This topic is not yet translated into your selected language. Showing the English lesson instead.":"ఈ అంశం మీరు ఎంచుకున్న భాషలో ఇంకా అనువదించబడలేదు. ప్రస్తుతం ఇంగ్లీష్ పాఠాన్ని చూపిస్తున్నాము.",
    "DRAFT LESSON · This content is not yet editorially reviewed or approved for release.":"ముసాయిదా పాఠం · ఈ కంటెంట్ ఇంకా సమీక్ష మరియు విడుదల ఆమోదం పొందలేదు.",
    "This lesson has not been authored in the selected language yet.":"ఈ పాఠం ఎంచుకున్న భాషలో ఇంకా రూపొందించబడలేదు.",
    "Could not load this lesson":"ఈ పాఠాన్ని లోడ్ చేయలేకపోయాము",
    "The authored curriculum could not be loaded. The original course preview remains available.":"పాఠ్య ప్రణాళికను లోడ్ చేయలేకపోయాము. అసలు కోర్సు ప్రివ్యూ అందుబాటులో ఉంటుంది.",
    "Load this lesson's starter code in the playground":"ఈ పాఠం ప్రారంభ Codeను Playgroundలో తెరవండి",
    "Programming Foundations":"ప్రోగ్రామింగ్ పునాదులు","C Programming":"C ప్రోగ్రామింగ్","SYSTEMS PROGRAMMING":"సిస్టమ్స్ ప్రోగ్రామింగ్","Learn C syntax, memory, functions, files and data structures.":"C సింటాక్స్, మెమరీ, ఫంక్షన్లు, ఫైళ్లు, డేటా నిర్మాణాలను నేర్చుకోండి.","CORE CONCEPTS":"ప్రధాన భావనలు",
    "Understand computers, programs and problem-solving before writing code.":"Code రాయడానికి ముందు కంప్యూటర్లు, ప్రోగ్రామ్‌లు, సమస్యల పరిష్కారం గురించి తెలుసుకోండి.",
    "Build meaningful, accessible document structure for the web.":"Web కోసం అర్థవంతమైన, అందరికీ అందుబాటులో ఉండే పేజీ నిర్మాణాన్ని రూపొందించండి.",
    "Control layout, typography, colour and responsive design.":"Layout, Typography, రంగులు, Responsive Designను నియంత్రించడం నేర్చుకోండి.",
    "Build interactive behaviour, logic and dynamic web experiences.":"Interactive పనితీరు, Logic, Dynamic Web అనుభవాలను రూపొందించండి.",
    "STRUCTURE":"నిర్మాణం","PRESENTATION":"రూపకల్పన","INTERACTION":"పరస్పర చర్య",
    "TOPICS":"అంశాలు","authored lesson topics · English and Telugu drafts":"పాఠ్య అంశాలు · English, తెలుగు పాఠాలు",
    "English and Telugu drafts":"English, తెలుగు పాఠ్యాలు","FREE PREVIEW":"ఉచిత ప్రివ్యూ",
    "of 14 completed":"లో 14 పూర్తయ్యాయి","of 110 completed":"లో 110 పూర్తయ్యాయి","of 164 completed":"లో 164 పూర్తయ్యాయి","of 213 completed":"లో 213 పూర్తయ్యాయి",
    "YOUR FIRST EXPERIMENT":"మీ మొదటి ప్రయోగం","THE FOUNDATIONS":"ప్రాథమిక అంశాలు",
    "© ":"© ","CodeSaathi. Learn with curiosity.":"CodeSaathi. ఆసక్తితో నేర్చుకోండి.",
    "*₹1 launch offer is subject to final course access and payment setup.":"*₹1 ప్రారంభ ఆఫర్ తుది కోర్సు ప్రవేశం, చెల్లింపు ఏర్పాట్లకు లోబడి ఉంటుంది.",
    "Hello, CodeSaathi!":"నమస్కారం, CodeSaathi!","I am learning to build for the web.":"నేను Web పేజీలు రూపొందించడం నేర్చుకుంటున్నాను.",
    "I made this work!":"నేను దీన్ని పనిచేయించాను!","Click me":"నన్ను క్లిక్ చేయండి"
  };
  const protectedTags = new Set(["SCRIPT","STYLE","CODE","PRE"]);
  const originals = new WeakMap();
  const attributeOriginals = new WeakMap();
  const editorEnglish = '<h1>Hello, CodeSaathi!</h1>\n<p>I am learning to build for the web.</p>\n<button onclick="document.querySelector(\'p\').textContent=\'I made this work!\' ">Click me</button>';
  const editorTelugu = '<h1>నమస్కారం, CodeSaathi!</h1>\n<p>నేను Web పేజీలు రూపొందించడం నేర్చుకుంటున్నాను.</p>\n<button onclick="document.querySelector(\'p\').textContent=\'నేను దీన్ని పనిచేయించాను!\' ">నన్ను క్లిక్ చేయండి</button>';
  function translate(root) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) {
      const node = walker.currentNode;
      if (!node.nodeValue.trim() || protectedTags.has(node.parentElement?.tagName)) continue;
      nodes.push(node);
    }
    nodes.forEach(node => {
      if (!originals.has(node)) originals.set(node, node.nodeValue);
      const original = originals.get(node), trimmed = original.trim();
      let translated = Object.hasOwn(te,trimmed) ? te[trimmed] : null;
      if (!translated) {
        translated = trimmed
          .replace(/^(\d+) authored lesson topics · English and Telugu drafts$/, "$1 పాఠ్య అంశాలు · English, తెలుగు పాఠ్యాలు")
          .replace(/^(\d+) TOPICS$/, "$1 అంశాలు")
          .replace(/^(\d+) of (\d+) completed$/, "$1 / $2 పూర్తయ్యాయి")
          .replace(/^(\d+) lessons$/, "$1 పాఠాలు")
          .replace(/^([A-Z]+) course$/, "$1 కోర్సు");
      }
      node.nodeValue = translated ? original.replace(trimmed, translated) : original;
    });
    root.querySelectorAll("[aria-label],[title],[placeholder]").forEach(el => {
      ["aria-label","title","placeholder"].forEach(attr => {
        const value = el.getAttribute(attr);
        if (!attributeOriginals.has(el)) attributeOriginals.set(el, {});
        const saved = attributeOriginals.get(el);
        if (!(attr in saved)) saved[attr] = value;
        if (saved[attr] && te[saved[attr]]) el.setAttribute(attr, te[saved[attr]]);
      });
    });
  }
  function restore(root) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) if (originals.has(walker.currentNode)) walker.currentNode.nodeValue = originals.get(walker.currentNode);
    root.querySelectorAll("[aria-label],[title],[placeholder]").forEach(el => {
      const saved = attributeOriginals.get(el);
      if (saved) Object.entries(saved).forEach(([attr,value]) => { if (value !== null) el.setAttribute(attr,value); });
    });
  }
  function apply(language) {
    const lang = SUPPORTED_LOCALES.includes(language) ? language : "en";
    document.documentElement.lang = lang;
    restore(document.body);
    if (lang === "te") translate(document.body);
    const editor = document.getElementById("codeEditor");
    if (editor) {
      const current = editor.value;
      if (current.trim() === editorEnglish.trim() || current.trim() === editorTelugu.trim()) {
        editor.value = lang === "te" ? editorTelugu : editorEnglish;
        document.getElementById("runCode")?.click();
      }
    }
    const notice = document.querySelector("#languageFallbackNotice");
    if (notice) {
      const unsupported = !["en","te"].includes(lang);
      notice.hidden = !unsupported;
      notice.textContent = unsupported ? "ఎంచుకున్న భాషలో UI అనువాదం ఇంకా పూర్తికాలేదు. అందుబాటులో లేని పాఠాలకు ప్రస్తుతం English చూపిస్తాము." : "";
    }
  }
  function init() {
    let lang = "en";
    try { lang = localStorage.getItem(KEY) || "en"; } catch {}
    const selector = document.querySelector("#languageSelect");
    if (selector) {
      selector.value = lang;
      selector.addEventListener("change", () => {
        try { localStorage.setItem(KEY, selector.value); } catch {}
        apply(selector.value);
      });
    }
    apply(lang);
    const observer = new MutationObserver(records => {
      if (document.documentElement.lang !== "te") return;
      records.forEach(record => record.addedNodes.forEach(node => {
        if (node.nodeType === Node.TEXT_NODE) {
          if (!originals.has(node)) originals.set(node,node.nodeValue);
          const original = originals.get(node), trimmed = original.trim();
          let translated = Object.hasOwn(te,trimmed) ? te[trimmed] : null;
          if (!translated) {
            translated = trimmed
              .replace(/^(\d+) authored lesson topics · English and Telugu drafts$/, "$1 పాఠ్య అంశాలు · English, తెలుగు పాఠ్యాలు")
              .replace(/^(\d+) TOPICS$/, "$1 అంశాలు")
              .replace(/^(\d+) of (\d+) completed$/, "$1 / $2 పూర్తయ్యాయి")
              .replace(/^(\d+) lessons$/, "$1 పాఠాలు");
          }
          if (translated) node.nodeValue = original.replace(trimmed,translated);
        } else if (node.nodeType === Node.ELEMENT_NODE && !protectedTags.has(node.tagName)) translate(node);
      }));
    });
    observer.observe(document.body,{childList:true,subtree:true});
    window.CodeSaathiI18n = Object.freeze({apply,language:()=>document.documentElement.lang});
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded",init,{once:true});
  else init();
})();
