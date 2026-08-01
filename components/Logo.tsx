export default function Logo({ dark = false }: { dark?: boolean }) {
  const fg = dark ? "#F3F3EE" : "#0F1C2B";
  return (
    <span className="flex items-center gap-2.5 font-display font-semibold tracking-tight">
      <svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true">
        <circle cx="17" cy="17" r="16" fill="#BB5B23" />
        <circle cx="17" cy="17" r="16" fill="none" stroke={fg} strokeWidth="1" opacity="0.25" />
        <text
          x="17"
          y="23"
          textAnchor="middle"
          fontFamily="var(--font-fraunces)"
          fontWeight="700"
          fontSize="16"
          fill="#F3F3EE"
        >
          SG
        </text>
      </svg>
      <span className="leading-tight">
        <span className="block text-[1.05rem]" style={{ color: fg }}>
          Sammy-Go
        </span>
        <span
          className="block font-mono text-[0.55rem] font-normal tracking-[0.22em] uppercase"
          style={{ color: fg, opacity: 0.6 }}
        >
          Multi-Purpose Investment
        </span>
      </span>
    </span>
  );
}
