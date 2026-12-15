const resumeRenderFiles = [
  "./app/lib/resume/render/resume.typ",
  "./app/lib/resume/render/fonts/*.ttf",
  "./node_modules/@myriaddreamin/typst-ts-node-compiler-linux-x64-gnu/**",
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  pageExtensions: ["js", "jsx", "ts", "tsx",],
  serverExternalPackages: ["@myriaddreamin/typst-ts-node-compiler"],
  outputFileTracingIncludes: {
    "/api/resume": resumeRenderFiles,
    "/api/resume/**": resumeRenderFiles,
    "/resume/[slug]": resumeRenderFiles,
    "/sitemap.xml": ["./html/notes/**"],
  },
  experimental: {
    optimizeCss: false,
    globalNotFound: true,
  },
  async redirects() {
    return [
      { source: "/blog", destination: "/writing", permanent: true },
      { source: "/blog/:slug*", destination: "/writing/:slug*", permanent: true },
      // Per-project writeups are gone — everything now lives on the one list page.
      // `:slug+` (one or more) rather than `:slug*` (zero or more): with `*` the
      // bare /projects matches its own rule and redirects to itself forever.
      { source: "/projects/:slug+", destination: "/projects", permanent: true },
      // A short link to idolic's page; temporary for now, so it can point somewhere else later.
      { source: "/idolic", destination: "/fonts/idolic", permanent: false },
    ];
  },
};

export default nextConfig;
