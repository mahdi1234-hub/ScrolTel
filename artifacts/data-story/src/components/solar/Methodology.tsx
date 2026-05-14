export function Methodology() {
  return (
    <footer style={{
      background: "hsl(var(--muted))",
      borderTop: "1px solid hsl(var(--border))",
      padding: "4rem 0",
      marginTop: "4rem",
    }}>
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "2rem" }}>
          <div>
            <h3 style={{ fontFamily: "var(--app-font-sans)", fontWeight: 700, fontSize: "0.7rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "hsl(var(--muted-foreground))", marginBottom: "0.75rem" }}>Methodology</h3>
            <p style={{ fontFamily: "var(--app-font-serif)", fontSize: "0.9rem", lineHeight: 1.6, color: "hsl(var(--muted-foreground))" }}>
              Cost data from NREL, Fraunhofer ISE, and BloombergNEF. Capacity figures from IRENA's Renewable Capacity Statistics 2024. LCOE estimates from Lazard's Levelized Cost of Energy Analysis (2023). All figures in 2023 USD unless otherwise noted.
            </p>
          </div>
          <div>
            <h3 style={{ fontFamily: "var(--app-font-sans)", fontWeight: 700, fontSize: "0.7rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "hsl(var(--muted-foreground))", marginBottom: "0.75rem" }}>Data Sources</h3>
            <ul style={{ fontFamily: "var(--app-font-serif)", fontSize: "0.9rem", lineHeight: 1.8, color: "hsl(var(--muted-foreground))", listStyle: "none", padding: 0 }}>
              <li>NREL — Solar Module Cost</li>
              <li>IRENA — World Energy Statistics 2024</li>
              <li>Lazard — LCOE Analysis v17.0</li>
              <li>Fraunhofer ISE — Photovoltaics Report</li>
              <li>BloombergNEF — Solar Cost Data</li>
            </ul>
          </div>
          <div>
            <h3 style={{ fontFamily: "var(--app-font-sans)", fontWeight: 700, fontSize: "0.7rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "hsl(var(--muted-foreground))", marginBottom: "0.75rem" }}>About</h3>
            <p style={{ fontFamily: "var(--app-font-serif)", fontSize: "0.9rem", lineHeight: 1.6, color: "hsl(var(--muted-foreground))" }}>
              This visual investigation was built with D3.js, Scrollama, and React. Inspired by the scrollytelling journalism of The Pudding, The New York Times, and Bloomberg Graphics.
            </p>
          </div>
        </div>
        <div style={{ marginTop: "3rem", paddingTop: "1.5rem", borderTop: "1px solid hsl(var(--border))", fontFamily: "var(--app-font-sans)", fontSize: "0.75rem", color: "hsl(var(--muted-foreground))", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span>Solar Decoded · Data Journalism Desk · 2024</span>
          <span>All data publicly sourced</span>
        </div>
      </div>
    </footer>
  );
}