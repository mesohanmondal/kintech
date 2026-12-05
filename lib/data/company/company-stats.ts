import type { CompanyStat } from "@/lib/types";

export const companyStats: readonly CompanyStat[] = [
  {
    id: "projects",
    label: `Project\ncompleted`,
    value: "150+",
    displayOrder: 1,
  },
  {
    id: "satisfaction",
    label: `Client\nSatisfaction`,
    value: "98%",
    displayOrder: 2,
  },
  {
    id: "experience",
    label: `Years of\nExperience`,
    value: "5+",
    displayOrder: 3,
  },
  {
    id: "support",
    label: `Support\nAvailable`,
    value: "24/7",
    displayOrder: 4,
  },
];
