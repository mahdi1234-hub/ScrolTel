export function SolarHero() {
  return (
    <div className="max-w-6xl mx-auto px-4 md:px-8 pt-20 pb-16">
      {/* Category label */}
      <div style={{
        fontFamily: 'var(--app-font-sans)',
        fontSize: '0.7rem',
        fontWeight: 700,
        letterSpacing: '0.15em',
        textTransform: 'uppercase',
        color: 'hsl(var(--primary))',
        marginBottom: '1.5rem',
        display: 'flex',
        alignItems: 'center',
        gap: '0.75rem'
      }}>
        <span style={{display:'inline-block', width:'2rem', height:'2px', background:'hsl(var(--primary))', verticalAlign:'middle'}} />
        Energy · Data Investigation
      </div>

      {/* Giant headline */}
      <h1 style={{
        fontFamily: 'var(--app-font-sans)',
        fontWeight: 900,
        fontSize: 'clamp(2.8rem, 7vw, 6rem)',
        lineHeight: 1.0,
        letterSpacing: '-0.03em',
        color: 'hsl(var(--foreground))',
        marginBottom: '1.5rem',
        maxWidth: '14ch',
      }}>
        How Solar Got Cheap
      </h1>

      {/* Deck */}
      <p style={{
        fontFamily: 'var(--app-font-serif)',
        fontSize: 'clamp(1.1rem, 2vw, 1.35rem)',
        lineHeight: 1.6,
        color: 'hsl(var(--muted-foreground))',
        maxWidth: '55ch',
        marginBottom: '2rem',
      }}>
        The price of solar electricity has fallen 99.7% since 1977. This is the data story of the most remarkable cost collapse in the history of energy technology — and what it means for the planet.
      </p>

      {/* Byline */}
      <div style={{
        fontFamily: 'var(--app-font-sans)',
        fontSize: '0.8rem',
        color: 'hsl(var(--muted-foreground))',
        display: 'flex',
        alignItems: 'center',
        gap: '1rem',
        paddingBottom: '2rem',
        borderBottom: '1px solid hsl(var(--border))',
      }}>
        <span>Data Journalism Desk</span>
        <span style={{width:'3px', height:'3px', borderRadius:'50%', background:'hsl(var(--muted-foreground))', display:'inline-block'}}/>
        <span>2024</span>
        <span style={{width:'3px', height:'3px', borderRadius:'50%', background:'hsl(var(--muted-foreground))', display:'inline-block'}}/>
        <span>8 min read</span>
      </div>

      {/* Scroll instruction */}
      <p style={{
        fontFamily: 'var(--app-font-sans)',
        fontSize: '0.8rem',
        color: 'hsl(var(--muted-foreground))',
        marginTop: '2rem',
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem',
      }}>
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" style={{flexShrink:0}}>
          <path d="M7 1v12M7 13l-4-4M7 13l4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        Scroll to explore the data
      </p>
    </div>
  );
}