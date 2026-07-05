export default function Loading() {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#05070A]">
      <div className="font-mono text-sm text-[#94A3B8] space-y-2 max-w-md px-6">
        <p>
          <span className="text-[#00F2FE]">$</span> initializing_portfolio...
        </p>
        <p>
          <span className="text-[#00F2FE]">$</span> loading assets{' '}
          <span className="inline-block w-2 h-4 bg-[#00F2FE] animate-pulse ml-1 align-middle" />
        </p>
      </div>
    </div>
  );
}
