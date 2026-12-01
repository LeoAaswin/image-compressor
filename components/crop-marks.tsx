// Grease-pencil crop ticks: the site's one signature detail
export function CropMarks({ className = '' }: { className?: string }) {
  const tick = 'absolute h-3 w-3 border-primary';
  return (
    <span aria-hidden className={`pointer-events-none absolute -inset-1.5 ${className}`}>
      <span className={`${tick} left-0 top-0 border-l-2 border-t-2`} />
      <span className={`${tick} right-0 top-0 border-r-2 border-t-2`} />
      <span className={`${tick} bottom-0 left-0 border-b-2 border-l-2`} />
      <span className={`${tick} bottom-0 right-0 border-b-2 border-r-2`} />
    </span>
  );
}
