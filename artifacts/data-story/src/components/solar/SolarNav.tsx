export function SolarNav() {
  return (
    <nav className="w-full border-b border-border bg-white/95 backdrop-blur-sm sticky top-0 z-50" style={{paddingTop: '3px'}}>
      <div className="max-w-6xl mx-auto px-4 md:px-8 h-12 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-5 h-5 rounded-full flex items-center justify-center" style={{background: 'hsl(var(--primary))'}}>
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
              <circle cx="5" cy="5" r="2" fill="white"/>
              {[0,45,90,135,180,225,270,315].map((angle, i) => (
                <line key={i}
                  x1="5" y1="5"
                  x2={5 + 4.5*Math.cos((angle * Math.PI)/180)}
                  y2={5 + 4.5*Math.sin((angle * Math.PI)/180)}
                  stroke="white" strokeWidth="1.5" strokeLinecap="round"
                />
              ))}
            </svg>
          </div>
          <span style={{fontFamily:'var(--app-font-sans)', fontWeight: 700, fontSize: '0.85rem', letterSpacing: '0.05em', textTransform: 'uppercase'}}>
            Solar Decoded
          </span>
        </div>
        <span style={{fontFamily:'var(--app-font-sans)', fontSize: '0.75rem', color: 'hsl(var(--muted-foreground))'}}>
          A visual investigation
        </span>
      </div>
    </nav>
  );
}