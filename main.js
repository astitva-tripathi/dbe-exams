/* ==========================================================================
   IIMB BBA (DBE) Term 1 — Sleek Scrolling & Study Engine (main.js)
   ========================================================================== */

(function () {
  "use strict";

  const ROOT_PREFIX = document.documentElement.getAttribute("data-root") || "";
  const SEARCH_ITEMS = [{"t": "Financial Statements & Business Performance (FA11x)", "k": "accounting balance sheet p&l fifo lifo wdv slm ratios dead clic", "u": "subjects/financial-statements.html", "tag": "Subject 01"}, {"t": "Business Statistics for Entrepreneurs I (DS11x)", "k": "mean median iqr outlier bayes binomial poisson uniform exponential normal z-score", "u": "subjects/business-statistics.html", "tag": "Subject 02"}, {"t": "Marketing Fundamentals (MK11x)", "k": "stp 5cs maslow new coke b2b resonating focus mediquip santoor cbbe plc grp dlight", "u": "subjects/marketing-fundamentals.html", "tag": "Subject 03"}, {"t": "Exploration into Entrepreneurship (EP12x)", "k": "nbe obe corridor mango tech amul lijjat shankara redbus instant pot effectuation lean", "u": "subjects/entrepreneurship.html", "tag": "Subject 04"}, {"t": "Creativity Mindset for Innovation & Imagination (EP11x)", "k": "novelty utility amabile system 1 2 flow cps six thinking hats scamper triz scqa pyramid", "u": "subjects/creative-mindset.html", "tag": "Subject 05"}, {"t": "Foundations of Business Communication \u2013 I (AE11x)", "k": "grammar collective nouns svo obc paragraph coherence capitalization oxford comma apostrophe", "u": "subjects/business-communication.html", "tag": "Subject 06"}, {"t": "Evolution of Business & Markets (Masterlink Reference)", "k": "evolution business markets history trade institutions notebooklm", "u": "subjects/evolution-of-business.html", "tag": "Reference 07"}, {"t": "Downloads Vault \u2014 All 36 Study PDFs & DOCX Guides", "k": "download pdf docx notes quiz formula sheet midterm playbook mind maps offline files", "u": "downloads.html", "tag": "\u2193 36 Files"}, {"t": "All 22 Cited Notebook Sources Directory", "k": "sources pdf citations drive acedbe masterlinks", "u": "sources/index.html", "tag": "Archive"}, {"t": "IIMB_FY1_NOTEBOOKLM.pdf \u2014 All 40 NotebookLM Links", "k": "masterlink notebooklm 40 links pdf", "u": "sources/iimb-fy1-notebooklm.html", "tag": "Masterlinks"}, {"t": "IIMB_Financial_Statements_All_8_Modules_Beginner_Guide_412_Questions.docx", "k": "financial statements & business performance (fa11x) beginner guide + 412 qs zero-commerce-background study companion covering all 8 fa11x modules with everyday stories, golden & modern dr/cr rules (dead clic), mind maps, complete ratio formulas, and 412 sourced questions.", "u": "sources/fsbp-beginner-guide.html", "tag": "Source File"}, {"t": "Financial Statements and Business Performance - Notes.pdf", "k": "financial statements & business performance (fa11x) course notes & formula sheet structured notes covering accounting mechanics, adjustment entries, 10 accounting concepts, revenue recognition (pocm, completed contract, cost recovery, consignment), inventory valuation (fifo, lifo, weighted avg, retail, nrv), depreciation (slm, wdv, syd, depletion), and common-size / trend / ratio analysis.", "u": "sources/fsbp-notes.html", "tag": "Source File"}, {"t": "Financial Statements and Business Performance - Quiz.pdf", "k": "financial statements & business performance (fa11x) practice quiz & pyq bank curated quiz and past-paper questions testing journal entries, fifo/weighted average stock valuation, warranty provisions, depreciation book values, and financial ratios.", "u": "sources/fsbp-quiz.html", "tag": "Source File"}, {"t": "Business_Statistics_All_4_Modules_Beginner_Master_Guide_PYQs.docx", "k": "business statistics for entrepreneurs i (ds11x_b2) 4-module guide + 217 pyqs assumes zero prior statistics background. covers descriptive statistics, probability & random variables, discrete distributions (bernoulli, binomial, poisson), and continuous distributions (uniform, exponential, normal) alongside 217 pyqs.", "u": "sources/bse-beginner-guide.html", "tag": "Source File"}, {"t": "BSE_Master_Guide_Goated.pdf", "k": "business statistics for entrepreneurs i (ds11x_b2) master guide & sheet decoder high-yield revision guide with the 10-second distribution picker flowchart, \u00b10.5 continuity correction drills, poisson rate rescaling (\u03bb = \u03bbt), and a line-by-line audit of prof. ananth krishnamurthy's official formula sheet.", "u": "sources/bse-master-guide.html", "tag": "Source File"}, {"t": "Business_Statistics_Formulas_with_Examples.pdf", "k": "business statistics for entrepreneurs i (ds11x_b2) formula sheet + examples every formula from modules 1\u20134 paired with a worked calculation using a running daily-sales dataset (4, 6, 7, 9, 10, 12, 30) plus business examples for every probability distribution.", "u": "sources/bse-formulas-examples.html", "tag": "Source File"}, {"t": "01Business_Stats1_Formulae.pdf", "k": "business statistics for entrepreneurs i (ds11x_b2) official exam formula sheet prof. ananth krishnamurthy's official exam formula sheet covering descriptive statistics, probability, random variables, covariance, and discrete/continuous distributions.", "u": "sources/bse-official-formulae.html", "tag": "Source File"}, {"t": "Business_Statistics_Modules_1_and_2_Notes (1).pdf & Revision Maps", "k": "business statistics for entrepreneurs i (ds11x_b2) handwritten companion & maps visual notes covering cross-sectional (a photo) vs time-series (a video), nominal\u2192ordinal\u2192interval\u2192ratio scales, skewness shapes, scatterplots (pattern \u2260 cause), outlier investigation discipline, and linear transform rules (y = ax + b).", "u": "sources/bse-notes-handwritten.html", "tag": "Source File"}, {"t": "Business Statistics Quizzes & Mid-Term (Quiz.pdf, Quiz (2).pdf, stats midterm b2.pdf)", "k": "business statistics for entrepreneurs i (ds11x_b2) pyqs & mid-term bank 60 pyqs (feb & mar 2026), 35-question feb 2026 paper, and 19-question batch 2 mid-term paper with worked solutions for iqr fences, sample sd, bayes, and distributions.", "u": "sources/bse-quizzes-pyqs.html", "tag": "Source File"}, {"t": "MF_Master_Guide_Goated.pdf", "k": "marketing fundamentals (mk11x) 8-module guide + 100 pyqs complete mastery book covering all 8 modules, 6 course cases (coca-cola, coca-cola india, new coke, kapoor car, mediquip, santoor), 100 audited pyqs, and a 25-question mock exam.", "u": "sources/mf-master-guide.html", "tag": "Source File"}, {"t": "MF_Last_Night_Playbook_Goated.pdf", "k": "marketing fundamentals (mk11x) 12 cheat cards & formula wall high-yield revision cards distilling 5cs, stp, 4ps/7ps, search/experience/credence qualities, d.light bep math, cloud nine grp math (3,200 grps \u00d7 \u20b910k = \u20b932m), and the 8-acronym master decoder.", "u": "sources/mf-playbook.html", "tag": "Source File"}, {"t": "Marketing Fundamentals - Notes.pdf, Mind Maps & 100-Q Quiz.pdf", "k": "marketing fundamentals (mk11x) notes, visual maps & 100 pyqs core acedbe notes, visual flowcharts (stp flow, buyer readiness funnel, value proposition ladder, 5 product levels, plc matrix, line strategies), and 100 answered pyqs.", "u": "sources/mf-notes-mindmaps.html", "tag": "Source File"}, {"t": "EIE_Master_Guide_Goated.pdf", "k": "exploration into entrepreneurship (ep12x) 4-module guide + 85 pyqs active-recall guide mapping all 4 modules, 22+ indian founder cases (prathima seethur, satya prasad, rishi kulkarni, mango tech, rescript, open music school, gocoop, neurosynaptic, happy hands, unifold), and 85 official pyqs.", "u": "sources/eie-master-guide.html", "tag": "Source File"}, {"t": "EIE_Last_Night_Playbook_Goated.pdf", "k": "exploration into entrepreneurship (ep12x) 12 cheat cards & 22-case wall exam-eve playbook with the side-by-side 22-case & thinker wall, deliberate vs accidental matrix, reversibility ranking, and effectuation vs lean startup comparison.", "u": "sources/eie-playbook.html", "tag": "Source File"}, {"t": "Explorations in Entrepreneurship - Handwritten Notes, Notes.pdf, Mind Maps & 85-Q Quiz", "k": "exploration into entrepreneurship (ep12x) handwritten notes & flowcharts combines color-coded handwritten notes, visual flowcharts (lijjat papad, network effects, 7 entry routes, lean startup loop), acedbe course notes, and 85 answered pyqs.", "u": "sources/eie-notes-handwritten.html", "tag": "Source File"}, {"t": "Creativity Mindset for Innovation and Imagination - Notes.pdf, Mind Maps & Quiz", "k": "creativity mindset for innovation & imagination (ep11x) notes, flowcharts & case toolkit complete notes and flowcharts covering novelty+utility, 5 discovery skills, system 1 vs system 2, flow channel, itc resilience (ignore 50 / tolerate 40 / confront 10), 3-stage cps, impact-frequency & impact-time matrices, six thinking hats, 10 ideation techniques, and scqa/pyramid/success/fab.", "u": "sources/cm-notes-mindmaps.html", "tag": "Source File"}, {"t": "FBC1_Last_Night_Playbook_Goated.pdf", "k": "foundations of business communication \u2013 i (ae11x) 12 cheat cards & 115-pyq audit audits all 115 official fbc-1 pyqs across business caselets (econow, accountancy, sparklife, sagatec, lustre beauty, meridian bank). covers collective noun singularity, obc rules, capitalization traps, dialect vs accent, critique vs blurb, and 3-beat punctuation.", "u": "sources/fbc-playbook.html", "tag": "Source File"}, {"t": "Foundations of Business Communication \u2013 I - Notes.pdf & 115-Q Quiz.pdf", "k": "foundations of business communication \u2013 i (ae11x) course notes & 115 pyqs full syllabus notes across words & usage, svo sentences & reed-kellogg diagramming, paragraphs (obc, unity, coherence, 6-step writing process, business report anatomy), and punctuation mechanics, plus 115 answered pyqs.", "u": "sources/fbc-notes-quiz.html", "tag": "Source File"}, {"t": "MAJOR SUBJECTS PLAN.pdf & IIMB_MCP_Student_Study_Playbook.pdf", "k": "study strategy & beginner analogies revision plan & 10-hr framework zero-jargon stories (college fest bracelet stall for stats & accounting; 'lowkey roses' for marketing), 15-day exam sprint calendar, and realistic 10-hour weekly study allocation.", "u": "sources/major-subjects-plan.html", "tag": "Source File"}, {"t": "AceDBE: Excel BBA-DBE Exams (acedbe.in)", "k": "community portal & term 1 repository web resource student-built iimb bba-dbe exam hub hosting notes, pyqs, marks calculators, subject pages (ae11x, ds11x_b2, ep11x, ep12x, fa11x, mk11x, id21x), and links to the official learner dashboard & academic cell repository.", "u": "sources/acedbe-portal.html", "tag": "Source File"}, {"t": "IIMB BBA DBE Study Companion & Batch3-how-it-works.pdf (Dungeon)", "k": "interactive study tools & daily mcqs web companion & practice app two student-built term 1 tools in this notebook: rahul khatri's searchable 46-course study companion & concept map, and aneeket das's dungeon (batch 3) daily two-module + mcq streak practice tracker.", "u": "sources/study-companion-dungeon.html", "tag": "Source File"}, {"t": "\u2193 Term 1 NotebookLM Masterlinks Sheet (PDF)", "k": "download pdf study plans & masterlinks all 40 verified notebooklm module & case-study links across term 1. iimb_fy1_notebooklm.pdf iimb-fy1-notebooklm.pdf", "u": "downloads/general/iimb-fy1-notebooklm.pdf", "tag": "Download PDF"}, {"t": "\u2193 Major Subjects Revision Plan & Analogies (PDF)", "k": "download pdf study plans & masterlinks bracelet stall & lowkey roses stories plus day-by-day revision schedule. major subjects plan.pdf major-subjects-plan.pdf", "u": "downloads/general/major-subjects-plan.pdf", "tag": "Download PDF"}, {"t": "\u2193 Student AI & 10-Hour Weekly Study Playbook (PDF)", "k": "download pdf study plans & masterlinks 60-minute study session framework, 10-hour weekly split & mcp prompts. iimb_mcp_student_study_playbook.pdf mcp-student-study-playbook.pdf", "u": "downloads/general/mcp-student-study-playbook.pdf", "tag": "Download PDF"}, {"t": "\u2193 Dungeon Batch 3 \u2014 How It Works Guide (PDF)", "k": "download pdf study plans & masterlinks daily 2-module plan, mcq sheets, streaks, badges & exam calendar. batch3-how-it-works.pdf dungeon-batch3-how-it-works.pdf", "u": "downloads/general/dungeon-batch3-how-it-works.pdf", "tag": "Download PDF"}, {"t": "\u2193 Term 1 Six-Subject Overview Card (JPG)", "k": "download jpg study plans & masterlinks quick reference image listing all six term 1 exam subjects. screenshot_2026-12-09-14-10-21-82_e5d3893ac03954c6bb675ef2555b879b.jpg term1-subjects-overview.jpg", "u": "downloads/general/term1-subjects-overview.jpg", "tag": "Download JPG"}, {"t": "\u2193 Zero-Commerce Beginner Guide + 412 Questions (DOCX)", "k": "download docx financial statements (fa11x) all 8 modules explained from scratch with mind maps, shortcuts & 412 pyqs. iimb_financial_statements_all_8_modules_beginner_guide_412_questions.docx fsbp-beginner-guide-412-questions.docx", "u": "downloads/fsbp/fsbp-beginner-guide-412-questions.docx", "tag": "Download DOCX"}, {"t": "\u2193 Financial Statements \u2014 Complete Course Notes (PDF)", "k": "download pdf financial statements (fa11x) structured notes, journal entries, inventory, depreciation & formula sheet. financial statements and business performance - notes.pdf fsbp-notes.pdf", "u": "downloads/fsbp/fsbp-notes.pdf", "tag": "Download PDF"}, {"t": "\u2193 Financial Statements \u2014 Practice Quiz & PYQs (PDF)", "k": "download pdf financial statements (fa11x) answered quiz questions covering dr/cr, fifo, depreciation & ratios. financial statements and business performance - quiz.pdf fsbp-quiz.pdf", "u": "downloads/fsbp/fsbp-quiz.pdf", "tag": "Download PDF"}, {"t": "\u2193 All 4 Modules Beginner Master Guide + 217 PYQs (DOCX)", "k": "download docx business statistics (ds11x) zero-background complete statistics book with 217 answered pyqs & sprints. business_statistics_all_4_modules_beginner_master_guide_pyqs.docx bse-beginner-master-guide-pyqs.docx", "u": "downloads/bse/bse-beginner-master-guide-pyqs.docx", "tag": "Download DOCX"}, {"t": "\u2193 BSE Master Guide (10-Sec Picker & Sheet Audit) (PDF)", "k": "download pdf business statistics (ds11x) high-yield revision guide with distribution flowchart & formula sheet decoder. bse_master_guide_goated.pdf bse-master-guide.pdf", "u": "downloads/bse/bse-master-guide.pdf", "tag": "Download PDF"}, {"t": "\u2193 Complete Formula Sheet with Worked Examples (PDF)", "k": "download pdf business statistics (ds11x) every module 1\u20134 formula paired with worked numeric & excel examples. business_statistics_formulas_with_examples.pdf bse-formulas-with-examples.pdf", "u": "downloads/bse/bse-formulas-with-examples.pdf", "tag": "Download PDF"}, {"t": "\u2193 Official Exam Formula Sheet (Prof. Ananth) (PDF)", "k": "download pdf business statistics (ds11x) exact reference formula sheet provided for business statistics i exams. 01business_stats1_formulae.pdf bse-official-formula-sheet.pdf", "u": "downloads/bse/bse-official-formula-sheet.pdf", "tag": "Download PDF"}, {"t": "\u2193 Modules 1 & 2 Detailed Visual Notes (PDF)", "k": "download pdf business statistics (ds11x) in-depth visual guide for descriptive stats, probability & random variables. business_statistics_modules_1_and_2_notes (1).pdf bse-modules-1-2-notes.pdf", "u": "downloads/bse/bse-modules-1-2-notes.pdf", "tag": "Download PDF"}, {"t": "\u2193 Business Statistics \u2014 Core Course Notes (PDF)", "k": "download pdf business statistics (ds11x) concise syllabus notes across descriptive, discrete & continuous distributions. business statistics for entrepreneurs - notes.pdf bse-notes.pdf", "u": "downloads/bse/bse-notes.pdf", "tag": "Download PDF"}, {"t": "\u2193 Business Statistics \u2014 Visual Revision Maps (PDF)", "k": "download pdf business statistics (ds11x) one-page visual summary maps for fast pre-exam formula recall. business_statistics_revision_maps.pdf bse-revision-maps.pdf", "u": "downloads/bse/bse-revision-maps.pdf", "tag": "Download PDF"}, {"t": "\u2193 Statistics Syllabus (Importance-Wise Weightage) (PDF)", "k": "download pdf business statistics (ds11x) priority breakdown of high-frequency pyq topics vs non-tested topics. statistics syllabus (importance wise).pdf bse-syllabus-importance.pdf", "u": "downloads/bse/bse-syllabus-importance.pdf", "tag": "Download PDF"}, {"t": "\u2193 Business Statistics \u2014 PYQ Quiz Set 1 (PDF)", "k": "download pdf business statistics (ds11x) comprehensive solved past-paper questions across modules 1\u20134. business statistics for entrepreneurs - quiz.pdf bse-quiz-1.pdf", "u": "downloads/bse/bse-quiz-1.pdf", "tag": "Download PDF"}, {"t": "\u2193 Business Statistics \u2014 PYQ Quiz Set 2 (PDF)", "k": "download pdf business statistics (ds11x) additional solved feb 2026 quiz questions with step-by-step keys. business statistics for entrepreneurs - quiz (2).pdf bse-quiz-2.pdf", "u": "downloads/bse/bse-quiz-2.pdf", "tag": "Download PDF"}, {"t": "\u2193 Stats Batch 2 Mid-Term Paper (PDF)", "k": "download pdf business statistics (ds11x) actual batch 2 mid-term exam questions for timed practice. stats midterm b2.pdf bse-midterm-b2.pdf", "u": "downloads/bse/bse-midterm-b2.pdf", "tag": "Download PDF"}, {"t": "\u2193 Marketing Fundamentals Master Guide (100 PYQs) (PDF)", "k": "download pdf marketing fundamentals (mk11x) all 8 modules, 6 cases, 100 audited pyqs & 25-question full mock. mf_master_guide_goated.pdf mf-master-guide.pdf", "u": "downloads/mf/mf-master-guide.pdf", "tag": "Download PDF"}, {"t": "\u2193 Marketing Last-Night Playbook (12 Cheat Cards) (PDF)", "k": "download pdf marketing fundamentals (mk11x) fast-scan cheat cards, grp/bep math & card 12 exam vocabulary shield. mf_last_night_playbook_goated.pdf mf-last-night-playbook.pdf", "u": "downloads/mf/mf-last-night-playbook.pdf", "tag": "Download PDF"}, {"t": "\u2193 Marketing Fundamentals \u2014 Core Course Notes (PDF)", "k": "download pdf marketing fundamentals (mk11x) complete acedbe syllabus notes covering 5cs, stp, b2b, 4ps/7ps & imc. marketing fundamentals - notes.pdf mf-notes.pdf", "u": "downloads/mf/mf-notes.pdf", "tag": "Download PDF"}, {"t": "\u2193 Marketing Fundamentals \u2014 Visual Mind Maps (PDF)", "k": "download pdf marketing fundamentals (mk11x) flowcharts for stp, b2b buying, mediquip, santoor & cbbe pyramid. marketing_fundamentals_mind_maps.pdf mf-mind-maps.pdf", "u": "downloads/mf/mf-mind-maps.pdf", "tag": "Download PDF"}, {"t": "\u2193 Marketing Fundamentals \u2014 100-Question PYQ Quiz (PDF)", "k": "download pdf marketing fundamentals (mk11x) official 100-question past-paper compilation with detailed rationales. marketing fundamentals - quiz.pdf mf-quiz.pdf", "u": "downloads/mf/mf-quiz.pdf", "tag": "Download PDF"}, {"t": "\u2193 Explorations in Entrepreneurship Master Guide (PDF)", "k": "download pdf entrepreneurship (ep12x) all 4 modules, 22+ indian founder cases, 85 pyqs & 25-q mock test. eie_master_guide_goated.pdf eie-master-guide.pdf", "u": "downloads/eie/eie-master-guide.pdf", "tag": "Download PDF"}, {"t": "\u2193 Entrepreneurship Last-Night Playbook (22-Case Wall) (PDF)", "k": "download pdf entrepreneurship (ep12x) 12 cheat cards, side-by-side 22-case wall & 35-question rapid drill. eie_last_night_playbook_goated.pdf eie-last-night-playbook.pdf", "u": "downloads/eie/eie-last-night-playbook.pdf", "tag": "Download PDF"}, {"t": "\u2193 Entrepreneurship \u2014 Handwritten Notes (PDF)", "k": "download pdf entrepreneurship (ep12x) color-coded handwritten lecture & case notes cross-checked with syllabus. explorations in entrepreneurship - handwritten notes.pdf eie-handwritten-notes.pdf", "u": "downloads/eie/eie-handwritten-notes.pdf", "tag": "Download PDF"}, {"t": "\u2193 Exploration into Entrepreneurship \u2014 Core Notes (PDF)", "k": "download pdf entrepreneurship (ep12x) structured syllabus notes across nbe/obe, social models & effectuation. exploration into entrepreneurship - notes.pdf eie-notes.pdf", "u": "downloads/eie/eie-notes.pdf", "tag": "Download PDF"}, {"t": "\u2193 Entrepreneurship \u2014 Mind Maps & Flowcharts (PDF)", "k": "download pdf entrepreneurship (ep12x) visual flowcharts for lijjat papad, network effects, 7 routes & lean loop. entrepreneurship_mind_maps_and_flowcharts.pdf eie-mind-maps-flowcharts.pdf", "u": "downloads/eie/eie-mind-maps-flowcharts.pdf", "tag": "Download PDF"}, {"t": "\u2193 Exploration into Entrepreneurship \u2014 85-Q Quiz (PDF)", "k": "download pdf entrepreneurship (ep12x) 85 answered pyq questions from jan 2025 & jan 2026 exam papers. exploration into entrepreneurship - quiz.pdf eie-quiz.pdf", "u": "downloads/eie/eie-quiz.pdf", "tag": "Download PDF"}, {"t": "\u2193 Creativity Mindset \u2014 Complete Course Notes (PDF)", "k": "download pdf creative mindset (ep11x) all 4 modules: amabile, cps, six hats, 10 ideation tools & scqa/pyramid. creativity mindset for innovation and imagination - notes.pdf cm-notes.pdf", "u": "downloads/cm/cm-notes.pdf", "tag": "Download PDF"}, {"t": "\u2193 Creative Mindset \u2014 Mind Maps & Case Flowcharts (PDF)", "k": "download pdf creative mindset (ep11x) visual flowcharts for cps, pivot loop, toc, idea journey & case toolkit. creative_mindset_mind_maps_and_flowcharts.pdf cm-mind-maps-flowcharts.pdf", "u": "downloads/cm/cm-mind-maps-flowcharts.pdf", "tag": "Download PDF"}, {"t": "\u2193 Creativity Mindset \u2014 Case Study PYQ Quiz (PDF)", "k": "download pdf creative mindset (ep11x) official case-study prompts (voter turnout, olympics, helmets, phone use). creativity mindset for innovation and imagination - quiz.pdf cm-quiz.pdf", "u": "downloads/cm/cm-quiz.pdf", "tag": "Download PDF"}, {"t": "\u2193 FBC-1 Last-Night Playbook (115-PYQ Audit) (PDF)", "k": "download pdf business comm \u2013 i (ae11x) 12 cheat cards, top score-killers, confusables wall & 36-q mirror drill. fbc1_last_night_playbook_goated.pdf fbc-last-night-playbook.pdf", "u": "downloads/fbc/fbc-last-night-playbook.pdf", "tag": "Download PDF"}, {"t": "\u2193 Business Communication I \u2014 Course Notes (PDF)", "k": "download pdf business comm \u2013 i (ae11x) words, svo sentences, reed-kellogg, obc paragraphs, reports & mechanics. foundations of business communication \u2013 i - notes.pdf fbc-notes.pdf", "u": "downloads/fbc/fbc-notes.pdf", "tag": "Download PDF"}, {"t": "\u2193 Business Communication I \u2014 115-Question PYQ Quiz (PDF)", "k": "download pdf business comm \u2013 i (ae11x) 115 answered questions across econow, sparklife, sagatec & meridian cases. foundations of business communication \u2013 i - quiz.pdf fbc-quiz.pdf", "u": "downloads/fbc/fbc-quiz.pdf", "tag": "Download PDF"}];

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

  // 9. Downloads Vault Subject Filter & Instant Search
  const dlFilterBar = document.getElementById("dlFilterBar");
  const dlSearchInput = document.getElementById("dlSearchInput");
  const dlCards = document.querySelectorAll("#dlGrid .dl-card");

  if (dlCards.length) {
    let activeSub = "all";
    function applyDlFilters() {
      const q = (dlSearchInput ? dlSearchInput.value : "").trim().toLowerCase();
      dlCards.forEach((card) => {
        const sub = card.getAttribute("data-dl-sub") || "";
        const txt = card.getAttribute("data-dl-text") || "";
        const matchSub = activeSub === "all" || sub === activeSub;
        const matchTxt = !q || txt.includes(q);
        card.classList.toggle("is-hidden", !(matchSub && matchTxt));
      });
    }

    if (dlFilterBar) {
      dlFilterBar.querySelectorAll(".filter-pill").forEach((pill) => {
        pill.addEventListener("click", () => {
          dlFilterBar.querySelectorAll(".filter-pill").forEach((p) => p.classList.remove("active"));
          pill.classList.add("active");
          activeSub = pill.getAttribute("data-filter-sub") || "all";
          applyDlFilters();
        });
      });
    }
    if (dlSearchInput) {
      dlSearchInput.addEventListener("input", applyDlFilters);
    }
  }

})();
