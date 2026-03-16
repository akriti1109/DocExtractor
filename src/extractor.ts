export type ExtractedData = Record<string, string | string[]>;

const keyValueRegex = /^\s*([^:\n]+?)\s*:\s*(.+)\s*$/;

function normalizeKey(input: string): string {
  return input
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/gi, "_")
    .replace(/^_+|_+$/g, "");
}

export function extractKeyValuePairs(text: string): ExtractedData {
  const data: ExtractedData = {};

  const lines = text
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);

  for (const line of lines) {
    const match = line.match(keyValueRegex);
    if (!match) {
      continue;
    }

    const [, rawKey, rawValue] = match;
    const key = normalizeKey(rawKey);
    const value = rawValue.trim();

    if (!key || !value) {
      continue;
    }

    if (key in data) {
      const existing = data[key];
      if (Array.isArray(existing)) {
        existing.push(value);
      } else {
        data[key] = [existing, value];
      }
    } else {
      data[key] = value;
    }
  }

  return data;
}

export function mergeExtractedData(...parts: ExtractedData[]): ExtractedData {
  return parts.reduce<ExtractedData>((accumulator, current) => {
    for (const [key, value] of Object.entries(current)) {
      if (!(key in accumulator)) {
        accumulator[key] = value;
        continue;
      }

      const existing = accumulator[key];
      const existingValues = Array.isArray(existing) ? existing : [existing];
      const incomingValues = Array.isArray(value) ? value : [value];
      accumulator[key] = [...existingValues, ...incomingValues];
    }

    return accumulator;
  }, {});
}
