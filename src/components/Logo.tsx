export function LogoMark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 36 512 440" aria-hidden="true" focusable="false">
      <path className="logo-v" d="M57 169H135L151 199Q126 228 94 234ZM130 299Q165 297 194 277L227 332L298 209Q350 165 421 128L226 467Z" />
      <path className="logo-swoosh" d={SWOOSH} />
    </svg>
  );
}

export const SWOOSH =
  "M1 195C8 232 45 252 104 238C174 216 232 130 322 74C370 44 424 36 456 56C488 76 501 112 511 155C494 112 466 94 428 98C348 108 276 206 192 260C152 286 112 298 76 293C32 286 8 246 1 195Z";
