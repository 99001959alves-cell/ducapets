export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-sky-100 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-center px-4 sm:px-6 lg:px-8">
        <a
          href="#inicio"
          className="flex shrink-0 items-center justify-center rounded-md text-xl font-bold tracking-tight text-slate-900 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-600"
        >
          <span>Duca Pet&apos;s</span>
        </a>
      </div>
    </header>
  );
}
