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
    <section
      id="diferenciais"
      className="bg-gradient-to-br from-sky-100 via-sky-50 to-sky-100/90 py-6 sm:py-8 lg:py-10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <p className="text-[11px] font-medium text-sky-800">
              Por que escolher o Duca Pet&apos;s
            </p>
            <h2 className="mt-1 text-balance text-[17px] font-bold leading-snug tracking-tight text-slate-900 sm:text-xl lg:text-2xl">
              O cuidado que seu pet merece, em cada detalhe.
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-700 sm:mt-1.5 sm:text-sm">
              Cuidar de quem a gente ama fica mais simples quando você encontra orientação sincera e
              um espaço preparado para atender você bem.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-3 lg:col-span-8">
            {DIFFERENTIALS.map((item) => (
              <div
                key={item.id}
                className="flex flex-row items-start gap-3 rounded-xl border border-sky-100 bg-white p-3 shadow-xs transition-colors duration-150 hover:border-sky-200 sm:flex-col sm:gap-0 sm:p-3.5"
              >
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-sky-100 bg-sky-50/70">
                  <DifferentialIcon iconName={item.iconName} />
                </span>

                <div>
                  <h3 className="text-sm font-bold text-slate-900 sm:mt-2.5 sm:text-[15px]">
                    {item.title}
                  </h3>
                  <p className="mt-0.5 text-[11.5px] leading-relaxed text-slate-600 sm:mt-1 sm:text-xs">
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
