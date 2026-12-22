import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const guard = require("../../js/archive-guard.js");

const realPeople = [
  { id: "p1", name: "PERSONA UNO", store: "MODENA" },
  { id: "p2", name: "PERSONA DUE", store: "MODENA" },
];
const demoPeople = [
  { id: "p1", name: "GIULIA FERRARI", store: "MODENA" },
  { id: "p2", name: "CHIARA ROMANO", store: "MODENA" },
  { id: "p3", name: "MARTINA RICCI", store: "MODENA" },
  { id: "p4", name: "ANDREA ESPOSITO", store: "MODENA" },
];

function monthTurni(month, workDays, absenceDays = []) {
  const bag = {};
  for (const day of workDays) bag[`2026-${month}-${day}`] = { work: "10 - 18" };
  for (const day of absenceDays) bag[`2026-${month}-${day}`] = { kind: "FERIE" };
  return { p1: bag };
}

const decemberWork = ["01", "02", "03", "04", "05", "07", "08", "09"];
const existing = {
  people: realPeople,
  turni: monthTurni("12", decemberWork, ["10", "11"]),
  updatedAt: "2026-12-22T08:00:00.000Z",
};

assert.equal(guard.archiveSaveBlockReason(existing, { people: realPeople, turni: existing.turni }), "");
assert.match(
  guard.archiveSaveBlockReason(existing, { people: demoPeople, turni: existing.turni }),
  /demo/
);
assert.match(
  guard.archiveSaveBlockReason(existing, { people: [], turni: existing.turni }),
  /elenco vuoto/
);
assert.match(
  guard.payloadShopBlockReason("mb020", [{ id: "v1", name: "ALTRA", store: "VERONA" }]),
  /negozio/
);
assert.equal(
  guard.payloadShopBlockReason("mb020", realPeople),
  ""
);
assert.equal(
  guard.archiveSaveBlockReason(
    { people: [{ id: "v1", name: "ALTRA", store: "VERONA" }], turni: existing.turni },
    { people: realPeople, turni: existing.turni }
  ),
  ""
);
assert.match(
  guard.archiveSaveBlockReason(existing, {
    people: realPeople,
    turni: monthTurni("12", [], ["01", "02", "03"]),
  }),
  /2026-12/
);

const oneCleared = monthTurni("12", decemberWork.slice(1), ["10", "11"]);
assert.equal(guard.archiveSaveBlockReason(existing, { people: realPeople, turni: oneCleared }), "");

assert.equal(guard.staleArchiveReason(existing, existing.updatedAt), "");
assert.match(guard.staleArchiveReason(existing, "2026-12-21T08:00:00.000Z"), /Ricarica/);
assert.equal(guard.archiveSaveBlockReason(null, { people: realPeople, turni: {} }), "");

console.log("archive guard tests passed");
