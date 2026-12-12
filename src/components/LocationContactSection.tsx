import { ExternalLink, MapPin } from 'lucide-react';
import { STORE_INFO, buildGoogleMapsUrl } from '../utils/petShop';

export function LocationContactSection() {
  return (
    <section
      id="contato"
      className="flex-1 border-[#4851d2] bg-gradient-to-br from-sky-100 via-sky-50 to-sky-100/90 pt-9 pb-8 sm:pt-16 sm:pb-12 lg:pt-20 lg:pb-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-sky-800 sm:text-sm">Localização e contato</p>
          <h2 className="mt-1.5 text-balance text-2xl font-bold tracking-tight text-slate-900 sm:mt-2 sm:text-3xl lg:text-4xl">
            Venha nos visitar!
          </h2>
          <p className="mt-2 text-[15px] leading-relaxed text-slate-700 sm:mt-2.5 sm:text-base">
            Estamos prontos para receber você e ajudar no que o seu pet precisa em Barreiras - BA.
          </p>
        </div>

        <div className="mt-5 rounded-2xl border border-sky-200/80 bg-white p-4 shadow-xs sm:mt-8 sm:p-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between lg:gap-6">
            <div className="flex items-start gap-3">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-sky-100 bg-sky-50/70 text-sky-700 sm:h-11 sm:w-11 sm:bg-white">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-base font-bold text-slate-900">Endereço da loja</h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-700 sm:mt-1.5 sm:text-base">
                  {STORE_INFO.fullAddress}
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-2.5 sm:flex-row lg:shrink-0">
              <a
                href={buildGoogleMapsUrl(STORE_INFO.fullAddress)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border border-sky-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:border-sky-300 hover:bg-sky-50 sm:min-h-[44px] sm:w-auto focus-visible:outline-2 focus-visible:outline-sky-600 whitespace-nowrap"
              >
                <span>Abrir no Google Maps</span>
                <ExternalLink className="h-4 w-4 shrink-0 text-sky-700" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-sky-200/70 pt-5 text-center text-xs text-slate-600 sm:mt-16 sm:pt-6 sm:text-left">
          <p>© 2026 Duca Pet&apos;s · Pet Shop em Barreiras - BA. Todos os direitos reservados.</p>
        </div>
      </div>
    </section>
  );
}
