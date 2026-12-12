import { ExternalLink, MapPin } from 'lucide-react';
import { STORE_INFO, buildGoogleMapsUrl } from '../utils/petShop';

export function LocationContactSection() {
  return (
    <section
      id="contato"
      className="flex-1 border-[#4851d2] bg-gradient-to-br from-sky-100 via-sky-50 to-sky-100/90 pt-14 pb-10 sm:pt-16 sm:pb-12 lg:pt-20 lg:pb-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-sky-800">Localização e contato</p>
          <h2 className="mt-2 text-balance text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">
            Venha nos visitar!
          </h2>
          <p className="mt-2.5 text-base leading-relaxed text-slate-700">
            Estamos prontos para receber você e ajudar no que o seu pet precisa em Barreiras - BA.
          </p>
        </div>

        <div className="mt-8 rounded-2xl border border-sky-200/80 bg-white p-6 shadow-xs sm:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-start gap-3.5">
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-sky-100 bg-white text-sky-700">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-base font-bold text-slate-900">Endereço da loja</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-700 sm:text-base">
                  {STORE_INFO.fullAddress}
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-2.5 sm:flex-row lg:shrink-0">
              <a
                href={buildGoogleMapsUrl(STORE_INFO.fullAddress)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-sky-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:border-sky-300 hover:bg-sky-50 focus-visible:outline-2 focus-visible:outline-sky-600 whitespace-nowrap"
              >
                <span>Abrir no Google Maps</span>
                <ExternalLink className="h-4 w-4 shrink-0 text-sky-700" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-sky-200/70 pt-6 text-xs text-slate-600 sm:mt-16">
          <p>© 2026 Duca Pet&apos;s · Pet Shop em Barreiras - BA. Todos os direitos reservados.</p>
        </div>
      </div>
    </section>
  );
}
