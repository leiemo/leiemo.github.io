/** 日期格式化：2025 年 3 月 8 日 */
export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'Asia/Shanghai',
  }).format(date);
}

/** 短日期：2025-03-08 */
export function formatISODate(date: Date): string {
  return new Intl.DateTimeFormat('en-CA', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    timeZone: 'Asia/Shanghai',
  }).format(date);
}

/**
 * 估算阅读时长。中文按 400 字/分钟，英文按 200 词/分钟。
 */
export function readingTime(body: string | undefined): number {
  if (!body) return 1;
  const text = body
    .replace(/```[\s\S]*?```/g, '')
    .replace(/!?\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/<[^>]+>/g, '');
  const cjk = (text.match(/[\u4e00-\u9fa5]/g) || []).length;
  const words = (text.replace(/[\u4e00-\u9fa5]/g, ' ').match(/[A-Za-z0-9]+/g) || []).length;
  return Math.max(1, Math.round(cjk / 400 + words / 200));
}

/** 截断文本，用于列表摘要 */
export function excerpt(text: string, len = 120): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  return clean.length > len ? clean.slice(0, len) + '…' : clean;
}

const HANZI_DIGITS = ['〇', '一', '二', '三', '四', '五', '六', '七', '八', '九'];

/** 1–99 → 汉字 */
export function numToHanzi(n: number): string {
  if (n < 10) return HANZI_DIGITS[n];
  if (n === 10) return '十';
  if (n < 20) return '十' + HANZI_DIGITS[n - 10];
  const tens = Math.floor(n / 10);
  const ones = n % 10;
  return HANZI_DIGITS[tens] + '十' + (ones ? HANZI_DIGITS[ones] : '');
}

/** 年份逐位转汉字：2026 → 二〇二六 */
function yearToHanzi(y: number): string {
  return String(y)
    .split('')
    .map((d) => HANZI_DIGITS[Number(d)])
    .join('');
}

/** 古书式日期：二〇二六年十二月八日 */
export function formatHanziDate(date: Date): string {
  const [y, m, d] = formatISODate(date).split('-').map(Number);
  return `${yearToHanzi(y)}年${numToHanzi(m)}月${numToHanzi(d)}日`;
}

/** 只转年份：二〇二六 */
export function formatHanziYear(date: Date): string {
  return yearToHanzi(Number(formatISODate(date).slice(0, 4)));
}
