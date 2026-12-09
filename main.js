/* ==========================================================================
   IIMB BBA (DBE) Term 1 — Sleek Scrolling & Study Engine (main.js)
   ========================================================================== */

(function () {
  "use strict";

  const ROOT_PREFIX = document.documentElement.getAttribute("data-root") || "";
  const SEARCH_ITEMS = [{"t": "Financial Statements & Business Performance (FA11x)", "k": "accounting balance sheet p&l fifo lifo wdv slm ratios dead clic", "u": "subjects/financial-statements.html", "tag": "Subject 01"}, {"t": "Business Statistics for Entrepreneurs I (DS11x)", "k": "mean median iqr outlier bayes binomial poisson uniform exponential normal z-score", "u": "subjects/business-statistics.html", "tag": "Subject 02"}, {"t": "Marketing Fundamentals (MK11x)", "k": "stp 5cs maslow new coke b2b resonating focus mediquip santoor cbbe plc grp dlight", "u": "subjects/marketing-fundamentals.html", "tag": "Subject 03"}, {"t": "Exploration into Entrepreneurship (EP12x)", "k": "nbe obe corridor mango tech amul lijjat shankara redbus instant pot effectuation lean", "u": "subjects/entrepreneurship.html", "tag": "Subject 04"}, {"t": "Creativity Mindset for Innovation & Imagination (EP11x)", "k": "novelty utility amabile system 1 2 flow cps six thinking hats scamper triz scqa pyramid", "u": "subjects/creative-mindset.html", "tag": "Subject 05"}, {"t": "Foundations of Business Communication \u2013 I (AE11x)", "k": "grammar collective nouns svo obc paragraph coherence capitalization oxford comma apostrophe", "u": "subjects/business-communication.html", "tag": "Subject 06"}, {"t": "Evolution of Business & Markets (Masterlink Reference)", "k": "evolution business markets history trade institutions notebooklm", "u": "subjects/evolution-of-business.html", "tag": "Reference 07"}, {"t": "Hostinger & GitHub Step-by-Step Deployment Guide", "k": "hostinger github hpanel public_html git deploy pages ssl https", "u": "hostinger-guide.html", "tag": "Deploy"}, {"t": "All 22 Cited Notebook Sources Directory", "k": "sources pdf citations drive acedbe masterlinks", "u": "sources/index.html", "tag": "Archive"}, {"t": "IIMB_FY1_NOTEBOOKLM.pdf \u2014 All 40 NotebookLM Links", "k": "masterlink notebooklm 40 links pdf", "u": "sources/iimb-fy1-notebooklm.html", "tag": "Masterlinks"}, {"t": "IIMB_Financial_Statements_All_8_Modules_Beginner_Guide_412_Questions.docx", "k": "financial statements & business performance (fa11x) beginner guide + 412 qs zero-commerce-background study companion covering all 8 fa11x modules with everyday stories, golden & modern dr/cr rules (dead clic), mind maps, complete ratio formulas, and 412 sourced questions.", "u": "sources/fsbp-beginner-guide.html", "tag": "Source File"}, {"t": "Financial Statements and Business Performance - Notes.pdf", "k": "financial statements & business performance (fa11x) course notes & formula sheet structured notes covering accounting mechanics, adjustment entries, 10 accounting concepts, revenue recognition (pocm, completed contract, cost recovery, consignment), inventory valuation (fifo, lifo, weighted avg, retail, nrv), depreciation (slm, wdv, syd, depletion), and common-size / trend / ratio analysis.", "u": "sources/fsbp-notes.html", "tag": "Source File"}, {"t": "Financial Statements and Business Performance - Quiz.pdf", "k": "financial statements & business performance (fa11x) practice quiz & pyq bank curated quiz and past-paper questions testing journal entries, fifo/weighted average stock valuation, warranty provisions, depreciation book values, and financial ratios.", "u": "sources/fsbp-quiz.html", "tag": "Source File"}, {"t": "Business_Statistics_All_4_Modules_Beginner_Master_Guide_PYQs.docx", "k": "business statistics for entrepreneurs i (ds11x_b2) 4-module guide + 217 pyqs assumes zero prior statistics background. covers descriptive statistics, probability & random variables, discrete distributions (bernoulli, binomial, poisson), and continuous distributions (uniform, exponential, normal) alongside 217 pyqs.", "u": "sources/bse-beginner-guide.html", "tag": "Source File"}, {"t": "BSE_Master_Guide_Goated.pdf", "k": "business statistics for entrepreneurs i (ds11x_b2) master guide & sheet decoder high-yield revision guide with the 10-second distribution picker flowchart, \u00b10.5 continuity correction drills, poisson rate rescaling (\u03bb = \u03bbt), and a line-by-line audit of prof. ananth krishnamurthy's official formula sheet.", "u": "sources/bse-master-guide.html", "tag": "Source File"}, {"t": "Business_Statistics_Formulas_with_Examples.pdf", "k": "business statistics for entrepreneurs i (ds11x_b2) formula sheet + examples every formula from modules 1\u20134 paired with a worked calculation using a running daily-sales dataset (4, 6, 7, 9, 10, 12, 30) plus business examples for every probability distribution.", "u": "sources/bse-formulas-examples.html", "tag": "Source File"}, {"t": "01Business_Stats1_Formulae.pdf", "k": "business statistics for entrepreneurs i (ds11x_b2) official exam formula sheet prof. ananth krishnamurthy's official exam formula sheet covering descriptive statistics, probability, random variables, covariance, and discrete/continuous distributions.", "u": "sources/bse-official-formulae.html", "tag": "Source File"}, {"t": "Business_Statistics_Modules_1_and_2_Notes (1).pdf & Revision Maps", "k": "business statistics for entrepreneurs i (ds11x_b2) handwritten companion & maps visual notes covering cross-sectional (a photo) vs time-series (a video), nominal\u2192ordinal\u2192interval\u2192ratio scales, skewness shapes, scatterplots (pattern \u2260 cause), outlier investigation discipline, and linear transform rules (y = ax + b).", "u": "sources/bse-notes-handwritten.html", "tag": "Source File"}, {"t": "Business Statistics Quizzes & Mid-Term (Quiz.pdf, Quiz (2).pdf, stats midterm b2.pdf)", "k": "business statistics for entrepreneurs i (ds11x_b2) pyqs & mid-term bank 60 pyqs (feb & mar 2026), 35-question feb 2026 paper, and 19-question batch 2 mid-term paper with worked solutions for iqr fences, sample sd, bayes, and distributions.", "u": "sources/bse-quizzes-pyqs.html", "tag": "Source File"}, {"t": "MF_Master_Guide_Goated.pdf", "k": "marketing fundamentals (mk11x) 8-module guide + 100 pyqs complete mastery book covering all 8 modules, 6 course cases (coca-cola, coca-cola india, new coke, kapoor car, mediquip, santoor), 100 audited pyqs, and a 25-question mock exam.", "u": "sources/mf-master-guide.html", "tag": "Source File"}, {"t": "MF_Last_Night_Playbook_Goated.pdf", "k": "marketing fundamentals (mk11x) 12 cheat cards & formula wall high-yield revision cards distilling 5cs, stp, 4ps/7ps, search/experience/credence qualities, d.light bep math, cloud nine grp math (3,200 grps \u00d7 \u20b910k = \u20b932m), and the 8-acronym master decoder.", "u": "sources/mf-playbook.html", "tag": "Source File"}, {"t": "Marketing Fundamentals - Notes.pdf, Mind Maps & 100-Q Quiz.pdf", "k": "marketing fundamentals (mk11x) notes, visual maps & 100 pyqs core acedbe notes, visual flowcharts (stp flow, buyer readiness funnel, value proposition ladder, 5 product levels, plc matrix, line strategies), and 100 answered pyqs.", "u": "sources/mf-notes-mindmaps.html", "tag": "Source File"}, {"t": "EIE_Master_Guide_Goated.pdf", "k": "exploration into entrepreneurship (ep12x) 4-module guide + 85 pyqs active-recall guide mapping all 4 modules, 22+ indian founder cases (prathima seethur, satya prasad, rishi kulkarni, mango tech, rescript, open music school, gocoop, neurosynaptic, happy hands, unifold), and 85 official pyqs.", "u": "sources/eie-master-guide.html", "tag": "Source File"}, {"t": "EIE_Last_Night_Playbook_Goated.pdf", "k": "exploration into entrepreneurship (ep12x) 12 cheat cards & 22-case wall exam-eve playbook with the side-by-side 22-case & thinker wall, deliberate vs accidental matrix, reversibility ranking, and effectuation vs lean startup comparison.", "u": "sources/eie-playbook.html", "tag": "Source File"}, {"t": "Explorations in Entrepreneurship - Handwritten Notes, Notes.pdf, Mind Maps & 85-Q Quiz", "k": "exploration into entrepreneurship (ep12x) handwritten notes & flowcharts combines color-coded handwritten notes, visual flowcharts (lijjat papad, network effects, 7 entry routes, lean startup loop), acedbe course notes, and 85 answered pyqs.", "u": "sources/eie-notes-handwritten.html", "tag": "Source File"}, {"t": "Creativity Mindset for Innovation and Imagination - Notes.pdf, Mind Maps & Quiz", "k": "creativity mindset for innovation & imagination (ep11x) notes, flowcharts & case toolkit complete notes and flowcharts covering novelty+utility, 5 discovery skills, system 1 vs system 2, flow channel, itc resilience (ignore 50 / tolerate 40 / confront 10), 3-stage cps, impact-frequency & impact-time matrices, six thinking hats, 10 ideation techniques, and scqa/pyramid/success/fab.", "u": "sources/cm-notes-mindmaps.html", "tag": "Source File"}, {"t": "FBC1_Last_Night_Playbook_Goated.pdf", "k": "foundations of business communication \u2013 i (ae11x) 12 cheat cards & 115-pyq audit audits all 115 official fbc-1 pyqs across business caselets (econow, accountancy, sparklife, sagatec, lustre beauty, meridian bank). covers collective noun singularity, obc rules, capitalization traps, dialect vs accent, critique vs blurb, and 3-beat punctuation.", "u": "sources/fbc-playbook.html", "tag": "Source File"}, {"t": "Foundations of Business Communication \u2013 I - Notes.pdf & 115-Q Quiz.pdf", "k": "foundations of business communication \u2013 i (ae11x) course notes & 115 pyqs full syllabus notes across words & usage, svo sentences & reed-kellogg diagramming, paragraphs (obc, unity, coherence, 6-step writing process, business report anatomy), and punctuation mechanics, plus 115 answered pyqs.", "u": "sources/fbc-notes-quiz.html", "tag": "Source File"}, {"t": "MAJOR SUBJECTS PLAN.pdf & IIMB_MCP_Student_Study_Playbook.pdf", "k": "study strategy & beginner analogies revision plan & 10-hr framework zero-jargon stories (college fest bracelet stall for stats & accounting; 'lowkey roses' for marketing), 15-day exam sprint calendar, and realistic 10-hour weekly study allocation.", "u": "sources/major-subjects-plan.html", "tag": "Source File"}, {"t": "AceDBE: Excel BBA-DBE Exams (acedbe.in)", "k": "community portal & term 1 repository web resource student-built iimb bba-dbe exam hub hosting notes, pyqs, marks calculators, subject pages (ae11x, ds11x_b2, ep11x, ep12x, fa11x, mk11x, id21x), and links to the official learner dashboard & academic cell repository.", "u": "sources/acedbe-portal.html", "tag": "Source File"}, {"t": "IIMB BBA DBE Study Companion & Batch3-how-it-works.pdf (Dungeon)", "k": "interactive study tools & daily mcqs web companion & practice app two student-built term 1 tools in this notebook: rahul khatri's searchable 46-course study companion & concept map, and aneeket das's dungeon (batch 3) daily two-module + mcq streak practice tracker.", "u": "sources/study-companion-dungeon.html", "tag": "Source File"}];

  // 1. Theme Persistence (Obsidian Dark default <-> Warm Editorial Paper)
  const THEME_KEY = "iimb_dbe_v2_theme";
  const savedTheme = localStorage.getItem(THEME_KEY);
  if (savedTheme === "light") {
    document.documentElement.setAttribute("data-theme", "light");
  }

  const themeBtn = document.getElementById("themeToggle");
  function syncThemeBtn() {
    if (!themeBtn) return;
    const isLight = document.documentElement.getAttribute("data-theme") === "light";
    themeBtn.textContent = isLight ? "◐ Obsidian" : "☀ Paper";
  }
  syncThemeBtn();

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const isLight = document.documentElement.getAttribute("data-theme") === "light";
      const next = isLight ? "dark" : "light";
      if (next === "light") document.documentElement.setAttribute("data-theme", "light");
      else document.documentElement.removeAttribute("data-theme");
      localStorage.setItem(THEME_KEY, next);
      syncThemeBtn();
    });
  }

  // 2. Continuous Scroll-Progress Bar (JS fallback + CSS scroll-timeline)
  const progressBar = document.getElementById("scrollProgressBar");
  const supportsScrollTimeline = CSS && CSS.supports && CSS.supports("animation-timeline: scroll()");
  if (progressBar && supportsScrollTimeline) {
    progressBar.classList.add("native-ready");
  } else if (progressBar) {
    window.addEventListener("scroll", () => {
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docH > 0 ? Math.min(100, Math.max(0, (window.scrollY / docH) * 100)) : 0;
      progressBar.style.width = pct + "%";
    }, { passive: true });
  }

  // 3. Staggered Scroll Reveals + Dynamic Ambient Glow Shifting
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && reveals.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }

  // Ambient glow shift per section
  const glowHost = document.querySelector(".ambient-glow");
  const glowSections = document.querySelectorAll("[data-glow-a]");
  if ("IntersectionObserver" in window && glowHost && glowSections.length) {
    const gio = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          glowHost.style.setProperty("--glow-a", e.target.getAttribute("data-glow-a"));
          if (e.target.getAttribute("data-glow-b")) {
            glowHost.style.setProperty("--glow-b", e.target.getAttribute("data-glow-b"));
          }
        }
      });
    }, { threshold: 0.35 });
    glowSections.forEach((s) => gio.observe(s));
  }

  // 4. Horizontal Scroll-Snap Deck Arrows
  const snapRail = document.getElementById("subjectSnapRail");
  const deckPrev = document.getElementById("deckPrev");
  const deckNext = document.getElementById("deckNext");
  if (snapRail && deckPrev && deckNext) {
    deckPrev.addEventListener("click", () => snapRail.scrollBy({ left: -360, behavior: "smooth" }));
    deckNext.addEventListener("click", () => snapRail.scrollBy({ left: 360, behavior: "smooth" }));
  }

  // 5. Module Completion Tracker (shared across ALL pages via localStorage)
  const DONE_KEY = "iimb_dbe_v2_done_modules";
  const TOTAL_TERM_MODULES = 32;
  let doneMap = {};
  try { doneMap = JSON.parse(localStorage.getItem(DONE_KEY) || "{}"); } catch (e) { doneMap = {}; }

  function refreshGlobalProgress() {
    const count = Object.values(doneMap).filter(Boolean).length;
    const pct = Math.min(100, Math.round((count / TOTAL_TERM_MODULES) * 100));
    document.querySelectorAll("[data-global-progress]").forEach((el) => {
      el.textContent = `${pct}% · ${count}/${TOTAL_TERM_MODULES}`;
    });
    document.querySelectorAll("[data-subject-key]").forEach((el) => {
      const key = el.getAttribute("data-subject-key");
      const total = Number(el.getAttribute("data-subject-total") || 1);
      const subDone = Object.entries(doneMap).filter(([k, v]) => v && k.startsWith(key + "-")).length;
      el.textContent = `${subDone}/${total} done`;
    });
  }

  document.querySelectorAll(".mod-done-input").forEach((cb) => {
    const id = cb.getAttribute("data-mod-id");
    if (id && doneMap[id]) cb.checked = true;
    cb.addEventListener("change", () => {
      if (id) {
        doneMap[id] = cb.checked;
        localStorage.setItem(DONE_KEY, JSON.stringify(doneMap));
        refreshGlobalProgress();
      }
    });
  });
  refreshGlobalProgress();

  // 6. Floating Reading Rail & Dock Active Spy
  const spyLinks = document.querySelectorAll(".rail-dot[href^='#'], .dock-item[href^='#']");
  if (spyLinks.length) {
    const targets = Array.from(new Set(Array.from(spyLinks).map((l) => l.getAttribute("href"))))
      .map((id) => document.querySelector(id))
      .filter(Boolean);
    window.addEventListener("scroll", () => {
      let activeId = targets[0] ? targets[0].id : "";
      const y = window.scrollY + 180;
      for (const t of targets) {
        if (t.offsetTop <= y) activeId = t.id;
      }
      spyLinks.forEach((l) => {
        l.classList.toggle("active", l.getAttribute("href") === "#" + activeId);
      });
    }, { passive: true });
  }

  // 7. ⌘K Command Palette (Zero-Clutter Global Search)
  const cmdOverlay = document.getElementById("cmdOverlay");
  const cmdInput = document.getElementById("cmdInput");
  const cmdList = document.getElementById("cmdList");

  function renderCmd(q) {
    if (!cmdList) return;
    const term = (q || "").trim().toLowerCase();
    const hits = term
      ? SEARCH_ITEMS.filter((i) => i.t.toLowerCase().includes(term) || i.k.includes(term)).slice(0, 10)
      : SEARCH_ITEMS.slice(0, 8);
    if (!hits.length) {
      cmdList.innerHTML = '<div style="padding:18px;color:var(--text-muted);font-size:0.9rem;">No matches. Try: FIFO, Bayes, Maslow, SCAMPER, Corridor, OBC, Hostinger</div>';
      return;
    }
    cmdList.innerHTML = hits
      .map((h) => `<a class="cmd-item" href="${ROOT_PREFIX}${h.u}"><span>${h.t}</span><small>${h.tag}</small></a>`)
      .join("");
  }

  function openCmd() {
    if (!cmdOverlay) return;
    cmdOverlay.classList.add("open");
    renderCmd("");
    if (cmdInput) { cmdInput.value = ""; cmdInput.focus(); }
  }

  function closeCmd() {
    if (cmdOverlay) cmdOverlay.classList.remove("open");
  }

  document.querySelectorAll("[data-open-cmd]").forEach((btn) => btn.addEventListener("click", openCmd));
  if (cmdOverlay) {
    cmdOverlay.addEventListener("click", (e) => { if (e.target === cmdOverlay) closeCmd(); });
  }
  if (cmdInput) {
    cmdInput.addEventListener("input", () => renderCmd(cmdInput.value));
  }

  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (cmdOverlay && cmdOverlay.classList.contains("open")) closeCmd();
      else openCmd();
    } else if (e.key === "Escape") {
      closeCmd();
    }
  });

  // 8. Interactive Practice Quiz Engine
  document.querySelectorAll(".quiz-item").forEach((item) => {
    const correct = Number(item.getAttribute("data-correct"));
    const exp = item.getAttribute("data-exp") || "";
    const btns = item.querySelectorAll(".quiz-btn");
    const box = item.querySelector(".quiz-explain");

    btns.forEach((btn, idx) => {
      btn.addEventListener("click", () => {
        btns.forEach((b) => b.classList.remove("is-right", "is-wrong"));
        if (idx === correct) {
          btn.classList.add("is-right");
          if (box) { box.innerHTML = `<strong>Correct.</strong> ${exp}`; box.classList.add("show"); }
        } else {
          btn.classList.add("is-wrong");
          if (btns[correct]) btns[correct].classList.add("is-right");
          if (box) { box.innerHTML = `<strong>Not quite.</strong> ${exp}`; box.classList.add("show"); }
        }
      });
    });
  });
})();
