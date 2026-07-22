export default function HeroBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(135deg,#f8fcfb_0%,#ffffff_45%,#eef9f7_100%)]" />
      <div className="absolute -left-52 top-16 h-[32rem] w-[32rem] rounded-full bg-teal-200/25 blur-3xl" />
      <div className="absolute -right-48 top-0 h-[34rem] w-[34rem] rounded-full bg-cyan-200/25 blur-3xl" />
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
