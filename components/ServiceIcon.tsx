type IconName =
  | "clearing"
  | "supply"
  | "building"
  | "transport"
  | "oil"
  | "rep"
  | "cleaning";

const paths: Record<IconName, React.ReactNode> = {
  clearing: (
    <>
      <path d="M6 20h20M8 20V9l6-4 6 4v11" />
      <path d="M13 20v-6h4v6" />
      <path d="M9 13h.01M19 13h.01" />
    </>
  ),
  supply: (
    <>
      <path d="M6 12l10-5 10 5-10 5-10-5Z" />
      <path d="M6 12v9l10 5 10-5v-9" />
      <path d="M16 17v9" />
    </>
  ),
  building: (
    <>
      <path d="M8 26V10l8-4 8 4v16" />
      <path d="M8 26h16M12 26v-5h4v5M20 26v-5" />
      <path d="M12 13h.01M20 13h.01M12 17h.01M20 17h.01" />
    </>
  ),
  transport: (
    <>
      <path d="M5 20V11h13v9" />
      <path d="M18 14h5l3 4v2h-8" />
      <circle cx="10" cy="22" r="2.2" />
      <circle cx="21" cy="22" r="2.2" />
    </>
  ),
  oil: (
    <>
      <path d="M16 6c3 3.5 6 6.9 6 10.5A6 6 0 1 1 10 16.5C10 12.9 13 9.5 16 6Z" />
      <path d="M16 14v6" />
    </>
  ),
  rep: (
    <>
      <circle cx="13" cy="11" r="4" />
      <path d="M6 26c0-4.4 3.6-8 8-8" />
      <path d="M19 15l3 3 5-6" />
    </>
  ),
  cleaning: (
    <>
      <path d="M14 6l7 7-11 11-7-7Z" />
      <path d="M18 10l4 4" />
      <path d="M8 22l-3 3" />
    </>
  ),
};

export default function ServiceIcon({
  name,
  className = "h-6 w-6",
}: {
  name: IconName;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}
