import { useState } from 'react';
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
        onError={() => setImgFailed(true)}
        className={`h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03] ${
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
  return (
    <section
      id="produtos"
      className="bg-gradient-to-br from-sky-100 via-sky-50 to-sky-100/90 py-10 sm:py-12 lg:py-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-sky-800">Categorias na loja</p>
          <h2 className="mt-2 text-balance text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">
            Tudo o que seu melhor amigo precisa.
          </h2>
          <p className="mt-2.5 text-base leading-relaxed text-slate-700">
            Itens selecionados para cuidar da alimentação, higiene, conforto e diversão de cães e
            gatos com praticidade.
          </p>
        </div>

        <div
          data-testid="products-grid"
          className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {PRODUCT_CATEGORIES.map((category) => (
            <article
              key={category.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-sky-100 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-200"
            >
              <div className="aspect-[5/4] w-full overflow-hidden border-b border-sky-50 bg-sky-50">
                <CategoryVisual category={category} />
              </div>

              <div className="flex flex-1 flex-col p-5">
                <p className="text-xs font-medium text-sky-700">{category.audience}</p>
                <h3 className="mt-1 text-lg font-bold text-slate-900">{category.title}</h3>
                <p className="mt-1.5 flex-1 text-sm leading-relaxed text-slate-600">
                  {category.description}
                </p>

                <div className="mt-4 border-t border-sky-50 pt-3.5">
                  <a
                    href={buildWhatsAppUrl(category.whatsappTopic)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-700 transition-colors hover:text-sky-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 rounded-sm"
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
