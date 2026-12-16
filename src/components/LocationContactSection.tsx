import { ExternalLink, MapPin } from 'lucide-react';
import { STORE_INFO, buildGoogleMapsUrl } from '../utils/petShop';

export function LocationContactSection() {
  return (
    <section
      id="contato"
      className="flex-1 border-[#4851d2] bg-white pt-6 pb-6 sm:pt-10 sm:pb-8 lg:pt-12 lg:pb-10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-xl">
          <p className="text-[11px] font-medium text-sky-700">Localização e contato</p>
          <h2 className="mt-1 text-balance text-[17px] font-bold tracking-tight text-slate-900 sm:text-xl lg:text-2xl">
            Venha nos visitar!
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:mt-1.5 sm:text-sm">
            Estamos prontos para receber você e ajudar no que o seu pet precisa em Barreiras - BA.
          </p>
        </div>

        <div className="mt-3.5 rounded-xl border border-sky-100 bg-sky-50/45 p-3.5 shadow-xs sm:mt-5 sm:p-5">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between lg:gap-6">
            <div className="flex items-start gap-3">
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-sky-100 bg-white text-sky-700 sm:h-9 sm:w-9">
                <MapPin className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-sm font-bold text-slate-900">Endereço da loja</h3>
                <p className="mt-0.5 text-[11.5px] leading-relaxed text-slate-700 sm:mt-1 sm:text-xs">
                  {STORE_INFO.fullAddress}
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-2 sm:flex-row lg:shrink-0">
              <a
                href={buildGoogleMapsUrl(STORE_INFO.fullAddress)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[38px] w-full items-center justify-center gap-2 rounded-xl border border-sky-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 transition-colors hover:border-sky-300 hover:bg-sky-50 sm:w-auto sm:text-[13px] focus-visible:outline-2 focus-visible:outline-sky-600 whitespace-nowrap"
              >
                <span>Abrir no Google Maps</span>
                <ExternalLink className="h-3.5 w-3.5 shrink-0 text-sky-700" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-6 border-t border-sky-200/70 pt-4 text-center text-[11px] text-slate-500 sm:mt-10 sm:pt-5 sm:text-left sm:text-xs">
          <p>© 2026 Duca Pet&apos;s · Pet Shop em Barreiras - BA. Todos os direitos reservados.</p>
        </div>
      </div>
    </section>
  );
}
