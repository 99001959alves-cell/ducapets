import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../utils/petShop';

export function HeroSection() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-white py-10 text-[#ffffff] sm:py-12 lg:py-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="max-w-2xl lg:col-span-7">
            <p className="text-sm font-medium text-sky-800">
              Pet Shop em Barreiras - BA · Santa Luzia
            </p>

            <h1 className="mt-3 text-balance text-3xl font-bold leading-[1.12] tracking-tight text-slate-900 sm:text-4xl lg:text-[3rem]">
              Quem faz parte da família merece o melhor cuidado.
            </h1>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              No Duca Pet&apos;s, você encontra cuidado, carinho e tudo o que seu pet precisa para
              viver ainda mais feliz.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-sky-600 px-5 py-2.5 text-[15px] font-semibold text-white shadow-sm transition-colors duration-150 hover:bg-sky-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 whitespace-nowrap sm:w-auto"
              >
                <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>Entre em contato pelo WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="flex justify-center lg:col-span-5 lg:justify-end">
            <img
              src="/assets/aistudio/logo-hero-transparent.png"
              alt="Logo Duca Pet's com um gato e dois cães"
              className="h-auto w-full max-w-[280px] object-contain drop-shadow-sm sm:max-w-[330px] lg:max-w-[360px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
