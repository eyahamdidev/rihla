export type GlyphName =
  | 'maths'
  | 'svt'
  | 'physique'
  | 'chimie'
  | 'francais'
  | 'anglais'
  | 'arabe'
  | 'histoire'
  | 'geographie'
  | 'civique'
  | 'pensee'
  | 'technologie'
  | 'it';

const PATHS: Record<GlyphName, React.ReactNode> = {
  maths: (
    <>
      <circle cx="16" cy="16" r="11" />
      <path d="M16 5l6 19M10 13h11M22 22l3 5" />
    </>
  ),
  svt: (
    <>
      <path d="M6 26C6 14 14 6 26 6c0 12-8 20-20 20z" />
      <path d="M6 26c5-6 10-10 16-13" />
    </>
  ),
  physique: <path d="M18 4L8 18h7l-1 10 10-14h-7z" />,
  chimie: (
    <>
      <path d="M13 4h6M14 4v9L6 26a2 2 0 002 2h16a2 2 0 002-2l-8-13V4" />
      <path d="M10 21h12" />
      <circle cx="14" cy="24" r="1" />
    </>
  ),
  francais: (
    <>
      <path d="M6 24c4-9 10-15 20-19-2 9-8 16-17 19" />
      <path d="M6 26c5 0 10-2 15-6" />
    </>
  ),
  anglais: (
    <>
      <path d="M5 7h22v13H14l-6 6v-6H5z" />
      <path d="M11 12h10M11 16h6" />
    </>
  ),
  arabe: (
    <>
      <path d="M6 24c4 0 7-2 9-6l7-11 4 4-7 11c-2 4-5 6-9 6z" />
      <path d="M6 27h16" />
    </>
  ),
  histoire: (
    <>
      <path d="M5 11h22M8 11v14M13 11v14M19 11v14M24 11v14M5 26h22M5 8l11-4 11 4" />
    </>
  ),
  geographie: (
    <>
      <circle cx="16" cy="16" r="12" />
      <path d="M4 16h24M16 4c-5 5-5 19 0 24M16 4c5 5 5 19 0 24" />
    </>
  ),
  civique: (
    <>
      <path d="M16 5v22M8 9h16M8 9l-4 8h8zM24 9l-4 8h8zM10 27h12" />
    </>
  ),
  pensee: (
    <>
      <path d="M16 4c-5 0-8 4-8 8 0 3 1 5 3 6v4h10v-4c2-1 3-3 3-6 0-4-3-8-8-8z" />
      <path d="M12 26h8M13 29h6" />
    </>
  ),
  technologie: (
    <>
      <circle cx="16" cy="16" r="5" />
      <path d="M16 3v4M16 25v4M3 16h4M25 16h4M7 7l3 3M22 22l3 3M25 7l-3 3M10 22l-3 3" />
    </>
  ),
  it: (
    <>
      <path d="M7 24c0-7 4-12 11-14 4-1 7 0 9 2l-3 3h-4l-2 3h-3c-1 4-2 8-1 12" />
      <path d="M4 26h18" />
      <circle cx="25" cy="10" r="1" />
    </>
  ),
};

export function Glyph({ name, className }: { name: GlyphName; className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {PATHS[name]}
    </svg>
  );
}
