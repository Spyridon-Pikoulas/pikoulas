import { checkContacts } from "./check-contacts.js";

const el = (id) => document.getElementById(id);
const input = el("contacts");
const perPage = 10;
let original = "";
let checked;
let page = 0;

function changed() {
  const empty = !input.value.trim();
  el("error").textContent = "";
  el("check").disabled = empty;
  el("sample").disabled = !empty;
  el("reset").disabled = !input.value;
}

function hideCopy() {
  el("copied").textContent = "";
  el("manual").value = "";
  el("manual").hidden = true;
}

function draft(restore = false) {
  input.value = restore ? original : "";
  original = "";
  checked = undefined;
  hideCopy();
  el("batch").replaceChildren();
  el("lines").replaceChildren();
  el("results").hidden = true;
  el("draft").hidden = false;
  changed();
}

function showRows() {
  const filter = el("filter").value;
  const lines = checked.lines.filter(({ status }) =>
    filter === "all" || (filter === "skipped" ? status !== "new" : status === "new"));
  const start = page * perPage;
  const rows = el("lines");
  rows.replaceChildren();
  for (const entry of lines.slice(start, start + perPage)) {
    const row = rows.insertRow();
    row.insertCell().textContent = entry.line;
    row.insertCell().textContent = entry.label;
    row.insertCell().textContent = entry.status === "duplicate" ? "Repeat of line " + entry.duplicateOf :
      entry.status === "invalid" ? "Invalid" : "Unique";
    if (entry.status === "new") row.className = "unique";
  }
  if (!lines.length) {
    const cell = rows.insertRow().insertCell();
    cell.colSpan = 3;
    cell.textContent = filter === "skipped" ? "No skipped lines." : "No valid contacts.";
  }
  el("pager").hidden = lines.length <= perPage;
  el("position").textContent = [start + 1, Math.min(start + perPage, lines.length)]
    .map(n => n.toLocaleString("en-US")).join("–") + " of " + lines.length.toLocaleString("en-US");
  el("prev").disabled = page === 0;
  el("next").disabled = start + perPage >= lines.length;
}

function review() {
  const raw = input.value;
  const result = raw.length > 2000000 ? undefined : checkContacts(raw);
  if (!result || result.lines.length > 10000) {
    el("error").textContent = "Split the list into groups of up to 10,000 contacts and 2 million characters.";
    return;
  }
  if (!raw.trim()) return;
  original = raw;
  checked = result;
  input.value = "";
  const { lines, batches } = checked;
  const count = (status) => lines.filter(r => r.status === status).length;
  const n = count("new");
  el("valid").textContent = n.toLocaleString("en-US");
  el("duplicates").textContent = count("duplicate").toLocaleString("en-US");
  el("invalid").textContent = count("invalid").toLocaleString("en-US");
  el("fit").textContent = !n ? "No contacts to copy. Edit the list so each line holds one email or phone number and nothing else." :
    n <= 25 ? "This list fits on Free if you’re starting with an empty list. Free holds 25 entries." :
    n <= 6000 ? "For a new list this size, you’ll need Pro. Free holds 25 entries and Pro holds 6,000." :
    "This list exceeds Stoplist’s 6,000-entry limit by " + (n - 6000).toLocaleString("en-US") + ". Choose which contacts to keep before importing.";
  el("export").hidden = !n;
  batches.forEach((batch, i) => {
    const size = batch.split("\n").length;
    el("batch").add(new Option("Batch " + (i + 1) + " of " + batches.length + " · " +
      size + (size === 1 ? " contact" : " contacts"), i));
  });
  page = 0;
  el("filter").value = "all";
  showRows();
  el("draft").hidden = true;
  el("results").hidden = false;
  el("heading").focus();
}

async function copy() {
  const review = checked;
  const index = el("batch").value;
  const text = review.batches[index];
  if (!text) return;
  const current = () => checked === review && el("batch").value === index;
  hideCopy();
  try {
    await navigator.clipboard.writeText(text);
    if (current()) el("copied").textContent = "Copied batch " + (+index + 1) + ". Paste it into Stoplist.";
  } catch {
    if (!current()) return;
    if (!window.confirm("Clipboard access is unavailable. Show unmasked contacts for manual copying?")) return;
    el("manual").value = text;
    el("manual").hidden = false;
    el("manual").select();
    el("copied").textContent = "Copy the selection, then clear the list when you finish.";
  }
}

input.disabled = false;
input.oninput = changed;
el("sample").onclick = () => {
  input.value = "avery@example.com\n+1 202 555 0142\navery+shop@example.com\nmissing-address\n202-555-0142\nsam@example.org";
  changed();
  review();
};
el("check").onclick = review;
el("edit").onclick = () => { draft(true); input.focus(); };
el("clear").onclick = el("reset").onclick = () => { draft(); input.focus(); };
el("filter").onchange = () => { page = 0; showRows(); };
// A button that turns itself off on the first or last page would lose keyboard focus.
el("prev").onclick = () => { page--; showRows(); if (el("prev").disabled) el("next").focus(); };
el("next").onclick = () => { page++; showRows(); if (el("next").disabled) el("prev").focus(); };
el("batch").onchange = hideCopy;
el("copy").onclick = copy;
window.addEventListener("pagehide", () => draft());
draft();
