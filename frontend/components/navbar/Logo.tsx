import Link from "next/link";

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-3 no-underline" aria-label="LuminAI home">
      <div
        className="flex h-10 w-10 items-center justify-center rounded-xl border border-[rgba(185,28,28,0.2)] bg-[rgba(185,28,28,0.08)]"
        aria-hidden="true"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
          <path d="M12 2L2 12L12 22L22 12L12 2Z" stroke="#b91c1c" strokeWidth="1.8" fill="rgba(185,28,28,0.12)" />
          <circle cx="12" cy="12" r="3" fill="#b91c1c" />
        </svg>
      </div>
      <span className="font-display text-[1.4rem] font-bold tracking-[0.06em] text-[#f0ece4] md:text-[1.6rem]">
        LUMIN<span className="text-accent">AI</span>
      </span>
    </Link>
  );
}
