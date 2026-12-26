export const GlowingBackground = () => (
    <div className="glowing-background absolute inset-0 overflow-hidden pointer-events-none -z-10 bg-dark" aria-hidden="true">
        <div className="glowing-background__orb glowing-background__orb--primary absolute top-0 left-1/4 w-[800px] h-[800px] bg-primary/20 rounded-full blur-[120px] mix-blend-screen" />
        <div className="glowing-background__orb glowing-background__orb--accent absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-accent/20 rounded-full blur-[100px] mix-blend-screen" />
        <div className="glowing-background__orb glowing-background__orb--center absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-white/5 rounded-full blur-[80px]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.05),transparent_35%),radial-gradient(circle_at_80%_75%,rgba(255,255,255,0.04),transparent_30%)]" />
    </div>
)
