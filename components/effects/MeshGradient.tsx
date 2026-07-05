export function MeshGradient() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      {/* Primary cyan blob */}
      <div
        className="absolute -top-1/4 -right-1/4 w-[800px] h-[800px] rounded-full opacity-[0.08] blur-[120px] animate-mesh-drift"
        style={{
          background: 'var(--color-accent-primary)',
        }}
      />
      {/* Secondary purple blob */}
      <div
        className="absolute -bottom-1/4 -left-1/4 w-[600px] h-[600px] rounded-full opacity-[0.06] blur-[100px] animate-mesh-drift-reverse"
        style={{
          background: 'var(--color-accent-secondary)',
        }}
      />
      {/* Smaller accent blob */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full opacity-[0.04] blur-[80px] animate-mesh-pulse"
        style={{
          background: 'linear-gradient(135deg, var(--color-accent-primary), var(--color-accent-secondary))',
        }}
      />
    </div>
  );
}
