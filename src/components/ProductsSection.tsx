import { PointerEvent, useRef, useState } from 'react';
import { ArrowUpRight, PawPrint } from 'lucide-react';
import {
  PRODUCT_CATEGORIES,
  ProductCategory,
  buildWhatsAppUrl,
} from '../utils/petShop';

function CategoryVisual({ category }: { category: ProductCategory }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (category.imagePath && !imgFailed) {
    return (
      <img
        src={category.imagePath}
        alt={category.imageAlt || category.title}
        referrerPolicy="no-referrer"
        draggable={false}
        onError={() => setImgFailed(true)}
        className={`h-full w-full select-none object-cover transition-transform duration-300 group-hover:scale-[1.03] ${
          category.imagePosition || 'object-center'
        }`}
      />
    );
  }

  if (category.visualVariant === 'accessories') {
    return (
      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-sky-50 via-white to-sky-100 p-6">
        <svg
          aria-hidden="true"
          viewBox="0 0 240 160"
          className="h-full max-h-36 w-auto text-sky-700"
          fill="none"
        >
          <rect x="28" y="32" width="184" height="96" rx="18" className="fill-white stroke-sky-200" strokeWidth="1.5" />
          <path
            d="M72 88c0-20 16-34 38-34h20c22 0 38 14 38 34 0 11-8 19-20 19H92c-12 0-20-8-20-19Z"
            className="fill-sky-100 stroke-sky-600"
            strokeWidth="2"
          />
          <circle cx="120" cy="54" r="10" className="fill-white stroke-sky-600" strokeWidth="2" />
          <path d="M120 44v-8" className="stroke-sky-600" strokeWidth="2" strokeLinecap="round" />
          <path
            d="M84 114c22 10 50 10 72 0"
            className="stroke-sky-400"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="106" cy="82" r="3" className="fill-sky-600" />
          <circle cx="134" cy="82" r="3" className="fill-sky-600" />
          <path d="M115 90c3 3 7 3 10 0" className="stroke-sky-600" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </div>
    );
  }

  if (category.visualVariant === 'dogs-cats') {
    return (
      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-sky-100 via-sky-50 to-white p-6">
        <svg
          aria-hidden="true"
          viewBox="0 0 240 160"
          className="h-full max-h-36 w-auto text-sky-700"
          fill="none"
        >
          <circle cx="90" cy="82" r="40" className="fill-white stroke-sky-200" strokeWidth="1.5" />
          <circle cx="152" cy="82" r="40" className="fill-white stroke-sky-200" strokeWidth="1.5" />
          <path
            d="M73 74c0-10 7-17 17-17s17 7 17 17v14c0 9-7 16-17 16s-17-7-17-16V74Z"
            className="fill-sky-100 stroke-sky-600"
            strokeWidth="2"
          />
          <path d="M74 64l-6 14M106 64l6 14" className="stroke-sky-600" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="84" cy="79" r="2.2" className="fill-sky-700" />
          <circle cx="96" cy="79" r="2.2" className="fill-sky-700" />
          <path
            d="M136 70l6-12 10 7 10-7 6 12v18c0 9-7 16-16 16s-16-7-16-16V70Z"
            className="fill-sky-50 stroke-sky-600"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <circle cx="146" cy="80" r="2.2" className="fill-sky-700" />
          <circle cx="158" cy="80" r="2.2" className="fill-sky-700" />
        </svg>
      </div>
    );
  }

  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-sky-50 p-6 text-center">
      <PawPrint className="h-8 w-8 text-sky-600" aria-hidden="true" />
      <span className="text-sm font-medium text-slate-700">{category.title}</span>
    </div>
  );
}

export function ProductsSection() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const dragStateRef = useRef({
    active: false,
    startX: 0,
    startScrollLeft: 0,
    moved: false,
  });
  const [isDragging, setIsDragging] = useState(false);

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    const container = scrollContainerRef.current;
    if (!container) return;
    dragStateRef.current = {
      active: true,
      startX: e.clientX,
      startScrollLeft: container.scrollLeft,
      moved: false,
    };
    setIsDragging(true);
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const state = dragStateRef.current;
    if (!state.active || e.pointerType !== 'mouse') return;
    const container = scrollContainerRef.current;
    if (!container) return;

    const deltaX = e.clientX - state.startX;
    if (Math.abs(deltaX) > 6) {
      state.moved = true;
    }
    container.scrollLeft = state.startScrollLeft - deltaX;
  };

  const stopDragging = () => {
    if (!dragStateRef.current.active) return;
    dragStateRef.current.active = false;
    setIsDragging(false);
    window.setTimeout(() => {
      dragStateRef.current.moved = false;
    }, 0);
  };

  return (
    <section
      id="produtos"
      className="overflow-x-clip bg-gradient-to-br from-sky-100 via-sky-50 to-sky-100/90 py-8 sm:py-12 lg:py-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-sky-800 sm:text-sm">Categorias na loja</p>
          <h2 className="mt-1.5 text-balance text-2xl font-bold tracking-tight text-slate-900 sm:mt-2 sm:text-3xl lg:text-4xl">
            Tudo o que seu melhor amigo precisa.
          </h2>
          <p className="mt-2 text-[15px] leading-relaxed text-slate-700 sm:mt-2.5 sm:text-base">
            Itens selecionados para cuidar da alimentação, higiene, conforto e diversão de cães e
            gatos com praticidade.
          </p>
        </div>

        <div
          ref={scrollContainerRef}
          data-testid="products-grid"
          aria-label="Lista de categorias com rolagem horizontal"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={stopDragging}
          onPointerCancel={stopDragging}
          onPointerLeave={stopDragging}
          onClickCapture={(e) => {
            if (dragStateRef.current.moved) {
              e.preventDefault();
              e.stopPropagation();
            }
          }}
          className={`no-scrollbar -mx-4 mt-5 flex touch-pan-x select-none gap-4 overflow-x-auto px-4 pb-1 sm:mx-0 sm:mt-6 sm:gap-5 sm:px-0 ${
            isDragging ? 'cursor-grabbing' : 'cursor-grab'
          }`}
        >
          {PRODUCT_CATEGORIES.map((category) => (
            <article
              key={category.id}
              className="group flex w-[78vw] max-w-[300px] shrink-0 flex-col overflow-hidden rounded-2xl border border-sky-100 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-200 sm:w-[320px] sm:max-w-none lg:w-[340px]"
            >
              <div className="aspect-[16/11] w-full overflow-hidden border-b border-sky-50 bg-sky-50 sm:aspect-[5/4]">
                <CategoryVisual category={category} />
              </div>

              <div className="flex flex-1 flex-col p-4 sm:p-5">
                <p className="text-xs font-medium text-sky-700">{category.audience}</p>
                <h3 className="mt-1 text-base font-bold text-slate-900 sm:text-lg">
                  {category.title}
                </h3>
                <p className="mt-1.5 flex-1 text-sm leading-relaxed text-slate-600">
                  {category.description}
                </p>

                <div className="mt-3.5 border-t border-sky-50 pt-2.5 sm:mt-4 sm:pt-3">
                  <a
                    href={buildWhatsAppUrl(category.whatsappTopic)}
                    target="_blank"
                    rel="noopener noreferrer"
                    draggable={false}
                    className="inline-flex min-h-[44px] w-full items-center justify-between gap-1.5 rounded-lg bg-sky-50/70 px-3.5 text-sm font-semibold text-sky-800 transition-colors hover:bg-sky-100/80 hover:text-sky-900 sm:min-h-0 sm:w-auto sm:justify-start sm:bg-transparent sm:px-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
                  >
                    <span>Consultar disponibilidade</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
