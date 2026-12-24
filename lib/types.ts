import { links } from "./data";

export type SectionName = (typeof links)[number]["name"];

export type TimelineItem = {
  title: string;
  location: string;
  date: string;
  note?: string;
  points: readonly string[];
  icon: React.ReactElement;
};
