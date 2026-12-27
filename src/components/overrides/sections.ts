import Compass from "@lucide/astro/icons/compass";
import MessagesSquare from "@lucide/astro/icons/messages-square";
import FlaskConical from "@lucide/astro/icons/flask-conical";
import ChartColumn from "@lucide/astro/icons/chart-column";
import BookOpen from "@lucide/astro/icons/book-open";
import GitPullRequest from "@lucide/astro/icons/git-pull-request";
import GraduationCap from "@lucide/astro/icons/graduation-cap";
import Waypoints from "@lucide/astro/icons/waypoints";
import Layers from "@lucide/astro/icons/layers";
import Braces from "@lucide/astro/icons/braces";

type Entry = App.Locals["starlightRoute"]["sidebar"][number];

const icons: Record<string, typeof Compass> = {
  "/getting-started/overview/": Compass,
  "/getting-started/chat/": MessagesSquare,
  "/journeys/": Waypoints,
  "/getting-started/quick-start/": GraduationCap,
  "/build-tests/": FlaskConical,
  "/run-and-analyze/": ChartColumn,
  "/run-and-analyze/github-actions/": GitPullRequest,
  "/core-concepts/": Layers,
  "/reference/": Braces,
};

export function chapterIcon(entry: Entry) {
  const first = entry.type === "group" ? entry.entries[0] : entry;
  return first?.type === "link" ? (icons[first.href] ?? BookOpen) : BookOpen;
}

export function currentLink(
  entry: Entry,
): Extract<Entry, { type: "link" }> | undefined {
  if (entry.type === "link") return entry.isCurrent ? entry : undefined;
  for (const child of entry.entries) {
    const match = currentLink(child);
    if (match) return match;
  }
}

export function sections(sidebar: Entry[]) {
  return sidebar.flatMap((item) => {
    const first = item.type === "group" ? item.entries[0] : item;
    if (first?.type !== "link") return [];
    return [
      {
        label: item.label,
        href: first.href,
        Icon: chapterIcon(item),
        current: currentLink(item),
      },
    ];
  });
}
