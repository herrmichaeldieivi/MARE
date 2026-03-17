export default function Home() {
  return (
    <main style={{ fontFamily: "monospace", padding: "40px", backgroundColor: "#0f1f1b", color: "#d3efe9", minHeight: "100vh" }}>
      <h1 style={{ color: "#00cfff", fontSize: "24px", marginBottom: "8px" }}>MARE API</h1>
      <p style={{ color: "#d3efe960", marginBottom: "40px" }}>Mentorium Adaptive Reasoning Engine — v1.0.0</p>

      <section style={{ marginBottom: "32px" }}>
        <h2 style={{ color: "#19715c", marginBottom: "16px" }}>Endpoints</h2>

        <div style={{ marginBottom: "24px" }}>
          <code style={{ color: "#00cfff" }}>POST /api/update</code>
          <p style={{ marginTop: "8px" }}>Run BKT update + get diagnostic + action recommendations.</p>
          <p style={{ color: "#d3efe960", fontSize: "13px" }}>Body: {"{ event, previousState, recentEvents }"}</p>
        </div>

        <div style={{ marginBottom: "24px" }}>
          <code style={{ color: "#00cfff" }}>POST /api/diagnose</code>
          <p style={{ marginTop: "8px" }}>Get diagnostic + actions for existing state without updating.</p>
          <p style={{ color: "#d3efe960", fontSize: "13px" }}>Body: {"{ skillState, recentEvents }"}</p>
        </div>

        <div>
          <code style={{ color: "#00cfff" }}>GET /api/health</code>
          <p style={{ marginTop: "8px" }}>Health check.</p>
        </div>
      </section>

      <section>
        <h2 style={{ color: "#19715c", marginBottom: "16px" }}>Authentication</h2>
        <p>All endpoints require <code style={{ color: "#00cfff" }}>x-api-key</code> header.</p>
      </section>
    </main>
  );
}
