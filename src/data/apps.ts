import data from "./apps.json";

export type App = {
  slug: string;
  name: string;
  title: string;
  tagline: string;
  description: string;
  play: string;
  icon: string;
  color: string;
  priority: number | null;
  category: string;
};

export const apps = data as App[];
export const heroes = apps.filter((a) => a.priority).sort((a, b) => (a.priority ?? 0) - (b.priority ?? 0));
export const DEV_PAGE = "https://play.google.com/store/apps/dev?id=7769328487293286634";
