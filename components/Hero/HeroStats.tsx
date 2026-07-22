import { Award, FlaskConical, HeartHandshake, MapPinned } from "lucide-react";

const stats = [
  { icon: HeartHandshake, value: "500+", label: "Trusted partners" },
  { icon: Award, value: "20+", label: "Years of trust" },
  { icon: FlaskConical, value: "50+", label: "Focused products" },
  { icon: MapPinned, value: "PAN India", label: "Growing presence" },
];

export default function HeroStats() {
  return (
    <section aria-label="Hagnous at a glance" className="relative z-10 bg-white px-4 sm:px-6 lg:px-8">
      <div className="mx-auto -mt-1 grid max-w-[1240px] grid-cols-2 rounded-[1.5rem] border border-slate-200 bg-white p-2 shadow-[0_20px_55px_rgba(15,23,42,.09)] sm:p-3 lg:-mt-8 lg:grid-cols-4 lg:rounded-[2rem]">
        {stats.map(({ icon: Icon, value, label }, index) => (
          <div
            key={label}
            className={`flex min-w-0 flex-col items-center justify-center gap-2 px-2 py-5 text-center sm:flex-row sm:gap-3 sm:px-4 sm:text-left lg:py-6 ${
              index % 2 !== 0 ? "border-l border-slate-200" : ""
            } ${index > 1 ? "border-t border-slate-200 lg:border-t-0" : ""} ${
              index === 2 ? "lg:border-l" : ""
            }`}
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700 sm:h-11 sm:w-11">
              <Icon aria-hidden="true" size={20} />
            </span>
            <span className="min-w-0">
              <strong className="block font-[family-name:var(--font-plus-jakarta)] text-lg font-extrabold tracking-tight text-slate-950 sm:text-xl">
                {value}
              </strong>
              <span className="mt-0.5 block text-[11px] leading-4 text-slate-500 sm:text-xs">{label}</span>
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
