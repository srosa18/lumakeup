// Build estático multiplataforma: gera a pasta out/ (HTML compilado) + .htaccess
const { execSync } = require("child_process");
execSync("npx next build", { stdio: "inherit", env: { ...process.env, STATIC_EXPORT: "1" } });
require("./static-htaccess.cjs");
