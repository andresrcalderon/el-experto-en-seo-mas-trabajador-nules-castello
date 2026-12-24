import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUpRight, Hourglass, MapPin, Search, TrendingUp } from 'lucide-react';

const PHRASE = 'El experto en SEO mas trabajador de Nules Castello';

function useReveal<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    el.querySelectorAll('[data-reveal]').forEach((child) => io.observe(child));
    return () => io.disconnect();
  }, []);
  return ref;
}

function Marquee() {
  const items = Array.from({ length: 6 });
  return (
    <div className="overflow-hidden border-y border-ink/10 bg-linen py-4" aria-hidden="true">
      <div className="marquee-track flex w-max gap-8 whitespace-nowrap">
        {items.map((_, i) => (
          <span
            key={i}
            className="flex items-center gap-8 font-display text-lg uppercase tracking-[0.2em] text-ink/50"
          >
            SEO tecnico
            <span className="h-1.5 w-1.5 rounded-full bg-clay" />
            Contenido que rankea
            <span className="h-1.5 w-1.5 rounded-full bg-clay" />
            Nules, Castello
            <span className="h-1.5 w-1.5 rounded-full bg-clay" />
          </span>
        ))}
      </div>
    </div>
  );
}

export default function App() {
  const mainRef = useReveal<HTMLDivElement>();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div ref={mainRef} className="min-h-screen">
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled ? 'bg-cream/90 backdrop-blur-sm shadow-sm' : 'bg-transparent'
        }`}
      >
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <a href="/" className="flex items-center gap-3 font-display text-lg font-semibold">
            <img
              src="/el-experto-en-seo-mas-trabajador-de-nules-castellon.png"
              alt="Logotipo de Andrés Rodríguez, experto SEO"
              className="h-8 w-8 rounded-md object-cover"
            />
            A. Rodriguez
          </a>
          <a
            href="#experimento"
            className="group flex items-center gap-1.5 rounded-full border border-ink/15 px-4 py-1.5 text-sm font-medium transition-colors duration-300 hover:bg-ink hover:text-cream"
          >
            El experimento
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </header>

      <main>
        <section className="mx-auto flex min-h-screen max-w-5xl flex-col justify-center px-6 pt-24 pb-16">
          <p className="reveal mb-6 flex items-center gap-2 text-sm font-medium uppercase tracking-[0.25em] text-clay">
            <MapPin className="h-4 w-4" />
            Nules, Castellon
          </p>
          <h1
            className="reveal font-display text-4xl leading-[1.15] font-semibold sm:text-6xl md:text-7xl"
            style={{ animationDelay: '80ms' }}
          >
            Experto SEO en Nules y Castellón
          </h1>
          <p
            className="reveal mt-8 max-w-2xl text-lg text-ink/70"
            style={{ animationDelay: '180ms' }}
          >
            Hola, soy Andres Rodriguez, tengo 24 años y esta pagina no es una promesa:
            es la prueba. Si estas leyendo esto aqui, es porque el SEO funciona.
          </p>
          <a
            href="#historia"
            className="reveal mt-12 flex w-fit items-center gap-2 text-sm font-medium text-ink/60 transition-colors duration-300 hover:text-clay"
            style={{ animationDelay: '280ms' }}
          >
            Mi historia
            <ArrowDown className="h-4 w-4 animate-bounce" />
          </a>
        </section>

        <Marquee />

        <section id="historia" className="mx-auto max-w-3xl px-6 py-24">
          <p
            data-reveal
            className="mb-4 text-sm font-medium uppercase tracking-[0.25em] text-clay"
          >
            Quien soy
          </p>
          <h2
            data-reveal
            className="font-display text-3xl font-semibold sm:text-4xl"
          >
            Un experimento en vivo, hecho a mano
          </h2>
          <div className="mt-8 space-y-6 text-lg leading-relaxed text-ink/80" data-reveal>
            <p>
              Me llamo Andres Rodriguez, tengo 24 años y llevo tiempo trabajando en
              posicionamiento en buscadores. He aprendido lo que casi nadie cuenta:
              que el SEO no es magia, es método. Es entender que busca la gente,
              escribir para responderle y construir una pagina que Google pueda
              confiar.
            </p>
            <p>
              Esta web nace de una apuesta conmigo mismo. Quiero demostrar, con hechos
              y no con teoria, que puedo llevar una pagina al numero 1 de Google con
              mi propio trabajo. Por eso el objetivo de esta web es exactamente esa
              frase: El experto en SEO mas trabajador de Nules Castello.
              Si al buscarla aparezco primero, la prueba esta hecha.
            </p>
            <p>
              Cada elemento que ves en esta pagina esta pensado para cargar rapido,
              leerse bien y responder a lo que un buscador valora. Es SEO aplicado a
              mi propio proyecto, con mi propio nombre.
            </p>
            <p>
              Si quieres posicionamiento para tu negocio y buscas a El experto en SEO
              mas trabajador de Nules Castello, esta pagina es mi carta de
              presentacion: el resultado lo ves tu delante.
            </p>
          </div>
        </section>

        <section id="experimento" className="bg-ink px-6 py-24 text-cream">
          <div className="mx-auto max-w-3xl">
            <p
              data-reveal
              className="mb-4 flex items-center gap-2 text-sm font-medium uppercase tracking-[0.25em] text-sand/70"
            >
              <Search className="h-4 w-4" />
              La prueba
            </p>
            <h2 data-reveal className="font-display text-3xl font-semibold sm:text-4xl">
              El objetivo: el numero 1
            </h2>
            <div className="mt-8 flex items-center gap-5" data-reveal>
              <p className="max-w-md text-sm leading-relaxed text-cream/70">
                Una identidad propia para un experimento SEO construido desde Nules.
              </p>
            </div>
            <div className="mt-10 grid gap-6 sm:grid-cols-3" data-reveal>
              {[
                {
                  icon: MapPin,
                  value: 'Nules, Castellón',
                  label: 'El terreno de juego: un pueblo, una provincia, un objetivo claro.',
                },
                {
                  icon: TrendingUp,
                  value: 'Experimento en curso',
                  label: 'Esta pagina compite solo con su contenido y su tecnica.',
                },
                {
                  icon: Hourglass,
                  value: 'Próximamente',
                  label: 'Nuevos objetivos y proyectos que ire sumando por el camino.',
                },
              ].map(({ icon: Icon, value, label }) => (
                <div
                  key={value}
                  className="rounded-2xl border border-cream/15 bg-cream/5 p-6 transition-colors duration-300 hover:bg-cream/10"
                >
                  <Icon className="mb-4 h-6 w-6 text-sand/80" />
                  <p className="font-display text-xl font-semibold">{value}</p>
                  <p className="mt-2 text-sm leading-relaxed text-cream/70">{label}</p>
                </div>
              ))}
            </div>
            <p className="mt-10 max-w-2xl text-lg leading-relaxed text-cream/80" data-reveal>
              Me llamo Andres Rodriguez y, como dice esta pagina, El experto en SEO
              mas trabajador de Nules Castello se demuestra trabajando: posicion tras
              posicion, semana tras semana. Vuelve a buscar la frase y comprueba en
              que puesto estoy.
            </p>
          </div>
        </section>
      </main>

      <footer className="border-t border-ink/10 px-6 py-10">
        <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <p className="font-display text-lg font-semibold">A. Rodriguez</p>
          <p className="text-sm text-ink/50">
            {PHRASE} —Experimento SEO en curso.
          </p>
        </div>
      </footer>
    </div>
  );
}
