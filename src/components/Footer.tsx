import { STORE_INFO } from '../utils/petShop';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-sky-100 bg-white py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div>
          <p className="font-display text-lg font-bold tracking-tight text-slate-900">
            {STORE_INFO.name}
          </p>
          <p className="mt-1.5 text-sm text-slate-600">{STORE_INFO.fullAddress}</p>
        </div>

        <div className="mt-6 border-t border-sky-100 pt-5 text-xs text-slate-500">
          <p>
            © {year} {STORE_INFO.name} · Pet Shop em Barreiras - BA. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
