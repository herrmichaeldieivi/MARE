import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "MARE — Adaptive Reasoning Engine",
  description: "Drop-in adaptive learning engine. BKT + misconception detection + teaching mode recommendations.",
};

export default function Home() {
  return (
    <main className="root">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Serif:ital,wght@0,400;0,600;1,400;1,600&family=IBM+Plex+Mono:wght@400;500&family=IBM+Plex+Sans:wght@400;500;600&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        :root {
          --teal-deep: #0D3B30; --teal-mid: #10443E; --teal-bright: #19715C;
          --teal-light: #3D8C7E; --cream: #EDE4D6; --cream-light: #FAF7F2;
          --cyan: #00CFFF; --text-primary: #1A1A1A; --text-muted: #6B6B6B; --border: #E2DDD6;
        }
        .root { font-family: 'IBM Plex Sans', sans-serif; background: var(--cream-light); color: var(--text-primary); min-height: 100vh; }
        nav { position: fixed; top: 0; left: 0; right: 0; z-index: 100; display: flex; align-items: center; justify-content: space-between; padding: 0 48px; height: 64px; background: rgba(250,247,242,0.85); backdrop-filter: blur(12px); border-bottom: 1px solid var(--border); }
        .nav-logo { font-family: 'IBM Plex Serif', serif; font-size: 20px; color: var(--teal-mid); letter-spacing: -0.5px; }
        .nav-logo span { color: var(--teal-bright); }
        .nav-links { display: flex; align-items: center; gap: 32px; list-style: none; }
        .nav-links a { font-size: 14px; color: var(--text-muted); text-decoration: none; font-weight: 500; transition: color 0.15s; }
        .nav-links a:hover { color: var(--text-primary); }
        .nav-cta { display: inline-flex; align-items: center; padding: 8px 20px; background: var(--teal-mid); color: var(--cream) !important; border-radius: 6px; font-size: 14px !important; font-weight: 600 !important; transition: background 0.15s !important; }
        .nav-cta:hover { background: var(--teal-bright) !important; }
        .hero { padding: 160px 48px 96px; max-width: 1100px; margin: 0 auto; }
        .hero-eyebrow { display: inline-flex; align-items: center; gap: 8px; font-size: 12px; font-weight: 600; letter-spacing: 1.5px; text-transform: uppercase; color: var(--teal-bright); margin-bottom: 24px; }
        .hero-eyebrow-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--teal-bright); }
        .hero-title { font-family: 'IBM Plex Serif', serif; font-size: clamp(48px, 6vw, 80px); line-height: 1.05; letter-spacing: -2px; color: var(--teal-mid); max-width: 800px; margin-bottom: 32px; }
        .hero-title em { font-style: italic; color: var(--teal-bright); }
        .hero-subtitle { font-size: 18px; line-height: 1.7; color: var(--text-muted); max-width: 520px; margin-bottom: 48px; }
        .hero-actions { display: flex; align-items: center; gap: 16px; flex-wrap: wrap; }
        .btn-primary { display: inline-flex; align-items: center; gap: 8px; padding: 14px 28px; background: var(--teal-mid); color: var(--cream); border-radius: 8px; font-size: 15px; font-weight: 600; text-decoration: none; transition: background 0.15s, transform 0.1s; }
        .btn-primary:hover { background: var(--teal-bright); transform: translateY(-1px); }
        .btn-secondary { display: inline-flex; align-items: center; gap: 8px; padding: 14px 28px; border: 1.5px solid var(--border); color: var(--text-primary); border-radius: 8px; font-size: 15px; font-weight: 500; text-decoration: none; transition: border-color 0.15s; }
        .btn-secondary:hover { border-color: var(--teal-light); }
        .stats { border-top: 1px solid var(--border); border-bottom: 1px solid var(--border); background: white; padding: 40px 48px; }
        .stats-inner { max-width: 1100px; margin: 0 auto; display: grid; grid-template-columns: repeat(4, 1fr); gap: 48px; }
        .stat-value { font-family: 'IBM Plex Serif', serif; font-size: 36px; color: var(--teal-mid); letter-spacing: -1px; line-height: 1; margin-bottom: 6px; }
        .stat-label { font-size: 13px; color: var(--text-muted); font-weight: 500; }
        .section { max-width: 1100px; margin: 0 auto; padding: 96px 48px; }
        .section-label { font-size: 12px; font-weight: 600; letter-spacing: 1.5px; text-transform: uppercase; color: var(--teal-bright); margin-bottom: 16px; }
        .section-title { font-family: 'IBM Plex Serif', serif; font-size: clamp(32px, 4vw, 48px); letter-spacing: -1px; color: var(--teal-mid); max-width: 600px; line-height: 1.1; margin-bottom: 20px; }
        .section-body { font-size: 16px; line-height: 1.75; color: var(--text-muted); max-width: 520px; margin-bottom: 48px; }
        .features { display: grid; grid-template-columns: repeat(3, 1fr); gap: 2px; background: var(--border); border: 1px solid var(--border); border-radius: 12px; overflow: hidden; margin-top: 64px; }
        .feature { background: white; padding: 32px; }
        .feature-icon { width: 40px; height: 40px; border-radius: 8px; background: var(--teal-mid); display: flex; align-items: center; justify-content: center; margin-bottom: 20px; font-size: 18px; }
        .feature-title { font-size: 16px; font-weight: 600; color: var(--text-primary); margin-bottom: 10px; }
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
        .code-body { padding: 24px; font-family: 'IBM Plex Mono', monospace; font-size: 13px; line-height: 1.8; color: var(--cream); overflow-x: auto; }
        .c-key { color: #7dd3fc; } .c-str { color: #86efac; } .c-num { color: #fda4af; }
        .c-comment { color: rgba(237,228,214,0.35); } .c-kw { color: #c4b5fd; }
        .endpoints { margin-top: 48px; display: flex; flex-direction: column; gap: 12px; }
        .endpoint { display: flex; align-items: center; gap: 16px; padding: 20px 24px; background: white; border: 1px solid var(--border); border-radius: 10px; transition: border-color 0.15s, box-shadow 0.15s; }
        .endpoint:hover { border-color: var(--teal-light); box-shadow: 0 2px 12px rgba(16,68,62,0.08); }
        .endpoint-method { font-family: 'IBM Plex Mono', monospace; font-size: 12px; font-weight: 500; padding: 4px 10px; border-radius: 4px; min-width: 52px; text-align: center; }
        .method-post { background: rgba(25,113,92,0.1); color: var(--teal-bright); }
        .method-get { background: rgba(0,207,255,0.1); color: #0284c7; }
        .endpoint-path { font-family: 'IBM Plex Mono', monospace; font-size: 14px; color: var(--text-primary); flex: 1; }
        .endpoint-desc { font-size: 13px; color: var(--text-muted); }
        .actions-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; margin-top: 48px; }
        .action-card { padding: 20px; border: 1px solid var(--border); border-radius: 10px; background: white; transition: border-color 0.15s; }
        .action-card:hover { border-color: var(--teal-light); }
        .action-tag { font-family: 'IBM Plex Mono', monospace; font-size: 11px; font-weight: 500; color: var(--teal-bright); background: rgba(25,113,92,0.08); padding: 4px 8px; border-radius: 4px; display: inline-block; margin-bottom: 10px; }
        .action-title { font-size: 14px; font-weight: 600; color: var(--text-primary); margin-bottom: 6px; }
        .action-body { font-size: 13px; color: var(--text-muted); line-height: 1.55; }
        .cta-section { background: var(--teal-deep); padding: 96px 48px; text-align: center; }
        .cta-inner { max-width: 600px; margin: 0 auto; }
        .cta-title { font-family: 'IBM Plex Serif', serif; font-size: clamp(36px, 5vw, 56px); color: var(--cream); letter-spacing: -1.5px; line-height: 1.05; margin-bottom: 20px; }
        .cta-title em { font-style: italic; color: var(--teal-light); }
        .cta-body { font-size: 16px; color: rgba(237,228,214,0.65); line-height: 1.7; margin-bottom: 40px; }
        .cta-email { display: inline-flex; align-items: center; gap: 10px; padding: 16px 32px; background: var(--cream); color: var(--teal-mid); border-radius: 8px; font-size: 15px; font-weight: 600; text-decoration: none; transition: background 0.15s, transform 0.1s; }
        .cta-email:hover { background: white; transform: translateY(-1px); }
        footer { border-top: 1px solid var(--border); padding: 32px 48px; display: flex; align-items: center; justify-content: space-between; }
        .footer-logo { font-family: 'IBM Plex Serif', serif; font-size: 16px; color: var(--teal-mid); }
        .footer-note { font-size: 13px; color: var(--text-muted); }
        @media (max-width: 768px) {
          nav { padding: 0 24px; } .hero { padding: 120px 24px 64px; }
          .stats { padding: 40px 24px; } .stats-inner { grid-template-columns: repeat(2,1fr); gap: 32px; }
          .section { padding: 64px 24px; } .features { grid-template-columns: 1fr; }
          .code-section { padding: 64px 24px; } .code-inner { grid-template-columns: 1fr; gap: 40px; }
          .actions-grid { grid-template-columns: repeat(2,1fr); } .cta-section { padding: 64px 24px; }
          footer { padding: 24px; flex-direction: column; gap: 12px; text-align: center; }
          .endpoint { flex-direction: column; align-items: flex-start; gap: 8px; }
        }
      `}</style>

      <nav>
        <div className="nav-logo">MARE <span>API</span></div>
        <ul className="nav-links">
          <li><a href="#how">How it works</a></li>
          <li><a href="#endpoints">Endpoints</a></li>
          <li><a href="#actions">Actions</a></li>
          <li><a href="mailto:michaelmbelaly@gmail.com" className="nav-cta">Get a key →</a></li>
        </ul>
      </nav>

      <section className="hero">
        <div className="hero-eyebrow"><div className="hero-eyebrow-dot" />Mentorium Adaptive Reasoning Engine</div>
        <h1 className="hero-title">The learning engine that knows <em>why</em> a student is struggling.</h1>
        <p className="hero-subtitle">MARE is a drop-in adaptive learning API. Send it evidence events. Get back mastery scores, misconception tags, and precise teaching mode recommendations. No black box — pure, auditable math.</p>
        <div className="hero-actions">
          <a href="mailto:michaelmbelaly@gmail.com" className="btn-primary">Request API access →</a>
          <a href="#how" className="btn-secondary">See how it works</a>
        </div>
      </section>

      <div className="stats">
        <div className="stats-inner">
          <div><div className="stat-value">4</div><div className="stat-label">BKT parameters, fully validated</div></div>
          <div><div className="stat-value">8</div><div className="stat-label">Teaching mode recommendations</div></div>
          <div><div className="stat-value">3</div><div className="stat-label">Misconception detection patterns</div></div>
          <div><div className="stat-value">&lt;10ms</div><div className="stat-label">Median response time</div></div>
        </div>
      </div>

      <section className="section" id="how">
        <div className="section-label">How it works</div>
        <h2 className="section-title">Bayesian reasoning, not vibes.</h2>
        <p className="section-body">MARE uses Bayesian Knowledge Tracing — the same psychometric model used by Carnegie Learning and Khan Academy — to track mastery per student per skill. Every evidence event updates the model. Every response is mathematically grounded.</p>
        <div className="features">
          {[
            {icon:"📐", title:"Bayesian Knowledge Tracing", body:"Four-parameter BKT model. P(L₀), P(T), P(S), P(G). Tracks mastery probability after every interaction. Version-controlled parameters prevent state corruption."},
            {icon:"🔍", title:"Misconception Detection", body:"Three rule-based detectors: superficial correctness, persistent error patterns, guessing. Fires before teaching mode decisions — misconceptions override everything."},
            {icon:"🎯", title:"Policy Engine", body:"Priority-ordered decision tree. Misconceptions → confidence calibration → prerequisite repair → mastery/uncertainty routing. Returns ranked action recommendations."},
            {icon:"⚡", title:"Stateless by Design", body:"Pure functions. Same input always produces same output. You own the state. MARE just does the math. Works with any database, any LLM, any frontend."},
            {icon:"🔎", title:"Fully Auditable", body:"Every recommendation comes with reason codes. You know exactly why MARE said scaffold_heavy vs targeted_practice. No opaque model weights."},
            {icon:"🌍", title:"Curriculum Agnostic", body:"Works with any skill taxonomy. Syrian Bac, IB, AP, custom curricula. You define the skill IDs. MARE tracks mastery across them."},
          ].map(f => (
            <div key={f.title} className="feature">
              <div className="feature-icon">{f.icon}</div>
              <div className="feature-title">{f.title}</div>
              <div className="feature-body">{f.body}</div>
            </div>
          ))}
        </div>
      </section>

      <div className="code-section" id="endpoints">
        <div className="code-inner">
          <div className="code-copy">
            <div className="section-label">API Reference</div>
            <h2 className="section-title">One call. Full diagnostic.</h2>
            <p className="section-body">Send an evidence event and the student's previous state. MARE returns the updated mastery score, full diagnostic, and ranked teaching mode recommendations.</p>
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

      <section className="section">
        <div className="section-label">Endpoints</div>
        <h2 className="section-title">Three endpoints. No bloat.</h2>
        <div className="endpoints">
          <div className="endpoint"><span className="endpoint-method method-post">POST</span><span className="endpoint-path">/api/update</span><span className="endpoint-desc">BKT update + full diagnostic + action recommendations</span></div>
          <div className="endpoint"><span className="endpoint-method method-post">POST</span><span className="endpoint-path">/api/diagnose</span><span className="endpoint-desc">Diagnostic + actions for existing state, no update</span></div>
          <div className="endpoint"><span className="endpoint-method method-get">GET</span><span className="endpoint-path">/api/health</span><span className="endpoint-desc">Engine status and version</span></div>
        </div>
        <p style={{marginTop:'24px', fontSize:'13px', color:'var(--text-muted)'}}>All endpoints require <code style={{fontFamily:'DM Mono, monospace', background:'#f0ede8', padding:'2px 6px', borderRadius:'4px'}}>x-api-key</code> header.</p>
      </section>

      <section className="section" id="actions" style={{paddingTop:0}}>
        <div className="section-label">Teaching Modes</div>
        <h2 className="section-title">Eight decisions. Precisely ordered.</h2>
        <p className="section-body">MARE returns ranked action recommendations. Your platform decides how to execute them.</p>
        <div className="actions-grid">
          {[
            {tag:"diagnose_and_fix", title:"Diagnose & Fix", body:"Misconception detected. Do not advance until resolved."},
            {tag:"ground_confidence", title:"Ground Confidence", body:"Confidence gap ≥ 0.3. Require demonstration before confirming."},
            {tag:"mixed_review", title:"Mixed Review", body:"Weak prerequisites. Repair foundation first."},
            {tag:"scaffold_heavy", title:"Heavy Scaffold", body:"Mastery ≤ 0.2. Maximum support, smallest steps."},
            {tag:"scaffold_light", title:"Light Scaffold", body:"Mastery ≤ 0.4. Step-by-step with hints."},
            {tag:"probe", title:"Probe", body:"High uncertainty. Measure before teaching."},
            {tag:"targeted_practice", title:"Targeted Practice", body:"Mid mastery, low uncertainty. Drill fluency."},
            {tag:"challenge_extension", title:"Challenge", body:"Mastery ≥ 0.8. Push with harder variants."},
          ].map(a => (
            <div key={a.tag} className="action-card">
              <div className="action-tag">{a.tag}</div>
              <div className="action-title">{a.title}</div>
              <div className="action-body">{a.body}</div>
            </div>
          ))}
        </div>
      </section>

      <div className="cta-section">
        <div className="cta-inner">
          <h2 className="cta-title">Ready to build <em>adaptive</em> learning?</h2>
          <p className="cta-body">MARE is available for licensing. Flat monthly pricing per platform. Arabic-first, curriculum-agnostic, fully auditable.</p>
          <a href="mailto:michaelmbelaly@gmail.com" className="cta-email">Get your API key →</a>
        </div>
      </div>

      <footer>
        <div className="footer-logo">MARE API</div>
        <div className="footer-note">Built by Mentorium · michaelmbelaly@gmail.com</div>
      </footer>
    </main>
  );
}
