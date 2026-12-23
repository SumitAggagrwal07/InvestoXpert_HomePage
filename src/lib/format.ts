type TaggedItem = {
  categories?: string[];
};

export function filterByTag<T extends TaggedItem>(items: T[], activeFilter: string) {
  if (!activeFilter || activeFilter === "Newest") {
    return items;
  }
  const matched = items.filter((item) =>
    Array.isArray(item.categories) ? item.categories.includes(activeFilter) : false
  );
  return matched.length > 0 ? matched : items;
}
