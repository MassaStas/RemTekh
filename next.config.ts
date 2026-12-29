import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Минимальный standalone-сервер для Docker-образа.
  // Обычный `npm run build && npm start` при этом тоже работает как раньше.
  output: "standalone",
};

export default nextConfig;
