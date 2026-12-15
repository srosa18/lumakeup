import type { NextConfig } from "next";
import diario from "./lib/diario-posts.json";

/**
 * Redirects 301 (§8) — preserva o SEO do site atual (WordPress) ao migrar:
 * URLs antigas de serviço/páginas e os posts do blog apontam para as novas
 * rotas. Slugs dos posts são idênticos, mudou só o prefixo (/… → /diario/…).
 */
const PAGE_REDIRECTS: [string, string][] = [
  ["/micropigmentacao-das-sobrancelhas", "/servicos/sobrancelhas"],
  ["/micropigmentacao-labial", "/servicos/labios"],
  ["/micropigmentacao-de-olhos", "/servicos/olhos"],
  ["/micropigmentacao-capilar", "/servicos/capilar"],
  ["/micropigmentacao-de-alopecia", "/servicos/alopecia"],
  ["/exobrow-tratamento-regenerativo", "/servicos/exobrow"],
  ["/micropigmentacao-de-cicatrizes", "/servicos/paramedica"],
  ["/reconstrucao-de-labios", "/servicos/reconstrucao-labial"],
  ["/micropigmentacao-de-areola", "/servicos/reconstrucao-de-areola"],
  ["/sobre", "/a-casa"],
  ["/profissionais", "/a-casa"],
  ["/blog", "/diario"],
];

/**
 * STATIC_EXPORT=1 (npm run build:static) gera o site em HTML estático na pasta
 * `out/`, para hospedagem comum (Apache/cPanel, sem Node). Nesse modo não há
 * otimizador de imagens nem redirects do Next: os 301 vão no `.htaccess` gerado
 * por scripts/static-htaccess.cjs.
 */
const STATIC = process.env.STATIC_EXPORT === "1";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  ...(STATIC ? { output: "export" as const, trailingSlash: true } : {}),
  images: {
    formats: ["image/avif", "image/webp"],
    unoptimized: STATIC,
  },
  ...(STATIC ? {} : { redirects }),
};

async function redirects() {
  {
    const pages = PAGE_REDIRECTS.map(([source, destination]) => ({
      source,
      destination,
      permanent: true,
    }));
    const posts = (diario as { slug: string }[]).map((p) => ({
      source: `/${p.slug}`,
      destination: `/diario/${p.slug}`,
      permanent: true,
    }));
    return [...pages, ...posts];
  }
}

export default nextConfig;
