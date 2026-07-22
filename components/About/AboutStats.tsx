import { Award, FlaskConical, MapPinned, Users } from "lucide-react";

const stats = [
  { icon: Award, value: "20+", label: "Years of healthcare experience", note: "A foundation built over time" },
  { icon: Users, value: "500+", label: "Trusted partners", note: "Relationships across the care network" },
  { icon: FlaskConical, value: "50+", label: "Focused products", note: "A growing dermatology portfolio" },
  { icon: MapPinned, value: "PAN India", label: "Growing presence", note: "Expanding responsibly across markets" },
];

export default function AboutStats() {
  return (
    <section aria-labelledby="about-impact-heading" className="bg-white px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-[1240px]">
        <div className="max-w-2xl">
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-teal-700">Our impact</p>
          <h2 id="about-impact-heading" className="mt-4 text-[clamp(2.25rem,5vw,3.75rem)] font-extrabold leading-[1.06] tracking-[-0.045em] text-slate-950">
            Progress measured in trust, reach, and relevance.
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-2 border-y border-slate-200 lg:mt-16 lg:grid-cols-4">
          {stats.map(({ icon: Icon, value, label, note }, index) => (
            <article
              key={label}
              className={`min-w-0 py-7 sm:py-9 lg:px-6 lg:py-10 ${index % 2 === 1 ? "border-l border-slate-200" : ""} ${index > 1 ? "border-t border-slate-200 lg:border-t-0" : ""} ${index === 2 ? "lg:border-l" : ""}`}
            >
              <Icon aria-hidden="true" size={21} className="text-teal-700" />
              <p className="mt-5 font-[family-name:var(--font-plus-jakarta)] text-[clamp(1.75rem,5vw,3.25rem)] font-extrabold leading-none tracking-[-0.05em] text-slate-950">{value}</p>
              <h3 className="mt-3 pr-3 text-xs font-bold leading-5 text-slate-800 sm:text-sm">{label}</h3>
              <p className="mt-2 hidden pr-4 text-xs leading-5 text-slate-500 sm:block">{note}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
