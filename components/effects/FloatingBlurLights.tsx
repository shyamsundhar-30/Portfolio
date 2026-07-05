export function FloatingBlurLights() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0" aria-hidden="true">
      <div
        className="absolute top-[15%] left-[10%] w-[350px] h-[350px] rounded-full opacity-[0.035] blur-[100px] animate-float-slow"
        style={{ background: 'var(--color-accent-primary)' }}
      />
      <div
        className="absolute top-[60%] right-[8%] w-[280px] h-[280px] rounded-full opacity-[0.03] blur-[90px] animate-float-slow-reverse"
        style={{ background: 'var(--color-accent-secondary)' }}
      />
      <div
        className="absolute bottom-[20%] left-[40%] w-[200px] h-[200px] rounded-full opacity-[0.025] blur-[80px] animate-float-gentle"
        style={{
          background: 'linear-gradient(135deg, var(--color-accent-primary), var(--color-accent-secondary))',
        }}
      />
    </div>
  );
}
