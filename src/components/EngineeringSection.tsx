import { ENGINEERING_CAPABILITIES } from '../data/company';

export function EngineeringSection() {
  return (
    <section id="engenharia" className="border-b border-slate-200/80 bg-[#F8FAFC] py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#138A7B]">Engenharia &amp; Atuação</p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B1422] sm:text-4xl">
            Construção de software orientada à estabilidade e clareza.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            A Braga Tech atua como estúdio independente de engenharia de software — projetando,
            publicando e sustentando aplicações digitais do conceito à operação em produção.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {ENGINEERING_CAPABILITIES.map((cap) => (
            <div
              key={cap.index}
              className={`flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-7 ${
                cap.wide ? 'md:col-span-2' : 'md:col-span-1'
              }`}
            >
              <div>
                <p className="font-mono text-sm font-medium text-[#138A7B] tabular-nums">
                  {cap.index}
                </p>
                <h3 className="mt-3 font-display text-xl font-bold tracking-tight text-[#0B1422]">
                  {cap.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                  {cap.summary}
                </p>
              </div>
              <p className="mt-5 border-t border-slate-100 pt-4 text-sm leading-relaxed text-slate-500">
                {cap.details}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
