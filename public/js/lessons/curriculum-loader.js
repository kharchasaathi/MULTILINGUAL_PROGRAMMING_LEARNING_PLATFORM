/* CodeSaathi curriculum loader v1.
 * Loads authored lesson JSON by stable topic ID and selected language.
 * Content is rendered as text; lesson JSON is never inserted as HTML.
 */
(() => {
  "use strict";
  const INDEX_URL = "/content/curriculum-index.json";
  const LANGUAGE_KEY = "codesaathi.language.v1";
  const PROGRESS_KEY = "codesaathi.curriculum.progress.v1";
  const $ = (selector, root = document) => root.querySelector(selector);
  const text = (tag, className, value) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (value !== undefined) node.textContent = value;
    return node;
  };
  let index = null;
  let activeCourse = null;
  let loadSequence = 0;
  const getLanguage = () => {
    try { return localStorage.getItem(LANGUAGE_KEY) || "en"; } catch { return "en"; }
  };
  const readProgress = () => {
    try { return JSON.parse(localStorage.getItem(PROGRESS_KEY) || "{}"); } catch { return {}; }
  };
  const saveProgress = (topicId) => {
    const progress = readProgress();
    progress[topicId] = { completed: true, completedAt: new Date().toISOString() };
    try { localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress)); } catch {}
  };
  const courseKey = id => id === "web_platform" ? "web-platform" : id;
  const topicsFor = (courseId) => index.topics.filter(item => courseKey(item.courseId) === courseKey(courseId)).sort((a,b) => a.topicId.localeCompare(b.topicId, "en", {numeric:true}));
  const courseNames = {
    integrated: ["Integrated Web Projects", "PROJECTS", "Combine web technologies in a practical project.", "P"],
    "web-platform": ["Web Platform", "WEB FUNDAMENTALS", "Explore web standards, browsers and accessibility.", "W"],
    foundation: ["Programming Foundations", "CORE CONCEPTS", "Understand computers, programs and problem-solving before writing code.", "F"],
    html: ["HTML", "STRUCTURE", "Build meaningful, accessible document structure for the web.", "HTML"],
    css: ["CSS", "PRESENTATION", "Control layout, typography, colour and responsive design.", "CSS"],
    javascript: ["JavaScript", "INTERACTION", "Build interactive behaviour, logic and dynamic web experiences.", "JS"],
    c: ["C Programming", "SYSTEMS PROGRAMMING", "Learn C syntax, memory, functions, files and data structures.", "C"],
    cpp: ["C++ Programming", "MODERN SYSTEMS & OBJECT-ORIENTED PROGRAMMING", "Learn modern C++ fundamentals, classes, templates, standard-library tools and safe resource management.", "C++"],
    python: ["Python Programming", "GENERAL-PURPOSE PROGRAMMING", "Learn Python fundamentals, automation, data handling, object-oriented programming and practical application development.", "PY"],
    sql: ["SQL Programming", "RELATIONAL DATABASES", "Learn relational database concepts, write SQL queries and design reliable data structures.", "SQL"],
    java: ["Java Programming", "JAVA FUNDAMENTALS & OBJECT-ORIENTED PROGRAMMING", "Learn Java syntax, object-oriented programming, collections, exceptions, threads and file handling.", "JAVA"]
  };

  function renderCourseCards() {
    const grid = $("#courseGrid");
    if (!grid) return;
    const progress = readProgress();
    const each = index.courses.map(courseId => {
      const meta = courseNames[courseId] || [courseId];
      const items = topicsFor(courseId);
      const completed = items.filter(item => progress[item.topicId]?.completed).length;
      const button = text('button', 'course-card cs-course');
      button.type = "button";
      button.dataset.courseNav = courseId;
      button.dataset.curriculumCourse = courseId;
      const icon = text("span", "cs-glyph", meta[3]);
      icon.setAttribute("aria-hidden", "true");
      const name = text("span");
      name.append(text("strong", "", meta[0]), text("small", "", completed ? completed + " of " + items.length + " completed" : items.length + " lessons"));
      button.append(icon, name, text("span", "cs-go", "↗"));
      return button;
    });
    grid.replaceChildren(...each);
  }

  function showCourse(courseId) {
    loadSequence += 1;
    courseId = courseKey(courseId);
    activeCourse = courseId;
    const meta = courseNames[courseId];
    const topics = topicsFor(courseId);
    const container = $("#lessonContent");
    container.replaceChildren();
    container.append(text("div", "eyebrow", meta[1] + " · " + topics.length + " TOPICS"));
    const courseHeading = text("h2", "", meta[0] + " curriculum");
    container.append(courseHeading);
    container.append(text("p", "", meta[2]));
    if (courseId === "c") {
      const compilerLink = text("a", "c-compiler-launch", "Open the dedicated C Compiler ↗");
      compilerLink.href = "/c-compiler.html";
      compilerLink.target = "_blank";
      compilerLink.rel = "noopener noreferrer";
      compilerLink.setAttribute("aria-label", "Open CodeSaathi C Compiler in a new tab");
      container.append(compilerLink);
      container.append(text("p", "c-compiler-note", "Compile and run C examples in a separate browser-based Clang environment. The first visit downloads the compiler toolchain."));
    }
    const finder = text('input', 'cs-field');
    finder.type = 'search';
    finder.placeholder = 'Find a lesson by name or ID';
    finder.setAttribute('aria-label', finder.placeholder);
    const empty = text('p', '', 'No matching lessons.');
    empty.hidden = true;
    finder.addEventListener('input', () => {
      const q = finder.value.toLowerCase().trim();
      let matches = 0;
      container.querySelectorAll('.curriculum-module').forEach(group => {
        let visible = false;
        group.querySelectorAll('button').forEach(b => {
          b.hidden = !b.textContent.toLowerCase().includes(q);
          if (!b.hidden) { visible = true; matches++; }
        });
        group.hidden = !visible;
      });
      empty.hidden = matches > 0;
    });
    container.append(finder, empty);
    const more = text('a', 'cs-text-link', 'Full topic list · including upcoming topics →');
    more.href = '#course/' + courseId;
    more.addEventListener('click', () => $('#lessonDialog').close());
    container.append(more);
    const completed = readProgress();
    const modules = new Map();
    topics.forEach(topic => {
      if (!modules.has(topic.moduleId)) modules.set(topic.moduleId, []);
      modules.get(topic.moduleId).push(topic);
    });
    document.querySelectorAll("[data-course-nav]").forEach(button => {
      const selected = button.dataset.courseNav === courseId;
      button.classList.toggle("is-active", selected);
      if (selected) button.setAttribute("aria-current", "page");
      else button.removeAttribute("aria-current");
    });
    modules.forEach((moduleTopics, moduleId) => {
      const section = text("section", "curriculum-module");
      section.append(text("h3", "", moduleId + " · " + moduleTopics.length + " topics"));
      const list = text("div", "curriculum-topic-list");
      moduleTopics.forEach(topic => {
        const button = text("button", "curriculum-topic-button", (completed[topic.topicId]?.completed ? "✓ " : "") + topic.topicId + " · " + (topic.title || topic.topicId));
        button.type = "button";
        button.dataset.topicId = topic.topicId;
        button.addEventListener("click", () => loadTopic(topic));
        list.append(button);
      });
      section.append(list);
      container.append(section);
    });
    const dialog = $("#lessonDialog");
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
  }

  async function loadTopic(topic) {
    const container = $("#lessonContent");
    const language = getLanguage();
    const requestedPath = topic.languages[language];
    const actualLanguage = requestedPath ? language : "en";
    const path = requestedPath || topic.languages.en;
    const sequence = ++loadSequence;
    if (!path) {
      window.CodeSaathiAcademy?.soon(topic.title);
      showCourse(topic.courseId);
      return;
    }
    const loading = text("p", "curriculum-loading", "Loading " + topic.topicId + "…");
    container.replaceChildren(loading);
    try {
      const response = await fetch(path, { cache: "no-cache" });
      if (!response.ok) throw new Error("HTTP " + response.status);
      const lesson = await response.json();
      if (sequence !== loadSequence) return;
      const hasSharedStages = lesson?.stages?.understand && lesson?.stages?.explain && lesson?.stages?.practise;
      const hasCppStages = lesson?.courseId === "cpp" && lesson?.stages?.understand && Array.isArray(lesson.examples) && lesson.practise;
      if (!lesson || lesson.topicId !== topic.topicId || (!hasSharedStages && !hasCppStages)) {
        throw new Error("Lesson content does not match the expected contract.");
      }
      renderLesson(lesson, actualLanguage !== language);
    } catch (error) {
      if (sequence !== loadSequence) return;
      const back = text("button", "curriculum-back", "← Back to lessons");
      back.addEventListener("click", () => showCourse(topic.courseId));
      container.replaceChildren(back);
      if (error.message === 'HTTP 404') {
        window.CodeSaathiAcademy?.soon(topic.title);
      } else {
        const retry = text("button", "curriculum-back", "Retry");
        retry.addEventListener("click", () => loadTopic(topic));
        container.append(text("p", "curriculum-error", "Could not load this lesson (" + topic.topicId + "). Check your connection and try again."), retry);
      }
    }
  }

  function renderLesson(lesson, usedFallback) {
    const container = $("#lessonContent");
    container.replaceChildren();
    const back = text("button", "curriculum-back", "← Back to " + (courseNames[activeCourse]?.[0] || "curriculum"));
    back.type = "button";
    back.addEventListener("click", () => showCourse(activeCourse));
    const notices = [];
    if (usedFallback) {
      notices.push(text("p", "curriculum-fallback", "This topic is not yet translated into the selected language. Showing the English lesson instead."));
    }
    // Editorial workflow status stays in lesson metadata; do not expose internal draft labels in the learner UI.
    const understand = lesson.stages.understand;
    const explain = lesson.stages.explain;
    // Normalize the authored C++ lesson contract (top-level examples/practice/assessment)
    // into the reusable three-stage renderer without changing source JSON files.
    const practice = lesson.stages.practise || lesson.practise || lesson.practice || {};
    const examples = Array.isArray(explain?.examples) ? explain.examples : (Array.isArray(lesson.examples) ? lesson.examples : []);
    const explanationText = explain?.narrative || explain?.explain || understand?.explain || lesson.explanation || "";
    const code = lesson.practice?.starterCode || (lesson.courseId === "cpp" || lesson.courseId === "c"
      ? examples.find(example => typeof example.code === "string" && example.code.trim())?.code || ""
      : "");
    const questions = (lesson.assessment?.questions || []).map(question => ({ ...question, answer: Number.isInteger(question.answer) ? question.options?.[question.answer] : question.answer }));
    const onComplete = () => {
      saveProgress(lesson.topicId);
      const button = $("#markLesson", container);
      if (button) { button.textContent = "✓ Lesson saved"; button.disabled = true; }
      renderCourseCards();
    };
    window.CodeSaathiLessonTemplate.render(container, {
      title: lesson.topicId + " · " + lesson.title,
      learningObjectives: lesson.learningObjectives,
      understand: [understand.concept, understand.whyItMatters].filter(Boolean).join("\n\n"),
      context: [understand.history, understand.analogyLimit].filter(Boolean).join("\n\n"),
      explanation: explanationText,
      analogy: understand.analogy,
      examples,
      code,
      practice: "Guided: " + (practice.guidedTask || "") + "\n\nIndependent: " + (practice.independentTask || ""),
      hints: practice.hints || [],
      questions,
      onComplete
    });
    container.prepend(back, ...notices);
    if (readProgress()[lesson.topicId]?.completed) {
      const completedButton = $("#markLesson", container);
      if (completedButton) {
        completedButton.textContent = "✓ Lesson saved";
        completedButton.disabled = true;
        completedButton.setAttribute("aria-disabled", "true");
      }
    }
const link = $(".lesson-practice-link", container);
    if (link && lesson.courseId === "java") {
      const javaExample = examples.find(example => typeof example.code === "string" && example.code.trim());
      if (javaExample) {
        const javaState = { language: "java", code: javaExample.code, stdin: "" };
        const stateBytes = new TextEncoder().encode(JSON.stringify(javaState));
        let stateBinary = "";
        stateBytes.forEach(byte => { stateBinary += String.fromCharCode(byte); });
        const stateToken = btoa(stateBinary).replaceAll("+", "-").replaceAll("/", "_").replace(/=+$/, "");
        link.href = "/java-playground.html#code=" + stateToken;
        link.textContent = "Open this lesson's example in Java Playground ↗";
      } else {
        link.href = "/java-playground.html";
        link.textContent = "Open Java Playground ↗";
      }
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    } else if (link && (lesson.courseId === "cpp" || lesson.courseId === "c")) {
      const language = lesson.courseId;
      const starter = code || (language === "cpp"
        ? '#include <iostream>\n\nint main() {\n    std::cout << "Hello, CodeSaathi!\\\n";\n    return 0;\n}\n'
        : '#include <stdio.h>\n\nint main(void) {\n    printf("Hello, CodeSaathi!\\\n");\n    return 0;\n}\n');
      const stateBytes = new TextEncoder().encode(JSON.stringify({ language, code: starter, stdin: "" }));
      let stateBinary = "";
      stateBytes.forEach(byte => { stateBinary += String.fromCharCode(byte); });
        const stateToken = btoa(stateBinary).replaceAll("+", "-").replaceAll("/", "_").replace(/=+$/, "");
      link.href = (language === "cpp" ? "/cpp-compiler.html" : "/c-compiler.html") + "#code=" + stateToken;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = "Open this lesson's code in the " + (language === "cpp" ? "C++" : "C") + " Compiler ↗";
    } else if (link && lesson.courseId === "python") {
      const pythonExample = examples.find(example => typeof example.code === "string" && example.code.trim());
      if (pythonExample) {
        const pythonState = { language: "python", code: pythonExample.code, stdin: "" };
        const stateBytes = new TextEncoder().encode(JSON.stringify(pythonState));
        let stateBinary = "";
        stateBytes.forEach(byte => { stateBinary += String.fromCharCode(byte); });
        const stateToken = btoa(stateBinary).replaceAll("+", "-").replaceAll("/", "_").replace(/=+$/, "");
        link.href = "/python-playground.html#code=" + stateToken;
        link.textContent = "Open this lesson's example in Python Playground ↗";
      } else {
        link.href = "/python-playground.html";
        link.textContent = "Open Python Playground ↗";
      }
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    } else if (link && lesson.courseId === "sql") {
      const sqlStarter = code || examples.find(example => typeof example.code === "string" && example.code.trim())?.code || "";
      if (sqlStarter) {
        const sqlState = { language: "sql", code: sqlStarter, topicId: lesson.topicId };
        const stateBytes = new TextEncoder().encode(JSON.stringify(sqlState));
        let stateBinary = "";
        stateBytes.forEach(byte => { stateBinary += String.fromCharCode(byte); });
        const stateToken = btoa(stateBinary).replaceAll("+", "-").replaceAll("/", "_").replace(/=+$/, "");
        link.href = "/sql-playground.html#code=" + stateToken;
        link.textContent = "Open this lesson's example in SQL Playground ↗";
      } else {
        link.href = "/sql-playground.html";
        link.textContent = "Open SQL Playground ↗";
      }
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    } else if (link) {
      link.addEventListener("click", event => {
        event.preventDefault();
        if (code) {
          const editor = $("#codeEditor");
          if (editor) {
            const mode = lesson.practice?.playgroundMode || "html";
            editor.dataset.playgroundMode = mode;
            editor.setAttribute("aria-label", mode === "css" ? "CSS code editor" : mode === "javascript" ? "JavaScript code editor" : mode === "combined" ? "Combined HTML CSS JavaScript code editor" : "HTML code editor");
            editor.value = code;
            const fileLabel = $(".editor-toolbar span");
            if (fileLabel) {
              fileLabel.textContent = mode === "css" ? "styles.css" : mode === "javascript" ? "app.js" : mode === "combined" ? "index.html + styles + script" : "index.html";
            }
            $("#runCode")?.click();
          }
        }
        $("#lessonDialog")?.close();
        if ($("#homePanel")?.hidden) location.hash = "practice";
        else $("#practice")?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
      link.textContent = code ? "Load this lesson's starter code in the playground" : "Open the practice area";
    }
    window.CodeSaathiAcademy?.related(lesson.topicId, container);
    $('#lessonDialog').scrollTop = 0;
    container.scrollTop = 0;
  }

  async function init() {
    const grid = $("#courseGrid");
    if (!grid || !$("#lessonDialog") || !window.CodeSaathiLessonTemplate) return;
    try {
      const response = await fetch(INDEX_URL, { cache: "no-cache" });
      if (!response.ok) throw new Error("HTTP " + response.status);
      index = await response.json();
      if (index.version !== 1 || !Array.isArray(index.topics)) throw new Error("Unsupported curriculum index version.");
      renderCourseCards();
      const dialog = $("#lessonDialog");
      dialog.addEventListener("close", () => {
        if (dialog.open) return;
        loadSequence++;
        document.querySelectorAll("[data-course-nav]").forEach(el => {
          el.removeAttribute("aria-current"); el.classList.remove("is-active");
        });
      });
      const subjectNavigation = $("#subjectNavigation");
      subjectNavigation?.addEventListener("click", event => {
        const button = event.target.closest("[data-course-nav]");
        if (!button) return;
        showCourse(button.dataset.courseNav);
      });
      grid.addEventListener("click", event => {
        const button = event.target.closest("[data-curriculum-course]");
        if (!button) return;
        event.preventDefault();
        event.stopImmediatePropagation();
        showCourse(button.dataset.curriculumCourse);
      }, true);
      return {index, showCourse, readProgress, openLesson(topic) {
        activeCourse = courseKey(topic.courseId);
        if (!dialog.open) dialog.showModal();
        dialog.scrollTop = 0;
        loadTopic(topic);
      }};
    } catch (error) {
      console.error("CodeSaathi curriculum could not initialize:", error);
      const notice = text("p", "curriculum-error", "The curriculum could not be loaded. Check your connection and reload the page to try again.");
      grid.prepend(notice);
      document.querySelectorAll("[data-course-nav]").forEach(button => { button.disabled = true; });
    }
  }
  window.CodeSaathiCourses = init();
})();