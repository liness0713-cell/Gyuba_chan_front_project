/** @type {import('next-sitemap').IConfig} */
const config = {
  siteUrl: "https://gyuba-chan.com",
  output: "export",
  outDir: "out",
  generateRobotsTxt: true,
  trailingSlash: true,
  // "/" 只是重定向到 /zh/，"/404" 是全局 404 页，两者都不该被收录
  exclude: ["/", "/404", "/404/"],
};

export default config;
