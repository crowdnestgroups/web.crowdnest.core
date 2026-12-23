const nairaFormat = new Intl.NumberFormat("en-NG", {
  style: "decimal",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

/** 5000000 → "50,000.00" */
export function formatAmount(amountKobo: number): string {
  return nairaFormat.format(amountKobo / 100);
}

/** 5000000 → "₦50,000.00" */
export function formatNaira(amountKobo: number): string {
  const sign = amountKobo < 0 ? "-" : "";
  return `${sign}₦${formatAmount(Math.abs(amountKobo))}`;
}

const NAIRA_INPUT = /^(\d+|\d{1,3}(?:,\d{3})+)(?:\.(\d{0,2}))?$/;

/**
 * Reads typed naira as whole kobo, or null when it isn't an amount.
 * Works on the digits, because `19.99 * 100` is 1998.9999999999998.
 */
export function parseNaira(text: string): number | null {
  const match = NAIRA_INPUT.exec(text.replace(/[₦\s]/g, ""));
  if (!match) return null;

  const [, naira, fraction = ""] = match;
  const amountKobo = Number(naira.replaceAll(",", "") + fraction.padEnd(2, "0"));
  return Number.isSafeInteger(amountKobo) ? amountKobo : null;
}
