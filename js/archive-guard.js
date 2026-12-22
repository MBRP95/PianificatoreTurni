/**
 * Controlli sul salvataggio archivio.
 * Impediscono di sostituire un anno già compilato con seed demo, personale vuoto,
 * un altro negozio, o un mese di lavoro azzerato in un solo salvataggio.
 */
(function (root) {
  const DEMO_SEED_NAMES = new Set(["GIULIA FERRARI", "CHIARA ROMANO", "MARTINA RICCI", "ANDREA ESPOSITO"]);
  const MIN_WORK_TO_PROTECT = 8;

  function looksLikeDemoSeedPeople(people) {
    const list = Array.isArray(people) ? people : [];
    if (list.length !== 4) return false;
    return list.every((p) => DEMO_SEED_NAMES.has(String(p?.name || "").trim().toUpperCase()));
  }

  function storesOf(people) {
    const stores = new Set();
    for (const person of Array.isArray(people) ? people : []) {
      const store = String(person?.store || "").trim().toUpperCase();
      if (store) stores.add(store);
    }
    return stores;
  }

  function entryHasWork(entry) {
    if (entry == null || entry === "") return false;
    if (typeof entry === "string") {
      const text = entry.trim().toUpperCase();
      if (!text) return false;
      if (text === "FUORI SEDE" || text.startsWith("FUORI SEDE ")) return true;
      if (/^(VERONA|MILANO)\b/.test(text)) return true;
      return /\d/.test(text) && /-/.test(text);
    }
    if (typeof entry === "object") {
      if (entry.work) return true;
      const kind = String(entry.kind || "").trim().toUpperCase();
      return kind === "FUORI SEDE" || kind === "VERONA" || kind === "MILANO";
    }
    return false;
  }

  function workCountByMonth(turni) {
    const counts = {};
    if (!turni || typeof turni !== "object") return counts;
    for (const bag of Object.values(turni)) {
      if (!bag || typeof bag !== "object") continue;
      for (const [ds, entry] of Object.entries(bag)) {
        if (!/^\d{4}-\d{2}-\d{2}$/.test(ds) || !entryHasWork(entry)) continue;
        const month = ds.slice(0, 7);
        counts[month] = (counts[month] || 0) + 1;
      }
    }
    return counts;
  }

  function totalWork(counts) {
    return Object.values(counts).reduce((sum, n) => sum + n, 0);
  }

  function wipedWorkMonths(existingTurni, nextTurni) {
    const before = workCountByMonth(existingTurni);
    const after = workCountByMonth(nextTurni);
    return Object.keys(before)
      .filter((month) => before[month] >= MIN_WORK_TO_PROTECT && !(after[month] > 0))
      .sort();
  }

  function archiveSaveBlockReason(existing, payload) {
    if (!existing || !Array.isArray(existing.people) || !existing.people.length) return "";
    const nextPeople = Array.isArray(payload?.people) ? payload.people : [];
    if (!nextPeople.length) {
      return "Salvataggio bloccato: l’archivio del negozio non può essere sostituito con un elenco vuoto.";
    }
    if (!looksLikeDemoSeedPeople(existing.people) && looksLikeDemoSeedPeople(nextPeople)) {
      return "Salvataggio bloccato: i dati demo non possono sovrascrivere l’archivio del negozio.";
    }
    const wiped = wipedWorkMonths(existing.turni, payload?.turni);
    if (wiped.length) {
      return "Salvataggio bloccato: i turni di lavoro di " + wiped.join(", ") + " sparirebbero tutti in un solo salvataggio.";
    }
    const beforeWork = totalWork(workCountByMonth(existing.turni));
    const afterWork = totalWork(workCountByMonth(payload?.turni));
    if (beforeWork >= 20 && afterWork === 0) {
      return "Salvataggio bloccato: i turni di lavoro dell’anno sparirebbero tutti in un solo salvataggio.";
    }
    return "";
  }

  function payloadShopBlockReason(shopId, people) {
    const sid = String(shopId || "").trim().toLowerCase();
    const stores = [...storesOf(people)];
    if (!sid || !stores.length) return "";
    const modenaShop = sid === "mb020" || sid === "modena" || sid.includes("modena");
    const veronaShop = sid === "mb081" || sid.includes("verona");
    if (modenaShop && stores.some((store) => !store.includes("MODENA"))) {
      return "Salvataggio bloccato: il personale non appartiene a questo negozio.";
    }
    if (veronaShop && stores.some((store) => !store.includes("VERONA"))) {
      return "Salvataggio bloccato: il personale non appartiene a questo negozio.";
    }
    return "";
  }

  function staleArchiveReason(existing, baseUpdatedAt) {
    const remote = existing && existing.updatedAt ? String(existing.updatedAt) : "";
    const base = baseUpdatedAt ? String(baseUpdatedAt) : "";
    if (remote && base && remote !== base) {
      return "L’archivio è stato aggiornato da un altro accesso. Ricarica la pagina prima di salvare.";
    }
    return "";
  }

  const api = {
    DEMO_SEED_NAMES,
    MIN_WORK_TO_PROTECT,
    looksLikeDemoSeedPeople,
    entryHasWork,
    workCountByMonth,
    wipedWorkMonths,
    archiveSaveBlockReason,
    payloadShopBlockReason,
    staleArchiveReason,
  };
  root.TurniArchiveGuard = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
