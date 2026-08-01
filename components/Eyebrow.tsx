export default function Eyebrow({
  children,
  light,
}: {
  children: React.ReactNode;
  light?: boolean;
}) {
  return (
    <div className="flex items-center gap-4">
      <span className={`h-[1px] w-8 ${light ? "bg-white" : "bg-neon"}`}></span>
      <span className={`font-mono text-[0.65rem] uppercase tracking-[0.2em] ${light ? "text-white" : "text-neon"}`}>
        {children}
      </span>
    </div>
  );
}
