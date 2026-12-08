export const SITE = {
  /** 站点名，出现在 <title> 后缀和页头 */
  title: 'leiemo 的博客',
  /** 作者署名 */
  author: 'leiemo',
  /** 默认描述，用于首页与兜底 SEO */
  description: '记录学习、工作与生活的个人博客。',
  /** 生产环境地址，与 astro.config.mjs 的 site 保持一致 */
  url: 'https://leiemo.github.io',
  lang: 'zh-CN',
  /** 页头副标题 */
  tagline: '记录学习、工作与生活',
  /** 页头 GitHub 链接 */
  github: 'https://github.com/leiemo',
} as const;

export const NAV = [
  { label: '首页', href: '/' },
  { label: '文章', href: '/posts/' },
  { label: '归档', href: '/archives/' },
  { label: '标签', href: '/tags/' },
  { label: '关于', href: '/about/' },
] as const;
