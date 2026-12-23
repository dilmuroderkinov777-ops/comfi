import { z } from "zod";

export const statisticSchema = z.object({
  icon: z.string().max(80),
  value: z.string().regex(/^\d{1,9}$/),
  unit: z.string().max(30),
  label: z.string().min(1).max(180),
  description: z.string().max(1000),
  highlight: z.boolean().default(false),
});
export type Statistic = z.infer<typeof statisticSchema>;

// Approved HTML statistics with the user's updated figures.
export const approvedStatistics: Statistic[] = [
  {
    icon: "history_toggle_off",
    value: "15",
    unit: " yil",
    label: "Tajriba va ishonch",
    description:
      "2009-yildan buyon qandolat va gazaklar sohasida millionlab xaridorlar ishonchini qozondik.",
    highlight: false,
  },
  {
    icon: "factory",
    value: "5",
    unit: " gektar",
    label: "Zamonaviy fabrika",
    description:
      "Toshkent shahrida ilg'or Yevropa texnologiyalari va avtomatlashtirilgan liniyalar.",
    highlight: false,
  },
  {
    icon: "precision_manufacturing",
    value: "10000",
    unit: " t",
    label: "Yillik quvvat",
    description:
      "Ichki va xalqaro bozor talabini to'liq qondirishga imkon beradi.",
    highlight: true,
  },
  {
    icon: "category",
    value: "70",
    unit: "+",
    label: "Turdagi mahsulot",
    description:
      "Pechenye, vafli, keks, shokolad, chips va turli gazaklar — har xil didlar uchun.",
    highlight: false,
  },
  {
    icon: "public",
    value: "10",
    unit: "+",
    label: "Eksport mamlakatlari",
    description:
      'MDH, Yaqin Sharq va Osiyoda — "Made in Uzbekistan" sifati jahon sahnasida.',
    highlight: false,
  },
];
export const statisticsContent = {
  key: "holding-statistics",
  title: "Katta ko'lam, yuqori sifat va ishonchli statistika",
  body: "Comfi zamonaviy ishlab chiqarish korxonasi yuksak texnologik quvvat va yuqori darajadagi gigiyenik standartlar asosida faoliyat yuritadi.",
  data: { statistics: approvedStatistics },
  isDemo: true,
};
export function parseStatistics(data: unknown): Statistic[] {
  const result = z
    .object({ statistics: z.array(statisticSchema).max(30) })
    .safeParse(data);
  return result.success ? result.data.statistics : approvedStatistics;
}
