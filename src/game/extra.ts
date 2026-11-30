import type { Encounter, FoeDef, Intent, Meta, Run } from "./types";

const atk = (dmg: number, hits?: number): Intent => ({ k: "atk", dmg, ...(hits ? { hits } : {}) });

/** Две дополнительные локации — для «дальнего похода» из пяти актов. */
export const EXTRA_ACTS = [
  { id: 4, name: "Ледяной перевал", blurb: "Метель, иней в шерсти и тишина, в которой слышно дыхание." },
  { id: 5, name: "Багровые копи", blurb: "Раскалённая руда, кровавые жилы и король, который не спит." },
  { id: 6, name: "Туманные топи", blurb: "Зелёная вода, мёртвые огни и кто-то большой под ряской." },
  { id: 7, name: "Небесный шпиль", blurb: "Ветер, молнии и тишина наверху, где живёт хранитель." },
] as const;

export const EXTRA_FOES: FoeDef[] = [
  // Акт 4 — Ледяной перевал
  { id: "frostwolf", name: "Ледяной волк", hp: 62, pattern: [atk(14), { k: "atkdeb", dmg: 9, weak: 1 }, { k: "blk", n: 12 }, atk(17)] },
  { id: "rimevine", name: "Иней-ползун", hp: 54, pattern: [{ k: "atkdeb", dmg: 10, vuln: 1 }, { k: "blk", n: 14 }, atk(14), { k: "deb", poison: 4 }] },
  { id: "shardbeetle", name: "Кристальный жук", hp: 70, pattern: [{ k: "blk", n: 16 }, atk(12), { k: "atkblk", dmg: 9, blk: 12 }, atk(18)] },
  { id: "snowwisp", name: "Метельный светляк", hp: 26, pattern: [atk(8), atk(9), { k: "buff", str: 2 }] },
  { id: "elite4", name: "Ледяной зверь", hp: 150, pattern: [atk(18), atk(10, 2), { k: "buff", str: 2, blk: 14 }, atk(24), { k: "deb", weak: 2, vuln: 1 }] },
  { id: "boss4", name: "Ледяной колосс", hp: 300, pattern: [atk(20), { k: "blk", n: 26 }, { k: "atkdeb", dmg: 14, vuln: 2 }, atk(12, 2), { k: "buff", str: 3 }, atk(30)] },
  // Акт 5 — Багровые копи
  { id: "miner", name: "Пепельный шахтёр", hp: 78, pattern: [{ k: "atkblk", dmg: 14, blk: 12 }, atk(20), { k: "blk", n: 18 }, atk(22)] },
  { id: "bloodimp", name: "Кровавый бес", hp: 56, pattern: [atk(10, 2), { k: "deb", weak: 2 }, atk(22), atk(7, 3)] },
  { id: "lavagolem", name: "Лавовый голем", hp: 100, pattern: [{ k: "blk", n: 24 }, atk(26), { k: "buff", str: 3 }, atk(15, 2)] },
  { id: "oreworm", name: "Рудный жук", hp: 86, pattern: [{ k: "blk", n: 20 }, atk(16), { k: "atkdeb", dmg: 12, poison: 4 }, atk(22)] },
  { id: "elite5", name: "Надсмотрщик копей", hp: 190, pattern: [atk(24), atk(13, 2), { k: "buff", str: 3, blk: 16 }, { k: "deb", weak: 2, vuln: 2 }, atk(30)] },
  { id: "boss5", name: "Багровый король", hp: 380, pattern: [atk(16, 2), { k: "blk", n: 24 }, atk(28), { k: "deb", weak: 2, vuln: 2 }, atk(12, 3), { k: "buff", str: 3, blk: 14 }, atk(34)] },
  // Боссы рейдов
  { id: "raid1", name: "Титан-вожак", hp: 340, pattern: [atk(12, 2), { k: "blk", n: 16 }, atk(20), { k: "deb", vuln: 2, weak: 1 }, atk(10, 3), { k: "buff", str: 2, blk: 12 }, atk(26)] },
  { id: "raid2", name: "Левиафан-прародитель", hp: 420, pattern: [{ k: "atkdeb", dmg: 14, poison: 4 }, { k: "blk", n: 22 }, atk(18, 2), { k: "deb", vuln: 2, poison: 5 }, { k: "buff", str: 3 }, atk(28)] },
  { id: "raid3", name: "Бездна пробуждённая", hp: 520, pattern: [atk(14, 2), { k: "atkdeb", dmg: 16, weak: 2 }, { k: "blk", n: 24 }, { k: "deb", vuln: 2, weak: 2 }, atk(12, 3), { k: "buff", str: 3, blk: 14 }, atk(30)] },
];

export const EXTRA_ENCOUNTERS: Encounter[] = [
  { id: "a4-frostwolf", name: "Ледяной волк", tier: "normal", act: 4, foes: ["frostwolf"] },
  { id: "a4-rimevine", name: "Иней-ползун", tier: "normal", act: 4, foes: ["rimevine"] },
  { id: "a4-shard", name: "Кристальный жук", tier: "normal", act: 4, foes: ["shardbeetle"] },
  { id: "a4-wisps", name: "Метельные светляки", tier: "normal", act: 4, foes: ["snowwisp", "snowwisp"] },
  { id: "a4-pack", name: "Волк и ползун", tier: "normal", act: 4, foes: ["frostwolf", "rimevine"] },
  { id: "a4-elite", name: "Ледяной зверь", tier: "elite", act: 4, foes: ["elite4"] },
  { id: "a4-boss", name: "Ледяной колосс", tier: "boss", act: 4, foes: ["boss4"] },
  { id: "a5-miner", name: "Пепельный шахтёр", tier: "normal", act: 5, foes: ["miner"] },
  { id: "a5-imp", name: "Кровавый бес", tier: "normal", act: 5, foes: ["bloodimp"] },
  { id: "a5-golem", name: "Лавовый голем", tier: "normal", act: 5, foes: ["lavagolem"] },
  { id: "a5-imps", name: "Два кровавых беса", tier: "normal", act: 5, foes: ["bloodimp", "bloodimp"] },
  { id: "a5-mix", name: "Шахтёр и жук", tier: "normal", act: 5, foes: ["miner", "oreworm"] },
  { id: "a5-elite", name: "Надсмотрщик копей", tier: "elite", act: 5, foes: ["elite5"] },
  { id: "a5-boss", name: "Багровый король", tier: "boss", act: 5, foes: ["boss5"] },
  // Рейды
  { id: "r1-a", name: "Стая у логова", tier: "normal", act: 1, foes: ["wolf", "wolf", "vine"] },
  { id: "r1-b", name: "Древний зверь и светляк", tier: "elite", act: 1, foes: ["elite1", "wisp"] },
  { id: "r1-boss", name: "Титан-вожак", tier: "boss", act: 1, foes: ["raid1"] },
  { id: "r2-a", name: "Лучник и слизь", tier: "normal", act: 2, foes: ["archer", "slime", "thrall"] },
  { id: "r2-b", name: "Капитан и служка", tier: "elite", act: 2, foes: ["elite2", "thrall"] },
  { id: "r2-boss", name: "Левиафан-прародитель", tier: "boss", act: 2, foes: ["raid2"] },
  { id: "r3-a", name: "Страж, голем и бес", tier: "normal", act: 3, foes: ["ash", "golem", "imp"] },
  { id: "r3-b", name: "Палач и бес", tier: "elite", act: 3, foes: ["elite3", "imp"] },
  { id: "r3-boss", name: "Бездна пробуждённая", tier: "boss", act: 3, foes: ["raid3"] },
];

export const TROPHIES = [
  { id: "t_titan", name: "Клык вожака", desc: "Трофей рейда. В начале боя +2 силы.", price: 0 },
  { id: "t_leviathan", name: "Чешуя прародителя", desc: "Трофей рейда. В начале боя +10 блока.", price: 0 },
  { id: "t_crown", name: "Осколок короны", desc: "Трофей рейда. На первом ходу +1 энергия и на 1 карту больше.", price: 0 },
  { id: "t_ice", name: "Ледяное сердце", desc: "Трофей рейда. В начале боя +8 блока и +1 ловкость.", price: 0 },
  { id: "t_blood", name: "Кровавая корона", desc: "Трофей рейда. В начале боя +3 силы, но максимум здоровья меньше на 10.", price: 0 },
  { id: "t_bog", name: "Глаз топи", desc: "Трофей рейда. В начале боя +2 ловкости.", price: 0 },
  { id: "t_storm", name: "Грозовой кристалл", desc: "Трофей рейда. На первом ходу на 2 карты больше.", price: 0 },
];

export type RaidDef = {
  id: string;
  name: string;
  blurb: string;
  unlock: number;
  act: number;
  stages: string[];
  gold: number;
  xp: number;
  trophy: string;
};

export const RAIDS: RaidDef[] = [
  { id: "r1", name: "Логово Клыкастого титана", blurb: "Стая, древний зверь, привал и вожак с кучей здоровья.", unlock: 2, act: 1, stages: ["r1-a", "r1-b", "camp", "r1-boss"], gold: 180, xp: 180, trophy: "t_titan" },
  { id: "r2", name: "Склеп Левиафана", blurb: "Затопленный зал, капитан и прародитель всех утопленников.", unlock: 5, act: 2, stages: ["r2-a", "r2-b", "camp", "r2-boss"], gold: 300, xp: 300, trophy: "t_leviathan" },
  { id: "r3", name: "Трон Бездны", blurb: "Цитадель, палач и корона, которая проснулась по-настоящему.", unlock: 8, act: 3, stages: ["r3-a", "r3-b", "camp", "r3-boss"], gold: 450, xp: 450, trophy: "t_crown" },
  { id: "r4", name: "Ледяной колосс", blurb: "Метель, ледяной зверь и колосс, что не знает усталости.", unlock: 10, act: 4, stages: ["r4-a", "r4-b", "camp", "r4-boss"], gold: 600, xp: 600, trophy: "t_ice" },
  { id: "r5", name: "Багровый король", blurb: "Раскалённые штольни и тиран, которому мало короны.", unlock: 11, act: 5, stages: ["r5-a", "r5-b", "camp", "r5-boss"], gold: 750, xp: 750, trophy: "t_blood" },
  { id: "r6", name: "Владыка трясины", blurb: "Топь, гидра и король, который давно не жаба.", unlock: 13, act: 6, stages: ["r6-a", "r6-b", "camp", "r6-boss"], gold: 900, xp: 900, trophy: "t_bog" },
  { id: "r7", name: "Небесный дракон", blurb: "Последний рейд. Шпиль, гроза и дракон на вершине.", unlock: 15, act: 7, stages: ["r7-a", "r7-b", "camp", "r7-boss"], gold: 1200, xp: 1200, trophy: "t_storm" },
];

/** Уровень аккаунта: сколько опыта нужно, чтобы уйти с уровня level на следующий. */
export const MAX_LEVEL = 15;
export const xpNeed = (level: number) => 120 + (level - 1) * 80;

export function levelInfo(xp: number): { level: number; into: number; need: number } {
  let level = 1;
  let left = Math.max(0, xp);
  while (level < MAX_LEVEL && left >= xpNeed(level)) {
    left -= xpNeed(level);
    level += 1;
  }
  return { level, into: left, need: level >= MAX_LEVEL ? 0 : xpNeed(level) };
}

export const LEVEL_PERKS: { level: number; text: string }[] = [
  { level: 2, text: "Открыт рейд «Логово Клыкастого титана»" },
  { level: 3, text: "+20 стартового золота в каждом походе" },
  { level: 4, text: "Открыт дальний поход: пять локаций" },
  { level: 5, text: "Открыт рейд «Склеп Левиафана»" },
  { level: 6, text: "В награде за бой на 1 карту больше" },
  { level: 7, text: "+6 максимума здоровья всем героям" },
  { level: 7, text: "Открыт эпический поход: семь локаций" },
  { level: 8, text: "Открыт рейд «Трон Бездны»" },
  { level: 9, text: "На первом ходу боя на 1 карту больше" },
  { level: 10, text: "Каждый поход начинается с зельем жизни" },
  { level: 10, text: "Открыт рейд «Ледяной колосс»" },
  { level: 11, text: "+10 стартового золота" },
  { level: 11, text: "Открыт рейд «Багровый король»" },
  { level: 12, text: "+6 максимума здоровья всем героям" },
  { level: 13, text: "+10 стартового золота" },
  { level: 13, text: "Открыт рейд «Владыка трясины»" },
  { level: 14, text: "+8 максимума здоровья всем героям" },
  { level: 15, text: "В награде за бой ещё на 1 карту больше" },
  { level: 15, text: "Открыт рейд «Небесный дракон»" },
];

export type Perks = { gold: number; hp: number; rewardCard: number; draw: number; potion: boolean; long: boolean };
export function accountPerks(level: number): Perks {
  return {
    gold: (level >= 3 ? 20 : 0) + (level >= 11 ? 10 : 0) + (level >= 13 ? 10 : 0),
    hp: (level >= 7 ? 6 : 0) + (level >= 12 ? 6 : 0) + (level >= 14 ? 8 : 0),
    rewardCard: (level >= 6 ? 1 : 0) + (level >= 15 ? 1 : 0),
    draw: level >= 9 ? 1 : 0,
    potion: level >= 10,
    long: level >= 4,
  };
}

export type Achievement = { id: string; name: string; text: string; xp: number; check: (meta: Meta, run: Run) => boolean };

/** Достижения проверяются в конце каждого похода и рейда. Каждое даёт опыт аккаунта один раз. */
export const ACHIEVEMENTS: Achievement[] = [
  { id: "first_blood", name: "Первая кровь", text: "Выиграть хотя бы один бой в походе.", xp: 40, check: (_m, r) => r.combatsWon >= 1 },
  { id: "deep", name: "Глубже", text: "Дойти до третьей локации.", xp: 60, check: (_m, r) => r.mode === "run" && r.act >= 3 },
  { id: "victory", name: "Корона треснула", text: "Победить в обычном походе.", xp: 120, check: (_m, r) => r.mode === "run" && r.victory },
  { id: "long", name: "Дальний путь", text: "Победить в походе из пяти локаций.", xp: 200, check: (_m, r) => r.mode === "run" && r.victory && (r.acts ?? 3) >= 5 },
  { id: "epic", name: "Эпопея", text: "Победить в походе из семи локаций.", xp: 300, check: (_m, r) => r.mode === "run" && r.victory && (r.acts ?? 3) >= 7 },
  { id: "raid1", name: "Охотник на вожака", text: "Пройти рейд «Логово Клыкастого титана».", xp: 100, check: (m) => (m.raids?.r1 ?? 0) > 0 },
  { id: "raid2", name: "Левиафан пал", text: "Пройти рейд «Склеп Левиафана».", xp: 140, check: (m) => (m.raids?.r2 ?? 0) > 0 },
  { id: "raid3", name: "Бездна закрыта", text: "Пройти рейд «Трон Бездны».", xp: 200, check: (m) => (m.raids?.r3 ?? 0) > 0 },
  { id: "raider", name: "Рейдер", text: "Пройти все три рейда.", xp: 250, check: (m) => ["r1", "r2", "r3"].every((id) => (m.raids?.[id] ?? 0) > 0) },
  { id: "raidmaster", name: "Мастер рейдов", text: "Пройти все семь рейдов.", xp: 400, check: (m) => ["r1", "r2", "r3", "r4", "r5", "r6", "r7"].every((id) => (m.raids?.[id] ?? 0) > 0) },
  { id: "rich", name: "Тугой кошель", text: "Добыть за поход 200 золота или больше.", xp: 60, check: (_m, r) => r.mode === "run" && r.loot >= 200 },
  { id: "library", name: "Библиотекарь", text: "Закончить поход с колодой от 25 карт.", xp: 60, check: (_m, r) => r.deck.length >= 25 },
  { id: "veteran", name: "Ветеран", text: "Сыграть 10 походов и рейдов.", xp: 80, check: (m) => m.runs >= 10 },
  { id: "squad", name: "Полный отряд", text: "Открыть всех четырёх героев.", xp: 100, check: (m) => m.unlocked.length >= 4 },
  { id: "seasoned", name: "Бывалый", text: "Достичь 5 уровня аккаунта.", xp: 80, check: (m) => levelInfo(m.xp ?? 0).level >= 5 },
];
