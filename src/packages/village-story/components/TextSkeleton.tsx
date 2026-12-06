/** Grey placeholder lines while the village story loads (no flash of old text). */
export default function TextSkeleton({ lines = 3, className = 'bg-gray-200' }: { lines?: number; className?: string }) {
  return (
    <div className="animate-pulse space-y-3" aria-hidden="true">
      {Array.from({ length: lines }, (_, i) => (
        <div key={i} className={`h-3 rounded ${className} ${i === lines - 1 ? 'w-3/5' : 'w-full'}`} />
      ))}
    </div>
  );
}
