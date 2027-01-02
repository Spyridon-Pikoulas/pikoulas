// Keep validation and masks in step with Stoplist's import preview. A public
// check has no shop salt or saved list, so compare normalized contacts directly.
/** @param {string} text */
function normalize(text) {
  if (!text.includes("@")) {
    if (text.length > 40 || !/^\+?[0-9(). -]+$/.test(text) || /\d{7,} +\d{7,}/.test(text)) return null;
    const digits = text.replace(/\D/g, "");
    return digits.length >= 7 && digits.length <= 15 ? digits.slice(-9) : null;
  }

  if (text.length > 254) return null;
  const [local, domain, extra] = text.split("@");
  if (!local || !domain || extra !== undefined || local.length > 64 ||
      !/^[\p{L}\p{N}._%+'!#$&*=?^`{|}~/-]+$/u.test(local) || local.startsWith(".") ||
      local.endsWith(".") || local.includes("..") || !domain.includes(".") ||
      !domain.split(".").every((part) => /^[\p{L}\p{N}-]{1,63}$/u.test(part) &&
        !part.startsWith("-") && !part.endsWith("-"))) return null;

  let [name, host] = text.toLowerCase().split("@");
  name = name.split("+")[0];
  if (host === "gmail.com" || host === "googlemail.com") {
    name = name.replace(/\./g, "");
    host = "gmail.com";
  }
  return name ? `${name}@${host}` : null;
}

/** @typedef {{line: number, label: string, status: "new" | "duplicate" | "invalid", duplicateOf?: number}} CheckedLine */

/** @param {string} input */
export function checkContacts(input) {
  /** @type {Map<string, number>} */
  const first = new Map();
  /** @type {CheckedLine[]} */
  const lines = [];
  const unique = [];
  let line = 0;
  for (const raw of input.split(/\r\n?|\n/)) {
    line++;
    const text = raw.trim();
    if (!text) continue;
    const value = normalize(text);
    if (!value) {
      lines.push({ line, label: "—", status: "invalid" });
      continue;
    }
    const at = value.indexOf("@");
    const label = at < 0 ? `•••${value.slice(-3)}` : `${value[0]}•••${value.slice(at)}`;
    const duplicateOf = first.get(value);
    if (duplicateOf) {
      lines.push({ line, label, status: "duplicate", duplicateOf });
    } else {
      lines.push({ line, label, status: "new" });
      first.set(value, line);
      unique.push(text);
    }
  }
  const batches = [];
  for (let i = 0; i < unique.length; i += 500) batches.push(unique.slice(i, i + 500).join("\n"));
  return { lines, batches };
}
