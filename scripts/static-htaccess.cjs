// Gera out/.htaccess com os redirects 301 do site antigo (WordPress) e a página 404.
const fs = require("fs");
const posts = require("../lib/diario-posts.json");
const PAGES = [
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
const all = PAGES.concat(posts.map((p) => ["/" + p.slug, "/diario/" + p.slug]));
const lines = [
  "# Lu Make Up · site estático (gerado por scripts/static-htaccess.cjs)",
  "ErrorDocument 404 /404.html",
  "Options -Indexes",
  "RewriteEngine On",
  "# Redirects 301 do site antigo (preservam o SEO)",
  ...all.map(([from, to]) => "RewriteRule ^" + from.slice(1) + "/?$ " + to + "/ [R=301,L]"),
  "",
];
fs.writeFileSync("out/.htaccess", lines.join("\n"));
console.log("out/.htaccess:", all.length, "redirects");
