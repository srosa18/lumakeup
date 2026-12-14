"use client";

import { useEffect, useRef, useState } from "react";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { buildWhatsAppLink } from "@/lib/whatsapp";

/**
 * S3 · "A arte da beleza discreta" — seção scroll-pinned com parallax (réplica do
 * Figma node 53:121 + interação descrita pelo cliente).
 *
 * Animação (controlada pelo scroll, via GSAP ScrollTrigger pin/scrub):
 *  Fase 1 — revelação: o headline + botão surgem (blur→foco + fade) no fundo preto.
 *  Fase 2 — parallax: as 5 imagens sobem de baixo p/ cima, ESCALONADAS, passando
 *           por trás do headline, até saírem pelo topo.
 *  Fase 3 — solta o pin e o bloco sobe, puxando a próxima seção.
 *
 * Fallback (prefers-reduced-motion): colagem estática (sem pin/scroll), sem CLS.
 * Posições/imagens do Figma (export do cliente). ⚠️ posições a afinar.
 */
type Piece = {
  src: string;
  alt: string;
  left: string;
  /** posição esquerda no MOBILE (peças maiores; evita corte na borda direita) */
  leftM: string;
  top: string;
  width: string;
  ratio: string;
  size: string;
};

// Fotos reais do cliente (originais preservados em beleza-discreta/novas/).
// leftM: no mobile as peças crescem ~80% (--img-scale 1.8), então cada uma tem
// posição própria p/ caber na tela (largura_mobile = width × 1.8 ≤ 100 − leftM).
const COLLAGE: Piece[] = [
  { src: "/images/beleza-discreta/sorriso-2.webp", alt: "Retrato masculino em luz suave, pele natural", left: "4.5%", leftM: "4%", top: "3%", width: "27.6%", ratio: "249 / 380", size: "1000 × 1526 px" },
  { src: "/images/beleza-discreta/mao-rosto-2.webp", alt: "Retrato de mulher jovem com a mão no rosto", left: "64%", leftM: "55%", top: "6%", width: "23%", ratio: "201 / 362", size: "900 × 1621 px" },
  { src: "/images/beleza-discreta/madura-2.webp", alt: "Retrato de mulher, olhar sereno", left: "33%", leftM: "22%", top: "43%", width: "31%", ratio: "312 / 444", size: "1000 × 1423 px" },
  { src: "/images/beleza-discreta/loira-2.webp", alt: "Retrato de mulher madura sorrindo, cabelos grisalhos, pele natural", left: "72%", leftM: "42%", top: "38%", width: "31%", ratio: "312 / 444", size: "1000 × 1423 px" },
  { src: "/images/beleza-discreta/sobrancelha-2.webp", alt: "Retrato de mulher jovem, cabelos longos, pele natural", left: "3%", leftM: "3%", top: "80%", width: "30%", ratio: "312 / 444", size: "1000 × 1423 px" },
];

// Animação por imagem na linha do tempo (0..1): início + duração (= velocidade).
// Cada imagem percorre a tela inteira (de baixo da viewport até acima dela).
// Inícios espalhados + durações variadas = parallax real (não sobem em bloco).
const IMG_ANIM = [
  { start: 0.06, dur: 0.28 }, // sorriso — entra primeiro
  { start: 0.18, dur: 0.24 }, // mao-rosto — rápida
  { start: 0.32, dur: 0.34 }, // madura — lenta (fundo)
  { start: 0.44, dur: 0.24 }, // loira — rápida
  { start: 0.54, dur: 0.3 }, // sobrancelha — última, média
];

// MOBILE: seção é mais curta (280vh) e o Be Bold cobre ~0.81 do timeline. Então as
// imagens precisam TERMINAR todas ANTES disso (até ~0.70), p/ a sequência ficar
// limpa: sobem todas → texto sai (0.74) → Be Bold entra. (Sem sobrepor as imagens.)
const IMG_ANIM_MOBILE = [
  { start: 0.03, dur: 0.24 }, // termina 0.27
  { start: 0.15, dur: 0.22 }, // 0.37
  { start: 0.27, dur: 0.26 }, // 0.53
  { start: 0.39, dur: 0.21 }, // 0.60
  { start: 0.47, dur: 0.23 }, // 0.70 — última fecha aqui
];

export function BelezaDiscreta() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const textRef = useRef<HTMLDivElement | null>(null);
  const titleRef = useRef<HTMLHeadingElement | null>(null);
  const btnRef = useRef<HTMLAnchorElement | null>(null);
  const imgRefs = useRef<Array<HTMLDivElement | null>>([]);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    setAnimate(true);

    let cancelled = false;
    let ctx: { revert: () => void } | undefined;
    (async () => {
      const gsapMod = await import("gsap");
      const stMod = await import("gsap/ScrollTrigger");
      if (cancelled) return;
      const gsap = gsapMod.gsap ?? gsapMod.default;
      const ScrollTrigger = stMod.ScrollTrigger ?? stMod.default;
      gsap.registerPlugin(ScrollTrigger);

      ctx = gsap.context(() => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom bottom",
            scrub: 1,
          },
        });
        // Fase 1 — revelação ANTECIPADA: gatilho próprio que começa enquanto a
        // seção ainda está ENTRANDO (top em 85% da viewport), para o headline já
        // aparecer logo que o carrossel sai — sem gap preto. Título com blur→foco;
        // botão só com fade (sem `filter`, para o backdrop-blur dele funcionar).
        const tlReveal = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 88%",
            end: "top top",
            scrub: 1,
          },
        });
        tlReveal.fromTo(
          titleRef.current,
          { opacity: 0, filter: "blur(14px)" },
          { opacity: 1, filter: "blur(0px)", ease: "none" },
          0
        );
        tlReveal.fromTo(
          btnRef.current,
          { opacity: 0 },
          { opacity: 1, ease: "none" },
          0.15
        );
        // Fase 2 — imagens subindo: percurso COMPLETO (abaixo da viewport → acima),
        // com inícios e velocidades variados (parallax real). Todas saem até ~0.70.
        // Mobile usa timing próprio (imagens fecham até ~0.70, antes do Be Bold cobrir).
        const isMobile = window.matchMedia("(max-width: 767px)").matches;
        const IMG = isMobile ? IMG_ANIM_MOBILE : IMG_ANIM;
        const exitAt = isMobile ? 0.74 : 0.72;
        imgRefs.current.forEach((el, i) => {
          if (!el) return;
          const a = IMG[i];
          tl.fromTo(
            el,
            { y: 0 },
            {
              y: () => -(window.innerHeight + el.offsetHeight + 60),
              duration: a.dur,
              ease: "none",
            },
            a.start
          );
        });
        // Fase 3 — o headline SOBE em sincronia com a entrada da Be Bold (que é
        // puxada pra cima via -mt-[100vh] e começa a aparecer ~0.71). Começando a
        // subida em 0.70 com ease linear, a Be Bold parece EMPURRAR o título pra
        // cima (em vez de cobri-lo parado). Percurso longo p/ casar com o scroll.
        // Sobe LENTO no começo (movimento gentil aprovado) e ACELERA no fim
        // (power1.in) p/ o título sair completamente antes da Be Bold cobrir —
        // assim a Be Bold não encavala em cima do título "Beleza Discreta".
        tl.to(textRef.current, { yPercent: -40, duration: 0.3, ease: "power1.in" }, exitAt);

        ScrollTrigger.refresh();
      }, sectionRef);
    })();

    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="beleza-discreta-titulo"
      // MOBILE mais RÁPIDO: seção bem mais curta (280vh) → comprime o scrub e tudo
      // acontece com menos scroll (texto/imagens aparecem antes, saída antes).
      // Desktop intacto (md:h-[450vh], ritmo aprovado).
      className={`relative bg-black ${animate ? "h-[280vh] md:h-[450vh]" : "py-16 lg:py-24"}`}
    >
      <div className={animate ? "sticky top-0 h-screen overflow-hidden" : ""}>
        {/* --img-scale: imagens +40% no mobile (ocupam mais o preto, mais destaque);
            1.0 no desktop (md+), sem alterar o aprovado. */}
        <div
          // Telas grandes: o container cresce (1100→1540, +40%) → as imagens (que são
          // % dele) e as posições do parallax escalam juntas. clamp com 75vw mantém o
          // 13" (≤1440) em 1100 (intacto) e cappa em 1540 no 2560/4K.
          className={`relative mx-auto w-full max-w-[clamp(1100px,75vw,1540px)] [--img-scale:1.8] md:[--img-scale:1.2] ${animate ? "h-full" : "aspect-[1150/1007]"}`}
        >
          {COLLAGE.map((p, i) => (
            <div
              key={p.src}
              ref={(el) => {
                imgRefs.current[i] = el;
              }}
              className="absolute left-[var(--pl-m)] will-change-transform md:left-[var(--pl-d)]"
              style={{
                "--pl-m": p.leftM,
                "--pl-d": p.left,
                top: animate ? "100%" : p.top,
                width: `calc(${p.width} * var(--img-scale, 1))`,
              } as React.CSSProperties}
            >
              <ImageSlot src={p.src} alt={p.alt} art={p.alt} ratio={p.ratio} tone="ink" sizes="(min-width:1024px) 320px, 30vw" size={p.size} />
            </div>
          ))}

          {/* Headline + CTA — repouso um pouco ACIMA do centro (pt-[40vh]) p/ o
              título aparecer mais cedo na entrada (menos preto entre carrossel e
              esta dobra). ⚠️ Acoplado à saída: como repousa mais alto, a fase 3
              usa yPercent menor (-40) p/ não "correr na frente" da Be Bold. */}
          <div
            ref={textRef}
            className="absolute inset-0 z-20 flex flex-col items-center justify-start px-6 pt-[40vh] text-center"
          >
            <h2
              ref={titleRef}
              id="beleza-discreta-titulo"
              className="text-2xl font-light uppercase leading-[1.35] tracking-[0.22em] text-white sm:text-3xl lg:text-[2.4rem]"
              style={animate ? { opacity: 0, filter: "blur(14px)" } : undefined}
            >
              A arte da
              <br />
              beleza discreta
            </h2>
            <a
              ref={btnRef}
              href={buildWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 whitespace-nowrap border border-white/45 bg-black/20 px-4 py-2 text-[0.6rem] uppercase tracking-[0.16em] text-white backdrop-blur-md transition-colors hover:border-white hover:bg-black/40 sm:text-[0.68rem]"
              style={animate ? { opacity: 0 } : undefined}
            >
              Agendar avaliação
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
