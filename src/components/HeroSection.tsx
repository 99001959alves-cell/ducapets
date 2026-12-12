export function HeroSection() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-white py-3 text-[#ffffff] sm:py-5 lg:py-6"
    >
      <div className="mx-auto flex max-w-7xl justify-center px-3 sm:px-6 lg:px-8">
        <video
          autoPlay
          loop
          muted
          playsInline
          controls
          preload="auto"
          poster="/assets/aistudio/hero-video-2-poster.jpg"
          aria-label="Vídeo principal"
          className="aspect-[9/16] w-full max-w-[420px] rounded-2xl border border-sky-100 bg-slate-950 object-cover shadow-sm sm:h-[74vh] sm:max-h-[680px] sm:w-auto sm:max-w-full"
        >
          <source src="/assets/aistudio/hero-video-2.webm" type="video/webm" />
          <source src="/assets/aistudio/hero-video-2.mp4" type="video/mp4" />
          <source src="/assets/aistudio/IMG_8069_4a4c3cb9.MOV" type="video/quicktime" />
        </video>
      </div>
    </section>
  );
}
