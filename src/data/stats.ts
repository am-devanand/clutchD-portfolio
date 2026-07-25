export interface Stat {
  value: number;
  suffix?: string;
  prefix?: string;
  label: string;
}

export const stats: Stat[] = [
  { value: 500, suffix: "+", label: "Verified Professionals" },
  { value: 4.8, prefix: "", suffix: "★", label: "Average Rating" },
  { value: 10000, suffix: "+", label: "Services Completed" },
  { value: 98, suffix: "%", label: "On-Time Arrival" },
  { value: 200, suffix: "+", label: "Cities Covered" },
];
