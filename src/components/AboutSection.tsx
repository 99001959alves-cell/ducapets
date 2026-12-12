import { useState } from 'react';
import { Heart } from 'lucide-react';

export function AboutSection() {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section id="sobre" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="order-2 lg:order-1 lg:col-span-6">
            <div className="relative h-full min-h-[280px] overflow-hidden rounded-2xl border border-sky-100 bg-sky-50 sm:min-h-[360px]">
              {!imgFailed ? (
                <img
                  src="/src/assets/images/about_pet_care_1797087669451.jpg"
                  alt="Atendente cuidando e escovando um cachorro com carinho em um ambiente claro e acolhedor"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="h-full w-full object-cover object-center"
                />
              ) : (
                <div className="flex h-full min-h-[320px] flex-col items-center justify-center gap-3 bg-sky-50 p-8 text-center">
                  <Heart className="h-10 w-10 text-sky-600" aria-hidden="true" />
                  <p className="text-sm font-medium text-slate-700">
                    Carinho e atenção em cada atendimento
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className="order-1 flex flex-col justify-center lg:order-2 lg:col-span-6">
            <p className="text-sm font-medium text-sky-700">
              Sobre nós · Duca Pet&apos;s
            </p>

            <h2 className="mt-3 text-balance text-2xl font-bold leading-snug tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">
              Muito mais que uma loja, um lugar feito para quem ama os animais.
            </h2>

            <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
              Sabemos que seu pet não é apenas um animal de estimação. Ele faz parte da família! Por
              isso, o Duca Pet&apos;s é o lugar para encontrar produtos e cuidados que fazem a diferença na
              rotina de quem ama seus companheiros de quatro patas.
            </p>

            <div className="mt-8 border-t border-sky-100 pt-7">
              <div>
                <h3 className="text-base font-semibold text-slate-900">
                  Respeito ao ritmo de cada pet
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  Atenção individual para entender o porte, os hábitos e as necessidades do seu amigo.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
