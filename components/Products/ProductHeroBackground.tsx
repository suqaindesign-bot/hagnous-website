export default function ProductHeroBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(135deg,#f5faf9_0%,#ffffff_47%,#e8f6f4_100%)]" />
      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(to right,#0f766e 1px,transparent 1px),linear-gradient(to bottom,#0f766e 1px,transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage: "linear-gradient(to bottom,black,transparent 88%)",
        }}
      />
    </div>
  );
}
