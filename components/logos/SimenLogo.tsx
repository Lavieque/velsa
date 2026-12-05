/**
 * Real brand mark for Simen (light-background lockup): the adult holding the
 * child with the sun above, plus the name drawn as vector paths — both taken
 * from the product's own design system (`Logo.razor` and `Wordmark.razor`), so
 * the lockup needs no font the portfolio doesn't load. Sage, coral and sun are
 * Simen's own colours, kept apart from Velsa's amber on purpose: this stands
 * for another product's identity, not ours.
 */
export function SimenLogo({ className }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className ?? ""}`}>
      <svg viewBox="0 0 122 122" className="h-[1em] w-[1em]" aria-hidden>
        <circle cx="101" cy="22" r="18" fill="#f7c56b" />
        <circle cx="27" cy="33" r="17" fill="#8fb89f" />
        <path
          fill="#8fb89f"
          d="M4 72a17 17 0 0 1 34 0c2 16 14 28 28 31 12 2 24 1 30-2-8 11-24 17-40 16C26 116 4 96 4 72z"
        />
        <circle cx="78" cy="58" r="13" fill="#f39b8b" />
        <path
          fill="#f39b8b"
          d="M58 96c2-9 11-14 22-16 7-1 13-6 15-12a10.5 10.5 0 0 1 20 4c-1 16-14 28-33 30-12 1-25-1-24-6z"
        />
      </svg>
      <svg viewBox="0 0 338 100" className="h-[0.62em] w-auto" role="img" aria-label="Simen">
        <g fill="none" strokeWidth="18" strokeLinecap="round" strokeLinejoin="round">
          <path
            stroke="#4a6f61"
            d="M54 34C52 26 44 21 33 21C21 21 14 27 14 35C14 44 24 47 35 49C46 51 56 54 56 64C56 73 47 79 34 79C22 79 14 74 11 65"
          />
          <path stroke="#4a6f61" d="M87 22V78" />
          <path
            stroke="#4a6f61"
            d="M115 78V36Q115 22 129 22Q137 22 142 30L148 40L154 30Q159 22 167 22Q181 22 181 36V78"
          />
          <path stroke="#f39b8b" d="M244 22H224Q212 22 212 34V66Q212 78 224 78H244M212 50H238" />
          <path stroke="#f7c56b" d="M276 78V22L322 78V22" />
        </g>
      </svg>
    </span>
  );
}
