export function BlinkingCursor() {
  return (
    <span
      className="inline-block w-2.5 h-5 bg-accent-primary ml-0.5 animate-blink align-middle"
      aria-hidden="true"
    />
  );
}
