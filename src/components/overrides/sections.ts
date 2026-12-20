type Entry = App.Locals["starlightRoute"]["sidebar"][number];

function currentLink(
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
      { label: item.label, href: first.href, current: currentLink(item) },
    ];
  });
}
