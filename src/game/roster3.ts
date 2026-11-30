import type { Encounter, FoeDef, Intent } from "./types";

const atk = (d: number, hits?: number): Intent => ({ k: "atk", dmg: d, ...(hits ? { hits } : {}) });
const e = (id: string, name: string, tier: Encounter["tier"], act: number, foes: string[]): Encounter => ({ id, name, tier, act, foes });

export const ACT67_FOES: FoeDef[] = [
  // Акт 6 — Туманные топи
  { id: "bogtoad", name: "Топяной жаб", hp: 92, pattern: [atk(18), { k: "atkdeb", dmg: 12, weak: 1 }, { k: "blk", n: 16 }, atk(24)] },
  { id: "mistwraith", name: "Туманный призрак", hp: 70, pattern: [{ k: "atkdeb", dmg: 14, vuln: 1 }, { k: "deb", weak: 2, poison: 4 }, atk(20), { k: "blk", n: 14 }] },
  { id: "reedspider", name: "Тростниковый паук", hp: 82, pattern: [{ k: "atkdeb", dmg: 10, poison: 5 }, atk(16), { k: "blk", n: 14 }, atk(9, 3)] },
  { id: "elite6", name: "Старая гидра", hp: 240, pattern: [atk(14, 2), { k: "atkdeb", dmg: 14, poison: 5 }, { k: "buff", str: 3, blk: 16 }, atk(30), { k: "deb", weak: 2, vuln: 2 }] },
  { id: "boss6", name: "Король топей", hp: 440, pattern: [atk(18, 2), { k: "blk", n: 28 }, { k: "atkdeb", dmg: 16, poison: 6 }, { k: "deb", weak: 2, vuln: 2 }, atk(34), { k: "buff", str: 3, blk: 16 }, atk(12, 4)] },
  // Акт 7 — Небесный шпиль
  { id: "skyhawk", name: "Шпильный ястреб", hp: 86, pattern: [atk(22), atk(11, 2), { k: "deb", vuln: 2 }, atk(26)] },
  { id: "stormsprite", name: "Грозовой дух", hp: 68, pattern: [atk(9, 3), { k: "deb", weak: 2 }, atk(24), { k: "buff", str: 2 }] },
  { id: "gargoyle", name: "Горгулья", hp: 124, pattern: [{ k: "blk", n: 28 }, atk(26), { k: "buff", str: 3 }, atk(16, 2)] },
  { id: "elite7", name: "Громовой страж", hp: 260, pattern: [atk(26), atk(14, 2), { k: "buff", str: 3, blk: 18 }, { k: "deb", weak: 2, vuln: 2 }, atk(34)] },
  { id: "boss7", name: "Хранитель шпиля", hp: 500, pattern: [atk(20, 2), { k: "blk", n: 30 }, { k: "atkdeb", dmg: 18, vuln: 2 }, atk(38), { k: "buff", str: 4, blk: 18 }, atk(14, 3), { k: "deb", weak: 2, vuln: 2 }] },
  // Боссы новых рейдов
  { id: "raid4", name: "Колосс ледяной бури", hp: 560, pattern: [atk(22), { k: "blk", n: 28 }, { k: "atkdeb", dmg: 16, vuln: 2 }, atk(13, 3), { k: "buff", str: 3 }, atk(34)] },
  { id: "raid5", name: "Багровый король-тиран", hp: 640, pattern: [atk(18, 2), { k: "blk", n: 26 }, atk(30), { k: "deb", weak: 2, vuln: 2 }, { k: "buff", str: 4, blk: 16 }, atk(14, 3), atk(40)] },
  { id: "raid6", name: "Король топей, владыка трясины", hp: 720, pattern: [{ k: "atkdeb", dmg: 18, poison: 6 }, { k: "blk", n: 30 }, atk(20, 2), { k: "deb", weak: 2, vuln: 2, poison: 5 }, { k: "buff", str: 4 }, atk(14, 4), atk(40)] },
  { id: "raid7", name: "Небесный дракон", hp: 820, pattern: [atk(22, 2), { k: "blk", n: 32 }, { k: "atkdeb", dmg: 20, vuln: 2 }, atk(42), { k: "buff", str: 4, blk: 20 }, atk(15, 3), { k: "deb", weak: 3, vuln: 2 }] },
];

export const ACT67_ENCOUNTERS: Encounter[] = [
  e("a6-toad", "Топяной жаб", "normal", 6, ["bogtoad"]),
  e("a6-wraith", "Туманный призрак", "normal", 6, ["mistwraith"]),
  e("a6-spider", "Тростниковый паук", "normal", 6, ["reedspider"]),
  e("a6-duo", "Жаб и паук", "normal", 6, ["bogtoad", "reedspider"]),
  e("a6-wraiths", "Два призрака", "normal", 6, ["mistwraith", "mistwraith"]),
  e("a6-elite", "Старая гидра", "elite", 6, ["elite6"]),
  e("a6-boss", "Король топей", "boss", 6, ["boss6"]),
  e("a7-hawk", "Шпильный ястреб", "normal", 7, ["skyhawk"]),
  e("a7-sprite", "Грозовой дух", "normal", 7, ["stormsprite"]),
  e("a7-gargoyle", "Горгулья", "normal", 7, ["gargoyle"]),
  e("a7-duo", "Ястреб и дух", "normal", 7, ["skyhawk", "stormsprite"]),
  e("a7-sprites", "Два грозовых духа", "normal", 7, ["stormsprite", "stormsprite"]),
  e("a7-elite", "Громовой страж", "elite", 7, ["elite7"]),
  e("a7-boss", "Хранитель шпиля", "boss", 7, ["boss7"]),
  // Рейды 4–7
  e("r4-a", "Волки и светляки перевала", "normal", 4, ["frostwolf", "frostwolf", "snowwisp"]),
  e("r4-b", "Ледяной зверь и жук", "elite", 4, ["elite4", "shardbeetle"]),
  e("r4-boss", "Колосс ледяной бури", "boss", 4, ["raid4"]),
  e("r5-a", "Шахтёр и два беса", "normal", 5, ["miner", "bloodimp", "bloodimp"]),
  e("r5-b", "Надсмотрщик и голем", "elite", 5, ["elite5", "lavagolem"]),
  e("r5-boss", "Багровый король-тиран", "boss", 5, ["raid5"]),
  e("r6-a", "Жаб и призрак", "normal", 6, ["bogtoad", "mistwraith"]),
  e("r6-b", "Гидра и паук", "elite", 6, ["elite6", "reedspider"]),
  e("r6-boss", "Владыка трясины", "boss", 6, ["raid6"]),
  e("r7-a", "Ястреб, дух и горгулья", "normal", 7, ["skyhawk", "stormsprite", "gargoyle"]),
  e("r7-b", "Громовой страж и дух", "elite", 7, ["elite7", "stormsprite"]),
  e("r7-boss", "Небесный дракон", "boss", 7, ["raid7"]),
];
