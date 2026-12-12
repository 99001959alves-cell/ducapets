import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../utils/petShop';

export function ConversionBanner() {
  return (
    <section className="border-y border-sky-200/80 bg-gradient-to-br from-sky-100 via-sky-50 to-sky-100/90 py-14 sm:py-18 lg:py-20">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <p className="text-sm font-medium text-sky-800">Atendimento rápido e atencioso</p>
        <h2 className="mx-auto mt-3 max-w-2xl text-balance text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">
          Seu pet merece o melhor. E você merece praticidade!
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-slate-700 sm:text-lg">
          Está procurando algo para seu companheiro? Fale com nossa equipe e descubra como podemos
          ajudar.
        </p>

        <div className="mt-8 flex justify-center">
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[52px] items-center justify-center gap-3 rounded-xl bg-sky-700 px-8 py-4 text-base font-semibold text-white shadow-sm transition-all duration-150 hover:-translate-y-0.5 hover:bg-sky-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700 whitespace-nowrap sm:text-lg"
          >
            <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span>Chamar no WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
}
