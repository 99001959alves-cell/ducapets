import { Heart, Layers, MessageSquareHeart, Sparkles } from 'lucide-react';
import { DIFFERENTIALS, DifferentialItem } from '../utils/petShop';

function DifferentialIcon({ iconName }: { iconName: DifferentialItem['iconName'] }) {
  switch (iconName) {
    case 'heart':
      return <Heart className="h-5 w-5 text-sky-700" aria-hidden="true" />;
    case 'layers':
      return <Layers className="h-5 w-5 text-sky-700" aria-hidden="true" />;
    case 'message':
      return <MessageSquareHeart className="h-5 w-5 text-sky-700" aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className="h-5 w-5 text-sky-700" aria-hidden="true" />;
  }
}

export function DifferentialsSection() {
  return (
    <section id="diferenciais" className="bg-white py-8 sm:py-12 lg:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <p className="text-xs font-medium text-sky-700 sm:text-sm">
              Por que escolher o Duca Pet&apos;s
            </p>
            <h2 className="mt-1.5 text-balance text-2xl font-bold leading-snug tracking-tight text-slate-900 sm:mt-2 sm:text-3xl">
              O cuidado que seu pet merece, em cada detalhe.
            </h2>
            <p className="mt-2 text-[15px] leading-relaxed text-slate-600 sm:mt-3 sm:text-base">
              Cuidar de quem a gente ama fica mais simples quando você encontra orientação sincera e
              um espaço preparado para atender você bem.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:col-span-8">
            {DIFFERENTIALS.map((item) => (
              <div
                key={item.id}
                className="flex flex-row items-start gap-3.5 rounded-2xl border border-sky-100 bg-sky-50/35 p-4 transition-colors duration-150 hover:border-sky-200 hover:bg-sky-50/70 sm:flex-col sm:gap-0 sm:p-5"
              >
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-sky-100 bg-white">
                  <DifferentialIcon iconName={item.iconName} />
                </span>

                <div>
                  <h3 className="text-base font-bold text-slate-900 sm:mt-4 sm:text-lg">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600 sm:mt-1.5">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
