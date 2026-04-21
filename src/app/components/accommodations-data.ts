export interface Accommodation {
  id: number;
  name: string;
  address: string;
  region: string;
  rating: number;
  reviews: number;
  originalPrice: number;
  discountPrice: number;
  image: string;
  /** Available date ranges as [startDay, endDay] in April 2026 */
  availableRanges: [number, number][];
}

// Default set — available for 4/18-4/20
export const accommodations: Accommodation[] = [
  {
    id: 1, name: "동해 바다 오션뷰 펜션", address: "강원도 속초시 해안로 123",
    region: "속초", rating: 4.8, reviews: 215, originalPrice: 180000, discountPrice: 129000,
    image: "https://images.unsplash.com/photo-1771406117564-576c20e6ae5c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvY2VhbiUyMHZpZXclMjBwZW5zaW9uJTIwcmVzb3J0JTIwS29yZWF8ZW58MXx8fHwxNzc2MjE4MTA5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    availableRanges: [[15, 22]],
  },
  {
    id: 2, name: "강릉 솔향 한옥 스테이", address: "강원도 강릉시 경포로 456",
    region: "강릉", rating: 4.9, reviews: 342, originalPrice: 250000, discountPrice: 189000,
    image: "https://images.unsplash.com/photo-1619193099934-3cbd46f6f02f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxLb3JlYW4lMjB0cmFkaXRpb25hbCUyMGhhbm9rJTIwYWNjb21tb2RhdGlvbnxlbnwxfHx8fDE3NzYyMTgxMTB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    availableRanges: [[1, 25]],
  },
  {
    id: 3, name: "양양 서핑 비치 리조트", address: "강원도 양양군 서피비치길 78",
    region: "양양", rating: 4.6, reviews: 178, originalPrice: 200000, discountPrice: 149000,
    image: "https://images.unsplash.com/photo-1766214573274-f31f935eda13?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjByZXNvcnQlMjBwb29sJTIwb2NlYW4lMjB2aWV3fGVufDF8fHx8MTc3NjIxODExMHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    availableRanges: [[16, 23]],
  },
  {
    id: 4, name: "속초 설악 마운틴 로지", address: "강원도 속초시 설악산로 90",
    region: "속초", rating: 4.7, reviews: 156, originalPrice: 220000, discountPrice: 159000,
    image: "https://images.unsplash.com/photo-1775806577799-43d0d7efa67e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3p5JTIwY2FiaW4lMjBtb3VudGFpbiUyMGZvcmVzdCUyMHJldHJlYXR8ZW58MXx8fHwxNzc2MjE4MTExfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    availableRanges: [[17, 25]],
  },
  {
    id: 5, name: "강릉 경포 선셋 빌라", address: "강원도 강릉시 경포해변길 55",
    region: "강릉", rating: 4.5, reviews: 98, originalPrice: 300000, discountPrice: 219000,
    image: "https://images.unsplash.com/photo-1612431199429-3e358e12506b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWFjaCUyMGhvdXNlJTIwc3Vuc2V0JTIwb2NlYW58ZW58MXx8fHwxNzc2MjE4MTExfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    availableRanges: [[21, 30]],
  },
  {
    id: 6, name: "양양 모던 풀빌라", address: "강원도 양양군 낙산로 200",
    region: "양양", rating: 4.8, reviews: 267, originalPrice: 350000, discountPrice: 259000,
    image: "https://images.unsplash.com/photo-1572177215152-32f247303126?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBob3RlbCUyMHJvb20lMjBpbnRlcmlvbiUyMGRlc2lnbnxlbnwxfHx8fDE3NzYyMTgxMTJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    availableRanges: [[18, 27]],
  },
  {
    id: 7, name: "속초 레이크뷰 호텔", address: "강원도 속초시 영랑호길 33",
    region: "속초", rating: 4.4, reviews: 89, originalPrice: 160000, discountPrice: 119000,
    image: "https://images.unsplash.com/photo-1676705909297-9e172058d8d0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYW5nd29uJTIwbW91bnRhaW4lMjBsYWtlJTIwbGFuZHNjYXBlJTIwS29yZWF8ZW58MXx8fHwxNzc2MjE4MTEyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    availableRanges: [[1, 17]],
  },
  {
    id: 8, name: "강릉 씨사이드 테라스", address: "강원도 강릉시 주문진읍 해안길 12",
    region: "강릉", rating: 4.7, reviews: 134, originalPrice: 270000, discountPrice: 199000,
    image: "https://images.unsplash.com/photo-1723006289522-80d4884006fe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZWFzaWRlJTIwdmlsbGElMjBiYWxjb255JTIwdmlld3xlbnwxfHx8fDE3NzYyMTgxMTN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    availableRanges: [[15, 30]],
  },
  // Additional accommodations that appear for different date ranges
  {
    id: 9, name: "양양 서프하우스 게스트룸", address: "강원도 양양군 하조대길 45",
    region: "양양", rating: 4.3, reviews: 67, originalPrice: 140000, discountPrice: 99000,
    image: "https://images.unsplash.com/photo-1600671012016-e5890d87f804?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBiZWFjaGZyb250JTIwc3VpdGUlMjBiZWRyb29tfGVufDF8fHx8MTc3NjIxODk3OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    availableRanges: [[21, 30]],
  },
  {
    id: 10, name: "강릉 초당 전통 민박", address: "강원도 강릉시 초당동 순두부길 11",
    region: "강릉", rating: 4.6, reviews: 203, originalPrice: 120000, discountPrice: 89000,
    image: "https://images.unsplash.com/photo-1662529060187-55a3130b8171?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmFkaXRpb25hbCUyMEtvcmVhbiUyMGd1ZXN0aG91c2UlMjBjb3VydHlhcmR8ZW58MXx8fHwxNzc2MjE4OTc5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    availableRanges: [[22, 30]],
  },
  {
    id: 11, name: "속초 호수공원 코티지", address: "강원도 속초시 청초호반길 77",
    region: "속초", rating: 4.5, reviews: 145, originalPrice: 190000, discountPrice: 139000,
    image: "https://images.unsplash.com/photo-1761549148430-85b7abf00f33?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYWtlc2lkZSUyMGNvdHRhZ2UlMjBwZWFjZWZ1bCUyMHJldHJlYXR8ZW58MXx8fHwxNzc2MjE4OTc5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    availableRanges: [[16, 28]],
  },
  {
    id: 12, name: "강릉 소나무 글램핑", address: "강원도 강릉시 왕산면 소나무길 88",
    region: "강릉", rating: 4.4, reviews: 112, originalPrice: 170000, discountPrice: 125000,
    image: "https://images.unsplash.com/photo-1698918160256-47c26c98ff17?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaW5lJTIwZm9yZXN0JTIwZ2xhbXBpbmclMjB0ZW50fGVufDF8fHx8MTc3NjIxOTgzNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    availableRanges: [[15, 25]],
  },
  {
    id: 13, name: "속초 해변 프리미엄 스위트", address: "강원도 속초시 대포항길 55",
    region: "속초", rating: 4.9, reviews: 287, originalPrice: 320000, discountPrice: 239000,
    image: "https://images.unsplash.com/photo-1769847778899-649ebe5bed2a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWFjaGZyb250JTIwaG90ZWwlMjBiYWxjb255JTIwS29yZWF8ZW58MXx8fHwxNzc2MjE5ODM2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    availableRanges: [[17, 26]],
  },
  {
    id: 14, name: "양양 루프탑 테라스 빌라", address: "강원도 양양군 남대천로 120",
    region: "양양", rating: 4.7, reviews: 198, originalPrice: 280000, discountPrice: 209000,
    image: "https://images.unsplash.com/photo-1775759199957-8e3a2037047f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb29mdG9wJTIwdGVycmFjZSUyMG9jZWFuJTIwc3Vuc2V0fGVufDF8fHx8MTc3NjIxOTgzNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    availableRanges: [[16, 24]],
  },
  {
    id: 15, name: "강릉 우드 가든 하우스", address: "강원도 강릉시 연곡면 정원길 33",
    region: "강릉", rating: 4.5, reviews: 76, originalPrice: 200000, discountPrice: 155000,
    image: "https://images.unsplash.com/photo-1625592315827-259d633f9f3a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3p5JTIwd29vZGVuJTIwZ3Vlc3Rob3VzZSUyMGdhcmRlbnxlbnwxfHx8fDE3NzYyMTk4MzN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    availableRanges: [[18, 28]],
  },
  {
    id: 16, name: "속초 설악 마운틴 캐빈", address: "강원도 속초시 설악동 산장길 15",
    region: "속초", rating: 4.6, reviews: 163, originalPrice: 240000, discountPrice: 179000,
    image: "https://images.unsplash.com/photo-1771733360396-583bdd35ffea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMGNhYmluJTIwd2ludGVyJTIwcmV0cmVhdHxlbnwxfHx8fDE3NzYyMTk4MzJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    availableRanges: [[15, 23]],
  },
  {
    id: 17, name: "양양 나이트풀 풀빌라", address: "강원도 양양군 손양면 풀빌라길 8",
    region: "양양", rating: 4.8, reviews: 231, originalPrice: 380000, discountPrice: 289000,
    image: "https://images.unsplash.com/photo-1767950470198-c9cd97f8ed87?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBwb29sJTIwdmlsbGElMjBuaWdodHxlbnwxfHx8fDE3NzYyMTk4MzN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    availableRanges: [[16, 25]],
  },
];

/**
 * Check if an accommodation is available for the given date range.
 * checkInDay and checkOutDay are day-of-month in April 2026.
 */
export function isAvailableForDates(
  acc: Accommodation,
  checkInDay: number,
  checkOutDay: number
): boolean {
  return acc.availableRanges.some(
    ([start, end]) => checkInDay >= start && checkOutDay <= end
  );
}