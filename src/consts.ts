export const SITE = {
  /** 站点名，出现在 <title> 后缀和侧边栏 */
  title: 'leiemo 的博客',
  /** 作者署名 */
  author: 'leiemo',
  /** 默认描述，用于首页与兜底 SEO */
  description: '记录学习、工作与生活的个人博客。',
  /** 生产环境地址，与 astro.config.mjs 的 site 保持一致 */
  url: 'https://leijingyang.github.io',
  lang: 'zh-CN',
  /** 侧边栏副标题 */
  tagline: '记录与思考',
} as const;

export const NAV = [
  { label: '主页', href: '/', icon: 'home' },
  { label: '文章', href: '/posts/', icon: 'posts' },
  { label: '归档', href: '/archives/', icon: 'archive' },
  { label: '标签', href: '/tags/', icon: 'tag' },
  { label: '关于', href: '/about/', icon: 'user' },
] as const;
