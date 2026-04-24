function isValid(str) {
  if (!str || typeof str !== "string") return false;

  const s = str.trim();

  // Strict format check
  if (!/^[A-Z]->[A-Z]$/.test(s)) return false;

  const [a, b] = s.split("->");

  // Self-loop invalid
  if (a === b) return false;

  return true;
}

function validateAndClean(data) {
  const seen = new Set();
  const duplicateSet = new Set();

  let invalid_entries = [];
  let duplicate_edges = [];
  let validEdges = [];

  for (let item of data) {
    if (typeof item !== "string") {
      invalid_entries.push(item);
      continue;
    }

    const s = item.trim();

    if (!isValid(s)) {
      invalid_entries.push(item);
      continue;
    }

    if (seen.has(s)) {
      duplicateSet.add(s);
      continue;
    }

    seen.add(s);
    validEdges.push(s);
  }

  duplicate_edges = Array.from(duplicateSet);

  return { validEdges, invalid_entries, duplicate_edges };
}

module.exports = { validateAndClean };