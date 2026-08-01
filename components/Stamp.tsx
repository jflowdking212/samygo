export default function Stamp({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 160 160"
      className={className}
      aria-hidden="true"
      fill="none"
    >
      <circle cx="80" cy="80" r="76" stroke="currentColor" strokeWidth="2" />
      <circle cx="80" cy="80" r="66" stroke="currentColor" strokeWidth="1" strokeDasharray="2 4" />
      <path
        id="stampCurveTop"
        d="M 22 80 A 58 58 0 0 1 138 80"
        fill="none"
      />
      <path
        id="stampCurveBottom"
        d="M 30 105 A 50 50 0 0 0 130 105"
        fill="none"
      />
      <text fontSize="11" letterSpacing="2.5" fontFamily="var(--font-plex-mono)" fill="currentColor">
        <textPath href="#stampCurveTop" startOffset="50%" textAnchor="middle">
          SAMMY-GO MULTI-PURPOSE
        </textPath>
      </text>
      <text fontSize="9" letterSpacing="2" fontFamily="var(--font-plex-mono)" fill="currentColor">
        <textPath href="#stampCurveBottom" startOffset="50%" textAnchor="middle">
          EDO STATE · NIGERIA
        </textPath>
      </text>
      <text
        x="80"
        y="78"
        fontSize="15"
        fontFamily="var(--font-fraunces)"
        fontWeight="600"
        fill="currentColor"
        textAnchor="middle"
      >
        CLEARED
      </text>
      <text
        x="80"
        y="94"
        fontSize="8"
        letterSpacing="1"
        fontFamily="var(--font-plex-mono)"
        fill="currentColor"
        textAnchor="middle"
      >
        FOR DISPATCH
      </text>
    </svg>
  );
}
