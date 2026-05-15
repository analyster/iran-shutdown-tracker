export type Lang = 'fa' | 'en'

export const t = {
  fa: {
    siteTitle: 'ردیاب قطعی اینترنت ایران',
    siteDescription: 'اینترنت ایران چند روز است قطع است؟',
    headerTitle: 'اینترنت ایران قطع است',
    headerSub: 'از ۸ اسفند ۱۴۰۴',
    live: 'زنده',
    days: 'روز',
    hours: 'ساعت',
    minutes: 'دقیقه',
    seconds: 'ثانیه',

    damageTitle: 'خسارت مالی',
    damageSub: 'از ابتدای قطعی‌های ۱۴۰۵',
    damageNote: 'بر اساس $۱.۵ میلیون در ساعت (Iran News Wire)',
    andCounting: 'و در حال افزایش',

    gdpTitle: 'تأثیر بر GDP',
    gdpSub: 'از GDP سالانه ایران',
    gdpBase: 'GDP ایران ۲۰۲۶: $۳۷۱.۲ میلیارد (IMF)',

    jobsTitle: 'شغل‌های از دست رفته',
    jobsDirect: '۱ میلیون شغل مستقیم',
    jobsDirectSource: 'معاون وزیر کار — Tasnim، می ۲۰۲۶',
    jobsTotal: '۲ میلیون نفر (مستقیم + غیرمستقیم)',
    jobsTotalSource: 'همان منبع — NYT / JPost',
    jobsWorkforce: '~۴٪ از کل شاغلین کشور',
    jobsClaims: '۱۴۷٬۰۰۰ نفر بیمه بیکاری در ۲ ماه',
    jobsClaimsSub: '۳ برابر سال قبل — CNN، آوریل ۲۰۲۶',
    jobsResume: '۳۱۸٬۰۰۰ رزومه در یک روز',
    jobsResumeSub: '۵۰٪ بالاتر از رکورد قبلی — Asr Iran، ۲۵ آوریل ۲۰۲۶',

    historyTitle: 'تاریخچه قطعی‌های اینترنت ایران',
    historyHours: 'ساعت',
    ongoingLabel: 'در حال ادامه',

    sourcesTitle: 'منابع',
    disclaimer: 'آمار اقتصادی بر اساس گزارش‌های مستقل و اعلام‌های رسمی مقامات ایرانی است. شمارنده خسارت مالی بر اساس نرخ $۱.۵ میلیون در ساعت محاسبه می‌شود (Iran News Wire).',
    lastUpdated: 'آخرین به‌روزرسانی: ۲۵ اردیبهشت ۱۴۰۵',
  },
  en: {
    siteTitle: 'Iran Internet Blackout Tracker',
    siteDescription: "How long has Iran's internet been shut down?",
    headerTitle: "Iran's Internet Is Down",
    headerSub: 'Since February 28, 2026',
    live: 'LIVE',
    days: 'days',
    hours: 'hours',
    minutes: 'min',
    seconds: 'sec',

    damageTitle: 'Economic Damage',
    damageSub: 'Since start of 2026 shutdowns',
    damageNote: 'Based on $1.5M/hour estimate (Iran News Wire)',
    andCounting: '& counting',

    gdpTitle: 'GDP Impact',
    gdpSub: 'of Iran\'s annual GDP',
    gdpBase: "Iran's GDP 2026: $371.2B (IMF)",

    jobsTitle: 'Jobs Lost',
    jobsDirect: '1 Million direct jobs lost',
    jobsDirectSource: 'Deputy Labor Minister — Tasnim, May 2026',
    jobsTotal: '2 Million people (direct + indirect)',
    jobsTotalSource: 'Same source — NYT / JPost',
    jobsWorkforce: '~4% of Iran\'s total workforce',
    jobsClaims: '147,000 new unemployment claims in 2 months',
    jobsClaimsSub: '3× compared to last year — CNN, April 2026',
    jobsResume: '318,000 resumes submitted in one day',
    jobsResumeSub: '50% above previous record — Asr Iran, April 25 2026',

    historyTitle: 'Iran Internet Shutdown History',
    historyHours: 'hours',
    ongoingLabel: 'Ongoing',

    sourcesTitle: 'Sources',
    disclaimer: 'Economic figures are based on independent reports and official statements by Iranian authorities. The damage counter is calculated at $1.5M/hour (Iran News Wire).',
    lastUpdated: 'Last updated: May 15, 2026',
  },
} as const
