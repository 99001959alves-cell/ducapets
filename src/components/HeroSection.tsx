import { ArrowRight, Bone, Heart, PawPrint, ShoppingBag } from 'lucide-react';
import { buildWhatsAppUrl } from '../utils/petShop';

const HERO_BENEFITS = [
  {
    icon: ShoppingBag,
    title: 'Rações e petiscos',
    subtitle: 'Cães e gatos',
  },
  {
    icon: Bone,
    title: 'Brinquedos e lazer',
    subtitle: 'Diversão diária',
  },
  {
    icon: Heart,
    title: 'Higiene e cuidados',
    subtitle: 'Limpeza e conforto',
  },
  {
    icon: PawPrint,
    title: 'Acessórios e guias',
    subtitle: 'Passeio e descanso',
  },
] as const;

export function HeroSection() {
  return (
    <section
      id="inicio"
      className="relative flex w-full flex-col overflow-hidden bg-gradient-to-b from-[#0c4ea5] via-[#1568cc] to-[#1a7ddb] text-white"
    >
      {/* Palco principal azul com vídeo do filhote à direita */}
      <div className="relative flex min-h-[470px] w-full flex-col justify-between overflow-hidden sm:min-h-[590px] lg:min-h-[630px]">
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          disablePictureInPicture
          disableRemotePlayback
          controlsList="nodownload noplaybackrate noremoteplayback"
          poster="/assets/aistudio/filhote-animado-suave-v2-poster.jpg"
          aria-hidden="true"
          onContextMenu={(e) => e.preventDefault()}
          className="pointer-events-none absolute right-0 bottom-0 h-[72%] w-auto max-w-none select-none object-cover object-right [mask-image:linear-gradient(to_bottom,transparent_0%,black_20%),linear-gradient(to_right,transparent_10%,black_44%)] [mask-composite:intersect] [-webkit-mask-composite:source-in] sm:inset-0 sm:h-full sm:w-full sm:max-w-full sm:object-[right_58%] sm:[mask-image:none]"
        >
          <source src="/assets/aistudio/filhote-animado-suave__1__a120b1bc.webm" type="video/webm" />
          <source src="/assets/aistudio/filhote-animado-suave-v2.mp4" type="video/mp4" />
        </video>

        {/* Scrim lateral e superior suave para contraste do texto mantendo o filhote limpo */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0a4b9e]/88 via-[#0f5ec4]/42 to-transparent sm:from-[#094899]/86 sm:via-[#1164cb]/40 sm:to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#073678]/45 to-transparent"
        />

        {/* Barra superior integrada ao fundo azul */}
        <header className="relative z-20 mx-auto flex w-full max-w-7xl items-center px-4 pt-3.5 pb-1.5 sm:px-6 sm:pt-5 sm:pb-2 lg:px-8">
          <a
            href="#inicio"
            className="font-display shrink-0 whitespace-nowrap text-[11.5px] font-extrabold uppercase tracking-[0.04em] text-white sm:text-base sm:tracking-[0.06em]"
          >
            Duca Pet&apos;s
          </a>
        </header>

        {/* Bloco editorial esquerdo com ritmo idêntico à imagem de referência */}
        <div className="relative z-10 mx-auto my-auto w-full max-w-7xl px-4 py-4 sm:px-6 sm:py-8 lg:px-8 lg:py-10">
          <div className="flex max-w-[58%] flex-col items-start gap-3 sm:max-w-lg sm:gap-4.5 lg:max-w-xl lg:gap-5">
            <span className="-ml-1.5 inline-flex whitespace-nowrap rounded-full border border-white/15 bg-[#073675]/60 px-2.5 py-1 text-[9.5px] font-semibold uppercase tracking-[0.08em] text-amber-200 backdrop-blur-xs sm:-ml-2 sm:px-3.5 sm:text-[11px] sm:tracking-[0.12em]">
              Santa Luzia · Barreiras - BA
            </span>

            <h1 className="font-display text-[1.45rem] font-extrabold leading-[1.06] tracking-tight text-white sm:text-[2.75rem] lg:text-[3.4rem]">
              <span className="block">Felicidade</span>
              <span className="block">
                em <span className="text-amber-300">quatro patas</span>
              </span>
              <span className="block">— tudo para</span>
              <span className="block">o seu pet.</span>
            </h1>

            <p className="max-w-md text-[11.5px] leading-[1.45] text-sky-50/90 sm:text-[15px] lg:text-base">
              Rações, petiscos, brinquedos, higiene e acessórios escolhidos com carinho para o
              dia a dia do seu melhor amigo.
            </p>

            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="-ml-1.5 inline-flex min-h-[38px] items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-amber-300 px-4 py-2 text-[11.5px] font-bold text-slate-950 shadow-sm transition-colors duration-150 hover:bg-amber-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-200 sm:-ml-2 sm:min-h-[44px] sm:gap-2 sm:px-6 sm:text-sm"
              >
                <span>Falar no WhatsApp</span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" aria-hidden="true" />
              </a>

              <a
                href="#produtos"
                className="hidden min-h-[44px] items-center justify-center whitespace-nowrap rounded-full border border-white/45 bg-white/5 px-6 py-2 text-sm font-semibold text-white backdrop-blur-xs transition-colors duration-150 hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:inline-flex"
              >
                Ver categorias
              </a>
            </div>

            {/* Dois indicadores tipográficos alinhados à esquerda logo abaixo dos botões */}
            <div className="mt-1 flex items-start gap-5 pt-2 sm:gap-10 sm:pt-3">
              <div>
                <p className="font-display whitespace-nowrap text-[13px] font-extrabold text-white sm:text-xl lg:text-2xl">
                  Cães &amp; Gatos
                </p>
                <p className="mt-0.5 whitespace-nowrap text-[10px] leading-tight text-sky-100/80 sm:text-xs">
                  Todas as fases
                </p>
              </div>
              <div>
                <p className="font-display whitespace-nowrap text-[13px] font-extrabold text-white sm:text-xl lg:text-2xl">
                  Loja Completa
                </p>
                <p className="mt-0.5 whitespace-nowrap text-[10px] leading-tight text-sky-100/80 sm:text-xs">
                  Nutrição e lazer
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Faixa inferior clara integrada à base da hero, espelhando a barra da referência */}
      <div className="relative z-20 border-t border-sky-200/80 bg-[#edf5ff] text-slate-900">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-3 px-4 py-3.5 sm:px-6 sm:py-4 lg:grid-cols-4 lg:gap-6 lg:px-8">
          {HERO_BENEFITS.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="flex items-center gap-2.5 sm:gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-sky-200 bg-white text-[#0c4ea5] sm:h-9 sm:w-9">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-[11.5px] font-bold text-slate-900 sm:text-[13px]">
                    {item.title}
                  </p>
                  <p className="truncate text-[10.5px] text-slate-600 sm:text-xs">
                    {item.subtitle}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
