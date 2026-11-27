// Small helpers for turning a deal's two prices into the numbers and words
// the board shows. Nothing here touches the network or the page; it only
// formats values the data file already holds.

export function money(n) {
  return `$${Number(n).toLocaleString("en-US", {
    minimumFractionDigits: Number.isInteger(n) ? 0 : 2,
    maximumFractionDigits: 2,
  })}`;
}

export function percentOff(deal) {
  return Math.round((1 - deal.price / deal.was) * 100);
}

export function saved(deal) {
  return Math.round((deal.was - deal.price) * 100) / 100;
}

export const VERDICTS = {
  "new-low": { label: "New low", note: "Lowest price tracked anywhere" },
  strong: { label: "Strong price", note: "A deep cut on a current model" },
  good: { label: "Good price", note: "A real saving, not the cheapest ever" },
};

export function verdictLabel(deal) {
  return VERDICTS[deal.verdict]?.label ?? "Checked deal";
}

export function verdictNote(deal) {
  return VERDICTS[deal.verdict]?.note ?? "";
}

// How a shopper would rank the board: new lows first, then the deepest
// percentage cut, then the biggest dollar saving.
export function sortDeals(list, mode) {
  const copy = [...list];
  if (mode === "discount") {
    copy.sort((a, b) => percentOff(b) - percentOff(a) || saved(b) - saved(a));
  } else if (mode === "savings") {
    copy.sort((a, b) => saved(b) - saved(a) || percentOff(b) - percentOff(a));
  } else if (mode === "price-low") {
    copy.sort((a, b) => a.price - b.price || percentOff(b) - percentOff(a));
  } else if (mode === "price-high") {
    copy.sort((a, b) => b.price - a.price || percentOff(b) - percentOff(a));
  } else {
    // "best" is the default: new lows first, then discount, then savings.
    const rank = { "new-low": 0, strong: 1, good: 2 };
    copy.sort(
      (a, b) =>
        rank[a.verdict] - rank[b.verdict] ||
        percentOff(b) - percentOff(a) ||
        saved(b) - saved(a),
    );
  }
  return copy;
}

// One line a shopper can read at a glance: when this price was checked and
// where it was read, in plain words.
export function checkedLine(deal) {
  const when = new Date(deal.checked).toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZone: "UTC",
    timeZoneName: "short",
  });
  return `Checked ${when} · ${deal.source}`;
}
