type TaggedItem = {
  categories?: string[];
};

export function formatInrPrice(amountInLakhs: number) {
  if (amountInLakhs >= 100) {
    const crores = (amountInLakhs / 100).toFixed(2).replace(/\.00$/, "");
    return `₹${crores} Cr`;
  }
  return `₹${amountInLakhs} L`;
}

export function filterByTag<T extends TaggedItem>(items: T[], activeFilter: string) {
  if (!activeFilter || activeFilter === "Newest") {
    return items;
  }
  const matched = items.filter((item) =>
    Array.isArray(item.categories) ? item.categories.includes(activeFilter) : false
  );
  return matched.length > 0 ? matched : items;
}
