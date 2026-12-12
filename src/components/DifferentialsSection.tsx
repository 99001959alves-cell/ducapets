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
    <section id="diferenciais" className="bg-white py-10 sm:py-12 lg:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <p className="text-sm font-medium text-sky-700">Por que escolher o Duca Pet&apos;s</p>
            <h2 className="mt-2 text-balance text-2xl font-bold leading-snug tracking-tight text-slate-900 sm:text-3xl">
              O cuidado que seu pet merece, em cada detalhe.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Cuidar de quem a gente ama fica mais simples quando você encontra orientação sincera e
              um espaço preparado para atender você bem.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-8">
            {DIFFERENTIALS.map((item) => (
              <div
                key={item.id}
                className="flex flex-col rounded-2xl border border-sky-100 bg-sky-50/35 p-5 transition-colors duration-150 hover:border-sky-200 hover:bg-sky-50/70"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-sky-100 bg-white">
                  <DifferentialIcon iconName={item.iconName} />
                </span>

                <h3 className="mt-4 text-base font-bold text-slate-900 sm:text-lg">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
