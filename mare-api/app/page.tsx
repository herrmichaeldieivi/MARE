"use client";
import { useState } from "react";

const content = {
  en: {
    dir: "ltr",
    navLinks: ["How it works", "Endpoints", "Actions"],
    navCta: "Get a key →",
    heroEyebrow: "Mentorium Adaptive Reasoning Engine",
    heroTitle: ["The learning engine that knows ", "why", " a student is struggling."],
    heroSubtitle: "MARE is a drop-in adaptive learning API. Send it evidence events. Get back mastery scores, misconception tags, and precise teaching mode recommendations. No black box — pure, auditable math.",
    heroPrimary: "Request API access →",
    heroSecondary: "See how it works",
    stats: [
      { value: "4", label: "BKT parameters, fully validated" },
      { value: "8", label: "Teaching mode recommendations" },
      { value: "3", label: "Misconception detection patterns" },
      { value: "<10ms", label: "Median response time" },
    ],
    howLabel: "How it works",
    howTitle: "Bayesian reasoning, not vibes.",
    howBody: "MARE uses Bayesian Knowledge Tracing — the same psychometric model used by Carnegie Learning and Khan Academy — to track mastery per student per skill. Every evidence event updates the model. Every response is mathematically grounded.",
    features: [
      { icon: "📐", title: "Bayesian Knowledge Tracing", body: "Four-parameter BKT model. P(L₀), P(T), P(S), P(G). Tracks mastery probability after every interaction. Version-controlled parameters prevent state corruption." },
      { icon: "🔍", title: "Misconception Detection", body: "Three rule-based detectors: superficial correctness, persistent error patterns, guessing. Fires before teaching mode decisions — misconceptions override everything." },
      { icon: "🎯", title: "Policy Engine", body: "Priority-ordered decision tree. Misconceptions → confidence calibration → prerequisite repair → mastery/uncertainty routing. Returns ranked action recommendations." },
      { icon: "⚡", title: "Stateless by Design", body: "Pure functions. Same input always produces same output. You own the state. MARE just does the math. Works with any database, any LLM, any frontend." },
      { icon: "🔎", title: "Fully Auditable", body: "Every recommendation comes with reason codes. You know exactly why MARE said scaffold_heavy vs targeted_practice. No opaque model weights." },
      { icon: "🌍", title: "Curriculum Agnostic", body: "Works with any skill taxonomy. Syrian Bac, IB, AP, custom curricula. You define the skill IDs. MARE tracks mastery across them." },
    ],
    codeLabel: "API Reference",
    codeTitle: "One call. Full diagnostic.",
    codeBody: "Send an evidence event and the student's previous state. MARE returns the updated mastery score, full diagnostic, and ranked teaching mode recommendations.",
    endpointsLabel: "Endpoints",
    endpointsTitle: "Three endpoints. No bloat.",
    endpointNote: "All endpoints require",
    endpoints: [
      { method: "POST", path: "/api/update", desc: "BKT update + full diagnostic + action recommendations" },
      { method: "POST", path: "/api/diagnose", desc: "Diagnostic + actions for existing state, no update" },
      { method: "GET", path: "/api/health", desc: "Engine status and version" },
    ],
    actionsLabel: "Teaching Modes",
    actionsTitle: "Eight decisions. Precisely ordered.",
    actionsBody: "MARE returns ranked action recommendations. Your platform decides how to execute them.",
    actions: [
      { tag: "diagnose_and_fix", title: "Diagnose & Fix", body: "Misconception detected. Do not advance until resolved." },
      { tag: "ground_confidence", title: "Ground Confidence", body: "Confidence gap ≥ 0.3. Require demonstration before confirming." },
      { tag: "mixed_review", title: "Mixed Review", body: "Weak prerequisites. Repair foundation first." },
      { tag: "scaffold_heavy", title: "Heavy Scaffold", body: "Mastery ≤ 0.2. Maximum support, smallest steps." },
      { tag: "scaffold_light", title: "Light Scaffold", body: "Mastery ≤ 0.4. Step-by-step with hints." },
      { tag: "probe", title: "Probe", body: "High uncertainty. Measure before teaching." },
      { tag: "targeted_practice", title: "Targeted Practice", body: "Mid mastery, low uncertainty. Drill fluency." },
      { tag: "challenge_extension", title: "Challenge", body: "Mastery ≥ 0.8. Push with harder variants." },
    ],
    ctaTitle: ["Ready to build ", "adaptive", " learning?"],
    ctaBody: "MARE is available for licensing. Flat monthly pricing per platform. Arabic-first, curriculum-agnostic, fully auditable.",
    ctaButton: "Get your API key →",
    footerNote: "Built by Mentorium · michaelmbelaly@gmail.com",
  },
  ar: {
    dir: "rtl",
    navLinks: ["كيف يعمل", "نقاط الوصول", "أوضاع التدريس"],
    navCta: "احصل على مفتاح →",
    heroEyebrow: "محرك الاستدلال التكيفي من Mentorium",
    heroTitle: ["محرك التعلم الذي يعرف ", "لماذا", " يعاني الطالب."],
    heroSubtitle: "MARE واجهة برمجية للتعلم التكيفي. أرسل أحداث الأدلة، واحصل على درجات الإتقان، وعلامات سوء الفهم، وتوصيات دقيقة لأسلوب التدريس. لا صندوق أسود — رياضيات صافية وقابلة للتدقيق.",
    heroPrimary: "طلب الوصول إلى واجهة برمجية →",
    heroSecondary: "اعرف كيف يعمل",
    stats: [
      { value: "4", label: "معاملات BKT، مُتحقق منها بالكامل" },
      { value: "8", label: "توصيات أوضاع التدريس" },
      { value: "3", label: "أنماط اكتشاف سوء الفهم" },
      { value: "<10ms", label: "متوسط وقت الاستجابة" },
    ],
    howLabel: "كيف يعمل",
    howTitle: "استدلال بايزي، وليس حدساً.",
    howBody: "يستخدم MARE تتبع المعرفة البايزي — نفس النموذج القياسي النفسي المستخدم في Carnegie Learning وKhan Academy — لتتبع الإتقان لكل طالب ولكل مهارة. كل حدث دليل يحدّث النموذج. كل استجابة مبنية رياضياً.",
    features: [
      { icon: "📐", title: "تتبع المعرفة البايزي", body: "نموذج BKT بأربعة معاملات. P(L₀)، P(T)، P(S)، P(G). يتتبع احتمالية الإتقان بعد كل تفاعل. معاملات بإصدارات تمنع تلف البيانات." },
      { icon: "🔍", title: "اكتشاف سوء الفهم", body: "ثلاثة كواشف قائمة على قواعد: الصحة السطحية، وأنماط الأخطاء المتكررة، والتخمين. يعمل قبل قرارات وضع التدريس — سوء الفهم يتجاوز كل شيء." },
      { icon: "🎯", title: "محرك السياسات", body: "شجرة قرار مرتبة حسب الأولوية. سوء الفهم → معايرة الثقة → إصلاح المتطلبات الأساسية → توجيه الإتقان/عدم اليقين. يُرجع توصيات مرتبة." },
      { icon: "⚡", title: "تصميم عديم الحالة", body: "دوال صافية. نفس المدخل يُنتج دائماً نفس المخرج. أنت تمتلك الحالة. MARE يقوم بالرياضيات فقط. يعمل مع أي قاعدة بيانات، أي نموذج لغوي، أي واجهة." },
      { icon: "🔎", title: "قابل للتدقيق بالكامل", body: "كل توصية تأتي مع رموز الأسباب. تعرف بالضبط لماذا قال MARE scaffold_heavy بدلاً من targeted_practice. لا أوزان نموذج معتمة." },
      { icon: "🌍", title: "متوافق مع أي مناهج", body: "يعمل مع أي تصنيف مهارات. البكالوريا السورية، IB، AP، مناهج مخصصة. أنت تحدد معرّفات المهارات. MARE يتتبع الإتقان عبرها." },
    ],
    codeLabel: "مرجع الواجهة البرمجية",
    codeTitle: "طلب واحد. تشخيص كامل.",
    codeBody: "أرسل حدث دليل والحالة السابقة للطالب. يُرجع MARE درجة الإتقان المحدّثة، والتشخيص الكامل، وتوصيات مرتبة لأوضاع التدريس.",
    endpointsLabel: "نقاط الوصول",
    endpointsTitle: "ثلاث نقاط. بلا تضخم.",
    endpointNote: "تتطلب جميع نقاط الوصول الترويسة",
    endpoints: [
      { method: "POST", path: "/api/update", desc: "تحديث BKT + تشخيص كامل + توصيات الإجراءات" },
      { method: "POST", path: "/api/diagnose", desc: "تشخيص + إجراءات للحالة الموجودة، بدون تحديث" },
      { method: "GET", path: "/api/health", desc: "حالة المحرك والإصدار" },
    ],
    actionsLabel: "أوضاع التدريس",
    actionsTitle: "ثمانية قرارات. مرتبة بدقة.",
    actionsBody: "يُرجع MARE توصيات مرتبة. منصتك تقرر كيفية تنفيذها.",
    actions: [
      { tag: "diagnose_and_fix", title: "تشخيص وإصلاح", body: "تم اكتشاف سوء فهم. لا تتقدم حتى يُحل." },
      { tag: "ground_confidence", title: "تأسيس الثقة", body: "فجوة الثقة ≥ 0.3. اطلب إثباتاً قبل التأكيد." },
      { tag: "mixed_review", title: "مراجعة مختلطة", body: "متطلبات أساسية ضعيفة. أصلح الأساس أولاً." },
      { tag: "scaffold_heavy", title: "دعم مكثف", body: "الإتقان ≤ 0.2. أقصى دعم، أصغر خطوات." },
      { tag: "scaffold_light", title: "دعم خفيف", body: "الإتقان ≤ 0.4. خطوة بخطوة مع تلميحات." },
      { tag: "probe", title: "استكشاف", body: "عدم يقين عالٍ. قِس قبل أن تعلّم." },
      { tag: "targeted_practice", title: "تدريب موجّه", body: "إتقان متوسط، عدم يقين منخفض. درّب الطلاقة." },
      { tag: "challenge_extension", title: "تحدٍّ", body: "الإتقان ≥ 0.8. ادفع بمتغيرات أصعب." },
    ],
    ctaTitle: ["هل أنت مستعد لبناء تعلم ", "تكيفي", "؟"],
    ctaBody: "MARE متاح للترخيص. تسعير شهري ثابت لكل منصة. عربي أولاً، متوافق مع أي مناهج، قابل للتدقيق بالكامل.",
    ctaButton: "احصل على مفتاحك →",
    footerNote: "مبني بواسطة Mentorium · michaelmbelaly@gmail.com",
  },
};

export default function Home() {
  const [lang, setLang] = useState<"en" | "ar">("en");
  const t = content[lang];
  const isAr = lang === "ar";

  return (
    <main dir={t.dir} style={{fontFamily: isAr ? "'IBM Plex Sans Arabic', 'IBM Plex Sans', sans-serif" : "'IBM Plex Sans', sans-serif", ['--font-heading' as string]: isAr ? "'Cairo', sans-serif" : "'IBM Plex Serif', serif"}}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600&family=IBM+Plex+Sans+Arabic:wght@400;500;600&family=IBM+Plex+Serif:ital,wght@0,400;0,600;1,400&family=IBM+Plex+Mono:wght@400;500&family=Cairo:wght@400;600;700&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        :root {
          --font-heading: 'IBM Plex Serif', serif;
          --font-body: 'IBM Plex Sans', sans-serif;
          --teal-deep: #0D3B30; --teal-mid: #10443E; --teal-bright: #19715C;
          --teal-light: #3D8C7E; --cream: #EDE4D6; --cream-light: #FAF7F2;
          --text-primary: #1A1A1A; --text-muted: #6B6B6B; --border: #E2DDD6;
        }
        body { background: var(--cream-light); }
        main { background: var(--cream-light); color: var(--text-primary); min-height: 100vh; }
        nav { position: fixed; top: 0; left: 0; right: 0; z-index: 100; display: flex; align-items: center; justify-content: space-between; padding: 0 48px; height: 64px; background: rgba(250,247,242,0.9); backdrop-filter: blur(12px); border-bottom: 1px solid var(--border); }
        .nav-logo { font-family: var(--font-heading); font-size: 20px; color: var(--teal-mid); letter-spacing: -0.5px; }
        .nav-logo span { color: var(--teal-bright); }
        .nav-right { display: flex; align-items: center; gap: 32px; }
        .nav-links { display: flex; align-items: center; gap: 24px; list-style: none; }
        .nav-links a { font-size: 14px; color: var(--text-muted); text-decoration: none; font-weight: 500; transition: color 0.15s; }
        .nav-links a:hover { color: var(--text-primary); }
        .lang-toggle { display: flex; border: 1px solid var(--border); border-radius: 6px; overflow: hidden; }
        .lang-btn { padding: 6px 12px; font-size: 13px; font-weight: 600; cursor: pointer; border: none; background: transparent; color: var(--text-muted); transition: all 0.15s; }
        .lang-btn.active { background: var(--teal-mid); color: var(--cream); }
        .nav-cta { display: inline-flex; align-items: center; padding: 8px 20px; background: var(--teal-mid); color: var(--cream); border-radius: 6px; font-size: 14px; font-weight: 600; text-decoration: none; transition: background 0.15s; }
        .nav-cta:hover { background: var(--teal-bright); }
        .hero { padding: 160px 48px 96px; max-width: 1100px; margin: 0 auto; }
        .hero-eyebrow { display: inline-flex; align-items: center; gap: 8px; font-size: 12px; font-weight: 600; letter-spacing: 1px; text-transform: uppercase; color: var(--teal-bright); margin-bottom: 24px; }
        .hero-eyebrow-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--teal-bright); flex-shrink: 0; }
        .hero-title { font-family: var(--font-heading); font-size: clamp(44px, 6vw, 76px); line-height: 1.06; letter-spacing: -1.5px; color: var(--teal-mid); max-width: 820px; margin-bottom: 32px; }
        .hero-title em { font-style: italic; color: var(--teal-bright); }
        .hero-subtitle { font-size: 18px; line-height: 1.75; color: var(--text-muted); max-width: 540px; margin-bottom: 48px; }
        .hero-actions { display: flex; align-items: center; gap: 16px; flex-wrap: wrap; }
        .btn-primary { display: inline-flex; align-items: center; gap: 8px; padding: 14px 28px; background: var(--teal-mid); color: var(--cream); border-radius: 8px; font-size: 15px; font-weight: 600; text-decoration: none; transition: background 0.15s, transform 0.1s; }
        .btn-primary:hover { background: var(--teal-bright); transform: translateY(-1px); }
        .btn-secondary { display: inline-flex; align-items: center; padding: 14px 28px; border: 1.5px solid var(--border); color: var(--text-primary); border-radius: 8px; font-size: 15px; font-weight: 500; text-decoration: none; transition: border-color 0.15s; }
        .btn-secondary:hover { border-color: var(--teal-light); }
        .stats { border-top: 1px solid var(--border); border-bottom: 1px solid var(--border); background: white; padding: 40px 48px; }
        .stats-inner { max-width: 1100px; margin: 0 auto; display: grid; grid-template-columns: repeat(4,1fr); gap: 48px; }
        .stat-value { font-family: var(--font-heading); font-size: 36px; color: var(--teal-mid); letter-spacing: -1px; line-height: 1; margin-bottom: 6px; }
        .stat-label { font-size: 13px; color: var(--text-muted); font-weight: 500; }
        .section { max-width: 1100px; margin: 0 auto; padding: 96px 48px; }
        .section-label { font-size: 12px; font-weight: 600; letter-spacing: 1px; text-transform: uppercase; color: var(--teal-bright); margin-bottom: 16px; }
        .section-title { font-family: var(--font-heading); font-size: clamp(30px, 4vw, 46px); letter-spacing: -0.5px; color: var(--teal-mid); max-width: 600px; line-height: 1.12; margin-bottom: 20px; }
        .section-body { font-size: 16px; line-height: 1.75; color: var(--text-muted); max-width: 540px; margin-bottom: 48px; }
        .features { display: grid; grid-template-columns: repeat(3,1fr); gap: 2px; background: var(--border); border: 1px solid var(--border); border-radius: 12px; overflow: hidden; margin-top: 64px; }
        .feature { background: white; padding: 32px; }
        .feature-icon { width: 40px; height: 40px; border-radius: 8px; background: var(--teal-mid); display: flex; align-items: center; justify-content: center; margin-bottom: 20px; font-size: 18px; }
        .feature-title { font-size: 15px; font-weight: 600; color: var(--text-primary); margin-bottom: 10px; }
        .feature-body { font-size: 14px; line-height: 1.65; color: var(--text-muted); }
        .code-section { background: var(--teal-mid); padding: 96px 48px; }
        .code-inner { max-width: 1100px; margin: 0 auto; display: grid; grid-template-columns: 1fr 1fr; gap: 80px; align-items: start; }
        .code-copy .section-label { color: var(--teal-light); }
        .code-copy .section-title { color: var(--cream); }
        .code-copy .section-body { color: rgba(237,228,214,0.7); margin-bottom: 0; }
        .code-block { background: rgba(0,0,0,0.35); border-radius: 12px; overflow: hidden; border: 1px solid rgba(255,255,255,0.08); }
        .code-header { display: flex; align-items: center; justify-content: space-between; padding: 12px 20px; border-bottom: 1px solid rgba(255,255,255,0.08); }
        .code-dots { display: flex; gap: 6px; }
        .code-dot { width: 10px; height: 10px; border-radius: 50%; }
        .code-filename { font-family: 'IBM Plex Mono', monospace; font-size: 12px; color: rgba(237,228,214,0.5); }
        .code-body { padding: 24px; font-family: 'IBM Plex Mono', monospace; font-size: 13px; line-height: 1.8; color: var(--cream); overflow-x: auto; direction: ltr; text-align: left; }
        .c-key { color: #7dd3fc; } .c-str { color: #86efac; } .c-num { color: #fda4af; }
        .c-comment { color: rgba(237,228,214,0.35); } .c-kw { color: #c4b5fd; }
        .endpoints { margin-top: 48px; display: flex; flex-direction: column; gap: 12px; }
        .endpoint { display: flex; align-items: center; gap: 16px; padding: 20px 24px; background: white; border: 1px solid var(--border); border-radius: 10px; transition: border-color 0.15s, box-shadow 0.15s; }
        .endpoint:hover { border-color: var(--teal-light); box-shadow: 0 2px 12px rgba(16,68,62,0.08); }
        .endpoint-method { font-family: 'IBM Plex Mono', monospace; font-size: 12px; font-weight: 500; padding: 4px 10px; border-radius: 4px; min-width: 52px; text-align: center; flex-shrink: 0; }
        .method-post { background: rgba(25,113,92,0.1); color: var(--teal-bright); }
        .method-get { background: rgba(0,207,255,0.1); color: #0284c7; }
        .endpoint-path { font-family: 'IBM Plex Mono', monospace; font-size: 14px; color: var(--text-primary); flex: 1; direction: ltr; }
        .endpoint-desc { font-size: 13px; color: var(--text-muted); }
        .endpoint-note { margin-top: 24px; font-size: 13px; color: var(--text-muted); }
        .endpoint-note code { font-family: 'IBM Plex Mono', monospace; background: #f0ede8; padding: 2px 6px; border-radius: 4px; direction: ltr; display: inline-block; }
        .actions-grid { display: grid; grid-template-columns: repeat(4,1fr); gap: 12px; margin-top: 48px; }
        .action-card { padding: 20px; border: 1px solid var(--border); border-radius: 10px; background: white; transition: border-color 0.15s; }
        .action-card:hover { border-color: var(--teal-light); }
        .action-tag { font-family: 'IBM Plex Mono', monospace; font-size: 11px; font-weight: 500; color: var(--teal-bright); background: rgba(25,113,92,0.08); padding: 4px 8px; border-radius: 4px; display: inline-block; margin-bottom: 10px; direction: ltr; }
        .action-title { font-size: 14px; font-weight: 600; color: var(--text-primary); margin-bottom: 6px; }
        .action-body { font-size: 13px; color: var(--text-muted); line-height: 1.55; }
        .cta-section { background: var(--teal-deep); padding: 96px 48px; text-align: center; }
        .cta-inner { max-width: 600px; margin: 0 auto; }
        .cta-title { font-family: var(--font-heading); font-size: clamp(34px, 5vw, 54px); color: var(--cream); letter-spacing: -1px; line-height: 1.06; margin-bottom: 20px; }
        .cta-title em { font-style: italic; color: var(--teal-light); }
        .cta-body { font-size: 16px; color: rgba(237,228,214,0.65); line-height: 1.7; margin-bottom: 40px; }
        .cta-email { display: inline-flex; align-items: center; gap: 10px; padding: 16px 32px; background: var(--cream); color: var(--teal-mid); border-radius: 8px; font-size: 15px; font-weight: 600; text-decoration: none; transition: background 0.15s, transform 0.1s; }
        .cta-email:hover { background: white; transform: translateY(-1px); }
        footer { border-top: 1px solid var(--border); padding: 32px 48px; display: flex; align-items: center; justify-content: space-between; }
        .footer-logo { font-family: var(--font-heading); font-size: 16px; color: var(--teal-mid); }
        .footer-note { font-size: 13px; color: var(--text-muted); }
        [dir="rtl"] .hero-title { letter-spacing: 0; line-height: 1.2; }
        [dir="rtl"] .section-title { letter-spacing: 0; line-height: 1.3; }
        [dir="rtl"] .cta-title { letter-spacing: 0; line-height: 1.2; }
        [dir="rtl"] .stat-value { letter-spacing: 0; }
        [dir="rtl"] .nav-logo { letter-spacing: 0; }
        @media (max-width: 768px) {
          nav { padding: 0 20px; } .nav-links { display: none; }
          .hero { padding: 110px 24px 64px; } .stats { padding: 40px 24px; }
          .stats-inner { grid-template-columns: repeat(2,1fr); gap: 28px; }
          .section { padding: 64px 24px; } .features { grid-template-columns: 1fr; }
          .code-section { padding: 64px 24px; } .code-inner { grid-template-columns: 1fr; gap: 40px; }
          .actions-grid { grid-template-columns: repeat(2,1fr); }
          .cta-section { padding: 64px 24px; }
          footer { padding: 24px; flex-direction: column; gap: 12px; text-align: center; }
          .endpoint { flex-wrap: wrap; }
        }
      `}</style>

      {/* NAV */}
      <nav>
        <div className="nav-logo">MARE <span>API</span></div>
        <div className="nav-right">
          <ul className="nav-links">
            {t.navLinks.map((l, i) => (
              <li key={i}><a href={["#how","#endpoints","#actions"][i]}>{l}</a></li>
            ))}
          </ul>
          <div className="lang-toggle">
            <button className={`lang-btn ${lang === "en" ? "active" : ""}`} onClick={() => setLang("en")}>EN</button>
            <button className={`lang-btn ${lang === "ar" ? "active" : ""}`} onClick={() => setLang("ar")}>AR</button>
          </div>
          <a href={`mailto:michaelmbelaly@gmail.com`} className="nav-cta">{t.navCta}</a>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero">
        <div className="hero-eyebrow"><div className="hero-eyebrow-dot" />{t.heroEyebrow}</div>
        <h1 className="hero-title">{t.heroTitle[0]}<em>{t.heroTitle[1]}</em>{t.heroTitle[2]}</h1>
        <p className="hero-subtitle">{t.heroSubtitle}</p>
        <div className="hero-actions">
          <a href="mailto:michaelmbelaly@gmail.com" className="btn-primary">{t.heroPrimary}</a>
          <a href="#how" className="btn-secondary">{t.heroSecondary}</a>
        </div>
      </section>

      {/* STATS */}
      <div className="stats">
        <div className="stats-inner">
          {t.stats.map((s, i) => (
            <div key={i}><div className="stat-value">{s.value}</div><div className="stat-label">{s.label}</div></div>
          ))}
        </div>
      </div>

      {/* HOW IT WORKS */}
      <section className="section" id="how">
        <div className="section-label">{t.howLabel}</div>
        <h2 className="section-title">{t.howTitle}</h2>
        <p className="section-body">{t.howBody}</p>
        <div className="features">
          {t.features.map((f, i) => (
            <div key={i} className="feature">
              <div className="feature-icon">{f.icon}</div>
              <div className="feature-title">{f.title}</div>
              <div className="feature-body">{f.body}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CODE */}
      <div className="code-section" id="endpoints">
        <div className="code-inner">
          <div className="code-copy">
            <div className="section-label">{t.codeLabel}</div>
            <h2 className="section-title">{t.codeTitle}</h2>
            <p className="section-body">{t.codeBody}</p>
          </div>
          <div className="code-block">
            <div className="code-header">
              <div className="code-dots">
                <div className="code-dot" style={{background:'#ff5f57'}} />
                <div className="code-dot" style={{background:'#febc2e'}} />
                <div className="code-dot" style={{background:'#28c840'}} />
              </div>
              <div className="code-filename">POST /api/update</div>
            </div>
            <div className="code-body">
              <div><span className="c-comment">// Request body</span></div>
              <div><span className="c-kw">{"{"}</span></div>
              <div>&nbsp;&nbsp;<span className="c-key">"event"</span>{": {"}</div>
              <div>&nbsp;&nbsp;&nbsp;&nbsp;<span className="c-key">"studentId"</span>{": "}<span className="c-str">"student_123"</span>,</div>
              <div>&nbsp;&nbsp;&nbsp;&nbsp;<span className="c-key">"skillId"</span>{": "}<span className="c-str">"kin_pendulum"</span>,</div>
              <div>&nbsp;&nbsp;&nbsp;&nbsp;<span className="c-key">"correct"</span>{": "}<span className="c-num">1</span>,</div>
              <div>&nbsp;&nbsp;&nbsp;&nbsp;<span className="c-key">"confidence"</span>{": "}<span className="c-num">0.85</span>,</div>
              <div>&nbsp;&nbsp;&nbsp;&nbsp;<span className="c-key">"timeToAnswerMs"</span>{": "}<span className="c-num">2100</span></div>
              <div>&nbsp;&nbsp;{"}"}</div>
              <div><span className="c-kw">{"}"}</span></div>
              <br />
              <div><span className="c-comment">// Response</span></div>
              <div><span className="c-kw">{"{"}</span></div>
              <div>&nbsp;&nbsp;<span className="c-key">"newState"</span>{": { "}<span className="c-key">"masteryProbability"</span>{": "}<span className="c-num">0.556</span>{" ... },"}</div>
              <div>&nbsp;&nbsp;<span className="c-key">"diagnostic"</span>{": {"}</div>
              <div>&nbsp;&nbsp;&nbsp;&nbsp;<span className="c-key">"misconceptionTags"</span>{": ["}<span className="c-str">"superficial_correctness"</span>{"],"}</div>
              <div>&nbsp;&nbsp;&nbsp;&nbsp;<span className="c-key">"confidenceGap"</span>{": "}<span className="c-num">0.294</span></div>
              <div>&nbsp;&nbsp;{"}"}</div>
              <div><span className="c-kw">{"}"}</span></div>
            </div>
          </div>
        </div>
      </div>

      {/* ENDPOINTS */}
      <section className="section">
        <div className="section-label">{t.endpointsLabel}</div>
        <h2 className="section-title">{t.endpointsTitle}</h2>
        <div className="endpoints">
          {t.endpoints.map((e, i) => (
            <div key={i} className="endpoint">
              <span className={`endpoint-method ${e.method === "GET" ? "method-get" : "method-post"}`}>{e.method}</span>
              <span className="endpoint-path">{e.path}</span>
              <span className="endpoint-desc">{e.desc}</span>
            </div>
          ))}
        </div>
        <p className="endpoint-note">{t.endpointNote} <code>x-api-key</code></p>
      </section>

      {/* ACTIONS */}
      <section className="section" id="actions" style={{paddingTop:0}}>
        <div className="section-label">{t.actionsLabel}</div>
        <h2 className="section-title">{t.actionsTitle}</h2>
        <p className="section-body">{t.actionsBody}</p>
        <div className="actions-grid">
          {t.actions.map((a, i) => (
            <div key={i} className="action-card">
              <div className="action-tag">{a.tag}</div>
              <div className="action-title">{a.title}</div>
              <div className="action-body">{a.body}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <div className="cta-section">
        <div className="cta-inner">
          <h2 className="cta-title">{t.ctaTitle[0]}<em>{t.ctaTitle[1]}</em>{t.ctaTitle[2]}</h2>
          <p className="cta-body">{t.ctaBody}</p>
          <a href="mailto:michaelmbelaly@gmail.com" className="cta-email">{t.ctaButton}</a>
        </div>
      </div>

      <footer>
        <div className="footer-logo">MARE API</div>
        <div className="footer-note">{t.footerNote}</div>
      </footer>
    </main>
  );
}
