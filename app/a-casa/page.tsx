import type { Metadata } from "next";
import Image from "next/image";
import { Cta } from "@/components/ui/Cta";
import { Kicker } from "@/components/ui/Kicker";
import { SizeTag } from "@/components/ui/SizeTag";
import { SITE } from "@/lib/site";
import { buildWhatsAppLink } from "@/lib/whatsapp";

/**
 * A Casa (§3/§11 P2) · institucional "Sobre". Reúne História + Fundadora
 * (#lu-rodrigues) + Pigmentos (#pigmentos) + Espaço numa página só. Fatos
 * estabelecidos: fundação em 2002, +20 anos, pigmentos próprios sem metais
 * pesados, unidades (lib/site). ⚠️ TODO:CONFIRMAR formação internacional,
 * marcos e números específicos da trajetória da Lu Rodrigues.
 */
export const metadata: Metadata = {
  title: "A Clínica · Sobre a Lu Make Up",
  description:
    "Desde 2002, a Lu Make Up é uma clínica de micropigmentação fundada por Lu Rodrigues. Conheça a história, a fundadora, os pigmentos próprios e o espaço.",
  alternates: { canonical: "/a-casa" },
};

export default function ACasa() {
  // §8 · Person (entidade Lu Rodrigues p/ E-E-A-T e grafo de conhecimento).
  const personLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Lu Rodrigues",
    jobTitle: "Fundadora e micropigmentadora",
    description:
      "Pioneira da micropigmentação no Brasil e do estudo do Linergismo. Fundou a Lu Make Up em 2002.",
    worksFor: { "@type": "Organization", name: SITE.name, url: SITE.url },
    sameAs: [SITE.social.instagram],
  };

  return (
    <>
      {/* HERO full-bleed */}
      <div data-comment-id="a-casa.hero" data-comment-label="A Casa · Hero">
        <section aria-labelledby="acasa-heading" className="relative flex min-h-[80svh] items-end overflow-hidden bg-ink">
          <Image
            src="/images/a-casa/hero-2.webp"
            alt="Fachada da Casa Conceito, unidade São Paulo da Lu Make Up"
            fill
            sizes="100vw"
            className="object-cover"
            style={{ objectPosition: "center 58%" }}
            priority
          />
          <SizeTag size="2560 × 1440 px" className="bottom-3 right-3" />
          <div aria-hidden className="absolute inset-0 z-10 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
          <div className="relative z-10 mx-auto w-full max-w-[1280px] px-6 pb-14 lg:px-8 lg:pb-12 3xl:pb-28">
            <Kicker tone="on-ink">A Clínica · Desde 2002</Kicker>
            <h1
              id="acasa-heading"
              className="mt-3 font-display text-[1.6rem] font-light uppercase leading-[1.05] tracking-[0.07em] text-text-on-ink sm:text-[1.9rem] lg:text-[2.1rem] 3xl:text-[2.5rem]"
            >
              A Clínica
            </h1>
            <p className="mt-6 max-w-[40ch] font-display text-xl font-light leading-snug text-text-on-ink/90 lg:text-2xl">
              Mais de vinte anos refinando uma única obsessão: realçar sem revelar a técnica.
            </p>
          </div>
        </section>
      </div>

      {/* MANIFESTO / História */}
      <div data-comment-id="a-casa.historia" data-comment-label="A Casa · História">
        <section aria-labelledby="historia-heading" data-section-theme="light" className="bg-bone py-24 lg:py-32">
          <div className="mx-auto max-w-[860px] px-6 text-center lg:px-8">
            <Kicker>A Clínica</Kicker>
            <h2 id="historia-heading" className="mt-5 text-balance font-display text-[1.6rem] font-light leading-[1.18] text-text-on-bone sm:text-[2rem] sm:leading-[1.15] lg:text-[2.6rem]">
              Onde ciência, técnica e sensibilidade se encontram para revelar a beleza natural
            </h2>
            <p className="mx-auto mt-8 max-w-[62ch] text-base leading-relaxed text-text-on-bone/80 lg:text-lg">
              {SITE.boilerplate} Desde o primeiro dia, uma convicção orienta cada gesto:
              o resultado mais bonito é aquele que ninguém percebe ser feito. Não vendemos
              um procedimento. Devolvemos a quem nos procura a sensação de se reconhecer no
              espelho, com discrição e naturalidade.
            </p>
          </div>
        </section>
      </div>

      {/* FUNDADORA */}
      <div data-comment-id="a-casa.fundadora" data-comment-label="A Casa · Fundadora">
        <section id="lu-rodrigues" aria-labelledby="fundadora-heading" className="overflow-hidden bg-ink scroll-mt-20">
          <div className="mx-auto grid max-w-[1280px] lg:grid-cols-2">
            <div className="relative min-h-[460px] lg:min-h-[680px]">
              <Image
                src="/images/a-casa/fundadora.webp"
                alt="Retrato de Lu Rodrigues, fundadora da Lu Make Up"
                fill
                sizes="(min-width:1024px) 640px, 100vw"
                className="object-cover"
                style={{ objectPosition: "center 25%" }}
              />
              <SizeTag size="1400 × 1750 px" />
            </div>
            <div className="px-6 py-20 lg:px-16 lg:py-32">
              <Kicker>A Fundadora</Kicker>
              <h2 id="fundadora-heading" className="mt-5 font-display text-[2rem] font-light leading-[1.15] text-text-on-ink lg:text-[2.6rem]">
                Lu Rodrigues
              </h2>
              <div className="mt-8 space-y-6 text-base leading-relaxed text-muted lg:text-lg">
                <p>
                  Pioneira da micropigmentação no Brasil, Lu Rodrigues fundou
                  a Lu Make Up em 2002, em Treze Tílias, Santa Catarina. O que começou como
                  um estúdio no interior cresceu, ao longo de mais de duas décadas, até se
                  tornar uma referência, hoje com unidades em São Paulo, Rio de Janeiro,
                  Brasília, Manaus e Miami.
                </p>
                <p>
                  Com formação em biomedicina, farmácia e cosmetologia, é uma das pioneiras no estudo
                  do Linergismo, a leitura das linhas do rosto. Sua busca pela excelência a
                  levou a mais de cinco anos de atuação e aperfeiçoamento na Europa (Alemanha,
                  França e Suíça) e a viagens de pesquisa até a China, absorvendo o que há de
                  mais avançado em técnica e tecnologia.
                </p>
                <p>
                  Dessa trajetória nasceram um método autoral e os próprios pigmentos, livres
                  de metais pesados, pensados para um envelhecer bonito da cor. Hoje, mais do
                  que executar, Lu forma cada profissional da casa sob o mesmo rigor e a mesma
                  sensibilidade. {/* TODO:CONFIRMAR anos/instituições exatas da formação internacional. */}
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* O MÉTODO + EQUIPE */}
      <div data-comment-id="a-casa.metodo" data-comment-label="A Casa · Método">
        <section aria-labelledby="metodo-heading" className="bg-ink py-24 lg:py-32">
          <div className="mx-auto max-w-[1100px] px-6 lg:px-8">
            <div className="max-w-[640px]">
              <Kicker>O Método Lu Rodrigues</Kicker>
              <h2 id="metodo-heading" className="mt-5 font-display text-[2rem] font-light leading-[1.15] text-text-on-ink lg:text-[2.4rem]">
                A mesma excelência, sempre
              </h2>
              <p className="mt-6 max-w-[54ch] text-base leading-relaxed text-muted">
                A excelência da Lu Make Up é construída para ser consistente. Por isso, nossa
                técnica autoral é transmitida a cada profissional, preservando o mesmo padrão
                de qualidade, precisão e segurança em todos os atendimentos.
              </p>
            </div>
            <ol className="mt-14 grid gap-px overflow-hidden border border-line-subtle sm:grid-cols-3">
              {[
                { t: "Formação multidisciplinar", b: "Fisiologia da pele, química do pigmento e geometria facial: a base científica por trás de cada traço." },
                { t: "Atualização constante", b: "Presença em congressos e workshops para incorporar as tendências e tecnologias globais." },
                { t: "Biossegurança hospitalar", b: "Protocolos rigorosos de esterilização e higiene, salas privativas e material descartável." },
              ].map((p) => (
                <li key={p.t} className="bg-ink p-7 outline outline-1 outline-line-subtle">
                  <h3 className="font-display text-lg font-light text-text-on-ink">{p.t}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{p.b}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </div>

      {/* PIGMENTOS */}
      <div data-comment-id="a-casa.pigmentos" data-comment-label="A Casa · Pigmentos">
        <section id="pigmentos" aria-labelledby="pigmentos-heading" data-section-theme="light" className="overflow-hidden bg-bone scroll-mt-20">
          <div className="mx-auto grid max-w-[1280px] lg:grid-cols-2">
            <div className="order-2 px-6 py-20 lg:order-1 lg:px-16 lg:py-32">
              <Kicker>Natural Pigmento</Kicker>
              <h2 id="pigmentos-heading" className="mt-5 font-display text-[2rem] font-light leading-[1.15] text-text-on-bone lg:text-[2.6rem]">
                A cor nasce na própria casa
              </h2>
              <div className="mt-8 space-y-6 text-base leading-relaxed text-text-on-bone/80 lg:text-lg">
                <p>
                  Os pigmentos da Lu Make Up, a linha Natural Pigmento, são desenvolvidos
                  pela própria Lu Rodrigues, livres de metais pesados. Não é um detalhe
                  técnico: é o que separa um resultado que envelhece bonito de um que esmaece
                  em tons indesejados.
                </p>
                <p>
                  Cada cor é escolhida a partir do seu subtom de pele, em um estudo de
                  colorimetria que antecede qualquer agulha. O objetivo é sempre o mesmo:
                  uma cor que parece sua, nunca aplicada. {/* TODO:CONFIRMAR linha/nome dos pigmentos e certificações. */}
                </p>
              </div>
            </div>
            <div className="relative order-1 min-h-[420px] lg:order-2 lg:min-h-[620px]">
              <Image
                src="/images/a-casa/pigmentos.webp"
                alt="Detalhe do trabalho de micropigmentação · colorimetria e pigmentos próprios"
                fill
                sizes="(min-width:1024px) 640px, 100vw"
                className="object-cover"
                style={{ objectPosition: "center 40%" }}
              />
              <SizeTag size="1400 × 1750 px" />
            </div>
          </div>
        </section>
      </div>

      {/* O ESPAÇO */}
      <div data-comment-id="a-casa.espaco" data-comment-label="A Casa · Espaço">
        <section aria-labelledby="espaco-heading" className="bg-ink py-24 lg:py-32">
          <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
            <div className="max-w-[640px]">
              <Kicker>O Espaço</Kicker>
              <h2 id="espaco-heading" className="mt-5 font-display text-[2rem] font-light leading-[1.15] text-text-on-ink lg:text-[2.4rem]">
                Clínicas pensadas para o seu conforto
              </h2>
              <p className="mt-6 max-w-[54ch] text-base leading-relaxed text-muted">
                Na tradicional Avenida Nove de Julho, a Casa Conceito reúne mais de dez salas
                privativas, um centro cirúrgico com tecnologia de ponta e a atmosfera de quem
                trata cada atendimento como um ritual. Abaixo, os nossos espaços.
              </p>
            </div>
            <div className="mt-14 space-y-4 lg:space-y-6">
              {/* Ambiente 1 = a lounge do jardim de inverno (foto LANDSCAPE): exibida
                  em banner panorâmico p/ mostrar o espaço inteiro (sofá + muro verde +
                  pergolado), não só a faixa de samambaia que um tile retrato recortava. */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone/10 lg:aspect-[16/9]">
                <Image
                  src="/images/a-casa/espaco-1.webp"
                  alt="Clínicas Lu Make Up · ambiente 1"
                  fill
                  sizes="(min-width:1024px) 1200px, 100vw"
                  className="object-cover"
                  style={{ objectPosition: "center 62%" }}
                />
                <SizeTag size="1600 × 1200 px" />
              </div>
              {/* Ambientes 2–6 (retrato) */}
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 lg:gap-6">
                {[2, 3, 4, 5, 6].map((n) => (
                  <div key={n} className="relative aspect-[3/4] overflow-hidden bg-stone/10">
                    <Image
                      src={`/images/a-casa/espaco-${n}.webp`}
                      alt={`Clínicas Lu Make Up · ambiente ${n}`}
                      fill
                      sizes="(min-width:1024px) 220px, 50vw"
                      className="object-cover"
                    />
                    <SizeTag size="900 × 1200 px" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* CTA */}
      <div data-comment-id="a-casa.cta" data-comment-label="A Casa · CTA">
        <section data-section-theme="light" className="bg-bone py-24 text-center lg:py-32">
          <div className="mx-auto max-w-[680px] px-6 lg:px-8">
            <h2 className="font-display text-[1.9rem] font-light leading-[1.15] text-text-on-bone lg:text-[2.4rem]">
              Conheça a clínica de perto
            </h2>
            <p className="mx-auto mt-5 max-w-[46ch] text-sm leading-relaxed text-text-on-bone/75">
              Agende uma avaliação personalizada e descubra o que a técnica da Lu Make Up
              pode fazer pelo seu traço.
            </p>
            <div className="mt-9 flex justify-center">
              <Cta href={buildWhatsAppLink()} external variant="solid" tone="on-bone">
                Falar com a clínica
              </Cta>
            </div>
          </div>
        </section>
      </div>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }} />
    </>
  );
}
