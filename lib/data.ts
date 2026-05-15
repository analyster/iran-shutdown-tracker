export const SHUTDOWN_START = new Date('2026-02-28T00:00:00Z')
export const LOSS_PER_SECOND_USD = 1_500_000 / 3600

export interface ShutdownEvent {
  name: { fa: string; en: string }
  start: string
  end: string | null
  hours: number | null
  coverage: number
  ongoing?: boolean
  source: string
}

export interface ShutdownYear {
  yearFa: string
  yearEn: string
  events: ShutdownEvent[]
  totalHours: number | null
}

export const SHUTDOWN_HISTORY: ShutdownYear[] = [
  {
    yearFa: '۱۴۰۳',
    yearEn: '2024',
    events: [
      {
        name: { fa: 'اختلال انتخابات ریاست‌جمهوری', en: 'Presidential Election Disruption' },
        start: '2024-06-28',
        end: '2024-06-30',
        hours: 48,
        coverage: 70,
        source: 'Freedom House 2025',
      },
    ],
    totalHours: 48,
  },
  {
    yearFa: '۱۴۰۴',
    yearEn: '2025',
    events: [
      {
        name: { fa: 'جنگ ۱۲ روزه ایران-اسرائیل', en: '12-Day Iran–Israel War' },
        start: '2025-06-17',
        end: '2025-06-29',
        hours: 288,
        coverage: 97,
        source: 'IODA / Miaan Group / NetBlocks',
      },
    ],
    totalHours: 288,
  },
  {
    yearFa: '۱۴۰۵',
    yearEn: '2026',
    events: [
      {
        name: { fa: 'اعتراضات ملی دی‌ماه', en: 'National Protests (January)' },
        start: '2026-01-08',
        end: '2026-01-28',
        hours: 480,
        coverage: 97,
        source: 'IODA / Wikipedia',
      },
      {
        name: { fa: 'جنگ ایران-آمریکا', en: 'Iran–US War' },
        start: '2026-02-28',
        end: null,
        hours: null,
        coverage: 99,
        ongoing: true,
        source: 'NetBlocks / RFERL',
      },
    ],
    totalHours: null,
  },
]

export const ECONOMIC_STATS = {
  gdpIran2026: 371_200_000_000,
  digitalEconomyShare: 0.065,
  directDailyLossMin: 30_000_000,
  directDailyLossMax: 40_000_000,
  indirectDailyLossMax: 80_000_000,
  officialDailyLoss: 35_700_000,
  lossPerHour: 1_500_000,
  totalLossSoFar: 2_500_000_000,
  onlineSalesDrop: 80,
  stockExchangeDrop: 450_000,
  estimatedBusinessesHalted: 1_600_000,
  affectedWorkers: { min: 300_000, max: 500_000 },
}

export const INTERNET_ACCESS_STATS = {
  internetPro50GBPackage: 2_000_000,
  internetProActivation: 2_800_000,
  internetProExtraGB: 40_000,
  whiteSIMCardRial: 150_000_000,
  whiteSIMCardUSD: 100,
  regularInternetPerGB: 8_000,
  vpnBlackMarketMonthly: 2_500_000,
  totalVPNCostUSD: 1_800_000_000,
  affectedUsers: 73_000_000,
}

export const SOURCES = [
  { name: 'NetBlocks', url: 'https://netblocks.org', topic: { fa: 'قطعی فعلی', en: 'Current outage' } },
  { name: 'IODA Georgia Tech', url: 'https://ioda.inetintel.cc.gatech.edu', topic: { fa: 'آمار اتصال', en: 'Connectivity data' } },
  { name: 'Factnameh', url: 'https://factnameh.substack.com', topic: { fa: 'تحلیل اقتصادی', en: 'Economic analysis' } },
  { name: 'RFERL', url: 'https://www.rferl.org', topic: { fa: 'اینترنت پرو / خسارت', en: 'Internet Pro / damage' } },
  { name: 'CNN', url: 'https://cnn.com', topic: { fa: 'سیم‌کارت سفید', en: 'White SIM cards' } },
  { name: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/2026_Internet_blackout_in_Iran', topic: { fa: 'تاریخچه', en: 'History' } },
  { name: 'HRA Iran', url: 'https://www.hra-iran.org', topic: { fa: 'مقایسه قطعی‌ها', en: 'Shutdown comparison' } },
  { name: 'Miaan Group', url: 'https://miaan.org', topic: { fa: 'گزارش ۲۰۲۵', en: '2025 report' } },
  { name: 'IMF', url: 'https://imf.org', topic: { fa: 'GDP ایران', en: 'Iran GDP' } },
]
