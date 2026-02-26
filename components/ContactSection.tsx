export function ContactSection() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-black">
      <video
        className="absolute inset-0 h-full w-full object-cover opacity-75"
        src="/pillar-loop.mp4"
        autoPlay
        muted
        loop
        playsInline
      />
      <div className="absolute inset-0 bg-pillar-overlay" />
      <div className="relative z-10 flex flex-col items-center px-6 text-center">
        <p className="text-xs uppercase tracking-judicial text-champagne">Retain Counsel</p>
        <h4 className="mt-6 max-w-2xl font-serif text-4xl leading-tight md:text-6xl">
          Legal command for moments where outcomes define institutions.
        </h4>
        <button className="mt-10 rounded-sm border border-champagne bg-champagne px-8 py-4 text-xs uppercase tracking-[0.18em] text-obsidian transition hover:bg-transparent hover:text-champagne">
          Request Representation
        </button>
      </div>
    </section>
  );
}
