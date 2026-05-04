import { Chapter } from "@/types";
import { genesisChapter } from "./genesis";
import { aiIntegrationChapter } from "./ai-integration";
import { uiMasteryChapter } from "./ui-mastery";
import { navigationChapter } from "./navigation";
import { debuggingChapter } from "./debugging";
import { databaseChapter } from "./database";
import { stripeChapter } from "./stripe";
import { teamChapter } from "./team";
import { notificationsChapter } from "./notifications";

export const chapters: Chapter[] = [
  genesisChapter,
  aiIntegrationChapter,
  uiMasteryChapter,
  navigationChapter,
  debuggingChapter,
  databaseChapter,
  stripeChapter,
  teamChapter,
  notificationsChapter,
];

export function getChapterById(id: string): Chapter | undefined {
  return chapters.find((c) => c.id === id);
}

export function getAllChapterIds(): string[] {
  return chapters.map((c) => c.id);
}

export function getNavItems() {
  return chapters.map((c, index) => ({
    id: c.id,
    title: `${index + 1}. ${c.title}`,
    icon: c.icon,
    href: `/${c.id}`,
  }));
}
