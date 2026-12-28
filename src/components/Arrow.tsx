export function Arrow({ out = false }: { out?: boolean }) {
  return (
    <svg className="arrow" viewBox="0 0 20 20" aria-hidden="true" focusable="false">
      <path d={out ? "M6 14 14 6M7 6h7v7" : "M3 10h13M11 5l5 5-5 5"} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
