export const SHUTDOWN_START = new Date('2026-02-28T00:00:00Z')
export const JANUARY_SHUTDOWN_HOURS = 480
export const LOSS_PER_HOUR_USD = 1_500_000
export const LOSS_PER_SECOND_USD = LOSS_PER_HOUR_USD / 3600

export interface ShutdownEvent {
  yearFa: string
  yearEn: string
  label: { fa: string; en: string }
  hours: number | null
  coverage: number
  ongoing?: boolean
  source: string
}

export const SHUTDOWN_HISTORY: ShutdownEvent[] = [
  {
    yearFa: '۱۴۰۳',
    yearEn: '2024',
    label: { fa: 'اختلال انتخابات ریاست‌جمهوری', en: 'Presidential Election Disruption' },
    hours: 48,
    coverage: 70,
    source: 'Freedom House 2025',
  },
  {
    yearFa: '۱۴۰۴',
    yearEn: '2025',
    label: { fa: 'جنگ ۱۲ روزه ایران–اسرائیل', en: '12-Day Iran–Israel War' },
    hours: 288,
    coverage: 97,
    source: 'IODA / Miaan Group / NetBlocks',
  },
  {
    yearFa: '۱۴۰۵ — الف',
    yearEn: 'Jan 2026',
    label: { fa: 'اعتراضات ملی دی‌ماه', en: 'National Protests (January)' },
    hours: 480,
    coverage: 97,
    source: 'IODA / Wikipedia',
  },
  {
    yearFa: '۱۴۰۵ — ب',
    yearEn: 'From Mar 2026',
    label: { fa: 'جنگ ایران–آمریکا', en: 'Iran–US War' },
    hours: null,
    coverage: 99,
    ongoing: true,
    source: 'NetBlocks / RFERL',
  },
]

export const ECONOMIC_STATS = {
  gdpIran2026_USD: 371_200_000_000,
  digitalEconomyShare: 0.065,
  lossPerHour_USD: 1_500_000,
  directDailyLoss_USD: 35_000_000,
  totalDamageSoFar_USD: 2_500_000_000,
  onlineSalesDrop_pct: 80,
}

export const JOBS_STATS = {
  directJobsLost: 1_000_000,
  totalUnemployed: 2_000_000,
  industrialAtRisk: 3_500_000,
  internetDependentJobs: 10_000_000,
  newUnemploymentClaims: 147_000,
  resumeRecordSingleDay: 318_000,
  totalWorkforce: 24_000_000,
}

export const SOURCES = [
  { name: 'وزارت کار ایران / Tasnim', en: 'Deputy Labor Minister / Tasnim', topic: { fa: 'شغل‌های از دست رفته (رسمی)', en: 'Jobs lost (official)' } },
  { name: 'اتاق بازرگانی ایران', en: 'Iran Chamber of Commerce', topic: { fa: 'خسارت روزانه', en: 'Daily damage' } },
  { name: 'وزیر ارتباطات Hashemi', en: 'Minister Hashemi', topic: { fa: 'خسارت روزانه (دولتی)', en: 'Daily damage (official)' } },
  { name: 'CNN — آوریل ۲۰۲۶', en: 'CNN — April 2026', topic: { fa: 'بیمه بیکاری / شغل‌ها', en: 'Unemployment / jobs' } },
  { name: 'NetBlocks', en: 'NetBlocks', topic: { fa: 'ساعات قطعی', en: 'Outage hours' } },
  { name: 'IODA Georgia Tech', en: 'IODA Georgia Tech', topic: { fa: 'آمار اتصال', en: 'Connectivity data' } },
  { name: 'IMF آوریل ۲۰۲۶', en: 'IMF April 2026', topic: { fa: 'GDP ایران', en: 'Iran GDP' } },
  { name: 'Factnameh / Donya-e Eqtesad', en: 'Factnameh / Donya-e Eqtesad', topic: { fa: 'کل خسارت', en: 'Total damage' } },
  { name: 'Times of Israel / NYT', en: 'Times of Israel / NYT', topic: { fa: 'بیکاری صنعتی', en: 'Industrial unemployment' } },
]
