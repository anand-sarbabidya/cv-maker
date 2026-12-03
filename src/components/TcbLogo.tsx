type Props = {
  className?: string;
  title?: string;
};

/** TCB brand mark: rounded tile with a CV sheet glyph. */
export function TcbLogo({
  className = "h-9 w-9",
  title = "TCB",
}: Props) {
  return (
    <svg
      className={className}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={title}
    >
      <title>{title}</title>
      <rect width="40" height="40" rx="10" fill="#09090b" />
      {/* Folded résumé sheet */}
      <path
        d="M12 8.75h13.25L28.5 12.2V30.5A1.75 1.75 0 0 1 26.75 32.25h-14.5A1.75 1.75 0 0 1 10.5 30.5V10.5A1.75 1.75 0 0 1 12.25 8.75H12Z"
        fill="#ffffff"
      />
      <path
        d="M25.25 8.75V12.2H28.5"
        stroke="#93c5fd"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Accent rule + body lines */}
      <rect x="13.75" y="15.5" width="9.5" height="1.75" rx="0.7" fill="#2563eb" />
      <rect x="13.75" y="19.1" width="12.5" height="1.35" rx="0.55" fill="#cbd5e1" />
      <rect x="13.75" y="22.1" width="11" height="1.35" rx="0.55" fill="#cbd5e1" />
      <rect x="13.75" y="25.1" width="8" height="1.35" rx="0.55" fill="#cbd5e1" />
    </svg>
  );
}
