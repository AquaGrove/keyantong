import type { NextConfig } from "next";
import { ADMIN_BASE_PATH } from "./src/lib/admin-path";
import fs from "node:fs";
import path from "node:path";

function loadRootEnv() {
  const envPath = path.join(__dirname, "../..", ".env");
  if (!fs.existsSync(envPath)) return;
  for (const line of fs.readFileSync(envPath, "utf8").split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq <= 0) continue;
    const key = trimmed.slice(0, eq).trim();
    let val = trimmed.slice(eq + 1).trim();
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
    }
    if (process.env[key] === undefined) process.env[key] = val;
  }
}

loadRootEnv();

const nextConfig: NextConfig = {
  basePath: ADMIN_BASE_PATH,
  output: "standalone",
  outputFileTracingRoot: path.join(__dirname,"../.."),
  reactStrictMode: true,
  poweredByHeader: false,
  transpilePackages: ["@keyantong/ops-shared"],
};

export default nextConfig;
