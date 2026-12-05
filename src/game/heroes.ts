import type { CardDef, Encounter, FoeDef, Intent, Op } from "./types";
import type { ClassDef } from "./data";

type K = CardDef["classId"];
const c = (
  id: string,
  name: string,
  type: CardDef["type"],
  cost: number,
  classId: K,
  rarity: CardDef["rarity"],
  target: CardDef["target"],
  desc: string,
  upDesc: string,
  ops: Op[],
  upOps: Op[],
  upCost?: number,
): CardDef => ({ id, name, type, cost, classId, rarity, target, desc, upDesc, ops, upOps, ...(upCost != null ? { upCost } : {}) });

const dmg = (n: number, to: "enemy" | "all" | "random" = "enemy", hits?: number): Op => ({ t: "dmg", n, to, ...(hits ? { hits } : {}) });
const block = (n: number): Op => ({ t: "block", n });
const heal = (n: number): Op => ({ t: "heal", n });
const reps = (id: string, n: number) => Array.from({ length: n }, () => id);

export const HERO_CLASSES: ClassDef[] = [
  {
    id: "priest",
    name: "Жрец",
    title: "Лиара",
    blurb: "Свет и исцеление. Лечит себя и бьёт тех, кто слабее.",
    hp: 70,
    unlock: 200,
    starter: [...reps("p_strike", 4), ...reps("p_defend", 4), "p_smite", "p_prayer"],
  },
  {
    id: "hunter",
    name: "Охотник",
    title: "Кай",
    blurb: "Метки и стрелы. Добивает всех, на кого указал.",
    hp: 68,
    unlock: 320,
    starter: [...reps("h_strike", 4), ...reps("h_defend", 4), "h_mark", "h_volley"],
  },
];

export const HERO_CARDS: CardDef[] = [
  // Жрец
  c("p_strike", "Луч света", "attack", 1, "priest", "basic", "enemy", "Нанесите 6 урона.", "Нанесите 9 урона.", [dmg(6)], [dmg(9)]),
  c("p_defend", "Покров", "skill", 1, "priest", "basic", "none", "Получите 5 блока.", "Получите 8 блока.", [block(5)], [block(8)]),
  c("p_smite", "Кара", "attack", 1, "priest", "common", "enemy", "Нанесите 5 урона. Восстановите 2 здоровья.", "Нанесите 7 урона. Восстановите 3 здоровья.", [dmg(5), heal(2)], [dmg(7), heal(3)]),
  c("p_prayer", "Молитва", "skill", 1, "priest", "common", "none", "Восстановите 4 здоровья и получите 4 блока.", "Восстановите 6 здоровья и получите 6 блока.", [heal(4), block(4)], [heal(6), block(6)]),
  c("p_vow", "Обет", "skill", 1, "priest", "uncommon", "none", "Получите 6 блока и наложите 1 слабость всем.", "Получите 9 блока и наложите 2 слабости всем.", [block(6), { t: "weak", n: 1, to: "all" }], [block(9), { t: "weak", n: 2, to: "all" }]),
  c("p_flame", "Священное пламя", "attack", 2, "priest", "uncommon", "none", "Нанесите 7 урона всем врагам.", "Нанесите 10 урона всем врагам.", [dmg(7, "all")], [dmg(10, "all")]),
  c("p_hymn", "Гимн", "skill", 1, "priest", "uncommon", "none", "Восстановите 6 здоровья. Сожгите.", "Восстановите 9 здоровья. Сожгите.", [heal(6), { t: "exhaust" }], [heal(9), { t: "exhaust" }]),
  c("p_judge", "Приговор", "attack", 1, "priest", "common", "enemy", "Нанесите 6 урона, ещё 6, если у вас есть блок.", "Нанесите 8 урона, ещё 8, если у вас есть блок.", [{ t: "dmgIfBlock", n: 6, bonus: 6 }], [{ t: "dmgIfBlock", n: 8, bonus: 8 }]),
  c("p_holy", "Святость", "power", 2, "priest", "rare", "none", "Получите 2 ловкости и 1 силы.", "Получите 3 ловкости и 1 силы.", [{ t: "dex", n: 2 }, { t: "str", n: 1, who: "self" }], [{ t: "dex", n: 3 }, { t: "str", n: 1, who: "self" }], 1),
  c("p_dawn", "Рассвет", "attack", 2, "priest", "rare", "none", "Нанесите 12 урона всем врагам и восстановите 3 здоровья.", "Нанесите 16 урона всем врагам и восстановите 4 здоровья.", [dmg(12, "all"), heal(3)], [dmg(16, "all"), heal(4)]),
  c("p_mend", "Перевязка", "skill", 0, "priest", "common", "none", "Восстановите 3 здоровья и возьмите 1 карту.", "Восстановите 5 здоровья и возьмите 1 карту.", [heal(3), { t: "draw", n: 1 }], [heal(5), { t: "draw", n: 1 }]),
  c("p_dome", "Купол", "skill", 2, "priest", "uncommon", "none", "Получите 16 блока и восстановите 2 здоровья.", "Получите 22 блока и восстановите 3 здоровья.", [block(16), heal(2)], [block(22), heal(3)]),
  // Охотник
  c("h_strike", "Выстрел", "attack", 1, "hunter", "basic", "enemy", "Нанесите 6 урона.", "Нанесите 9 урона.", [dmg(6)], [dmg(9)]),
  c("h_defend", "Укрытие", "skill", 1, "hunter", "basic", "none", "Получите 5 блока.", "Получите 8 блока.", [block(5)], [block(8)]),
  c("h_mark", "Метка", "skill", 1, "hunter", "common", "enemy", "Наложите 2 уязвимости и получите 3 блока.", "Наложите 3 уязвимости и получите 5 блока.", [{ t: "vuln", n: 2, to: "enemy" }, block(3)], [{ t: "vuln", n: 3, to: "enemy" }, block(5)]),
  c("h_volley", "Залп", "attack", 1, "hunter", "common", "enemy", "Нанесите 3 урона трижды.", "Нанесите 4 урона трижды.", [dmg(3, "enemy", 3)], [dmg(4, "enemy", 3)]),
  c("h_snare", "Силки", "skill", 1, "hunter", "common", "none", "Наложите 1 слабость и 1 уязвимость всем врагам.", "Наложите 2 слабости и 2 уязвимости всем врагам.", [{ t: "weak", n: 1, to: "all" }, { t: "vuln", n: 1, to: "all" }], [{ t: "weak", n: 2, to: "all" }, { t: "vuln", n: 2, to: "all" }]),
  c("h_trap", "Капкан", "attack", 1, "hunter", "uncommon", "enemy", "Нанесите 5 урона и наложите 3 отравления.", "Нанесите 7 урона и наложите 4 отравления.", [dmg(5), { t: "poison", n: 3, to: "enemy" }], [dmg(7), { t: "poison", n: 4, to: "enemy" }]),
  c("h_rain", "Град стрел", "attack", 2, "hunter", "uncommon", "none", "Нанесите 5 урона всем врагам дважды.", "Нанесите 7 урона всем врагам дважды.", [dmg(5, "all", 2)], [dmg(7, "all", 2)]),
  c("h_hunt", "Охота", "attack", 1, "hunter", "uncommon", "enemy", "Нанесите 8 урона и возьмите 1 карту.", "Нанесите 11 урона и возьмите 1 карту.", [dmg(8), { t: "draw", n: 1 }], [dmg(11), { t: "draw", n: 1 }]),
  c("h_eye", "Хищный взгляд", "power", 1, "hunter", "rare", "none", "Получите 2 силы.", "Получите 3 силы.", [{ t: "str", n: 2, who: "self" }], [{ t: "str", n: 3, who: "self" }]),
  c("h_kill", "Добивание", "attack", 2, "hunter", "rare", "enemy", "Нанесите 14 урона. 24, если у врага не больше 40% здоровья.", "Нанесите 18 урона. 30, если у врага не больше 40% здоровья.", [{ t: "execute", low: 14, high: 24, pct: 0.4 }], [{ t: "execute", low: 18, high: 30, pct: 0.4 }]),
  c("h_roll", "Перекат", "skill", 0, "hunter", "common", "none", "Получите 5 блока.", "Получите 7 блока.", [block(5)], [block(7)]),
  c("h_smoke", "Дымовая стрела", "attack", 1, "hunter", "common", "enemy", "Нанесите 4 урона и наложите 1 слабость.", "Нанесите 6 урона и наложите 2 слабости.", [dmg(4), { t: "weak", n: 1, to: "enemy" }], [dmg(6), { t: "weak", n: 2, to: "enemy" }]),
];

const atk = (d: number, hits?: number): Intent => ({ k: "atk", dmg: d, ...(hits ? { hits } : {}) });

/** Новые мобы и элиты для каждой локации. Арт у них перекрашенный, см. art.ts. */
export const MORE_FOES: FoeDef[] = [
  { id: "bogwolf", name: "Болотный волк", hp: 36, pattern: [atk(8), { k: "atkdeb", dmg: 6, weak: 1 }, { k: "blk", n: 7 }, atk(12)] },
  { id: "sporevine", name: "Спороносный ползун", hp: 28, pattern: [{ k: "deb", poison: 3 }, atk(8), { k: "atkblk", dmg: 6, blk: 6 }, atk(10)] },
  { id: "cliffbeetle", name: "Валунный жук", hp: 40, pattern: [{ k: "blk", n: 10 }, atk(9), atk(12)] },
  { id: "elite1b", name: "Матёрый вожак", hp: 96, pattern: [atk(12, 2), { k: "buff", str: 2 }, atk(20), { k: "atkdeb", dmg: 10, vuln: 2 }] },
  { id: "rustdrown", name: "Ржавый утопленник", hp: 50, pattern: [atk(11), { k: "deb", weak: 2 }, atk(14), { k: "blk", n: 10 }] },
  { id: "tidewisp", name: "Приливный светляк", hp: 24, pattern: [atk(7), { k: "atkdeb", dmg: 6, weak: 1 }, { k: "buff", str: 2 }] },
  { id: "bonevet", name: "Костяной ветеран", hp: 44, pattern: [atk(15), atk(7, 2), { k: "deb", vuln: 2 }, atk(17)] },
  { id: "elite2b", name: "Старший утопленник", hp: 128, pattern: [atk(16), { k: "atkdeb", dmg: 10, poison: 4 }, { k: "buff", str: 2, blk: 14 }, atk(12, 2), atk(22)] },
  { id: "charguard", name: "Обугленный страж", hp: 64, pattern: [{ k: "atkblk", dmg: 12, blk: 10 }, atk(17), { k: "blk", n: 14 }, atk(19)] },
  { id: "firebes", name: "Огненный бес", hp: 40, pattern: [atk(7, 2), { k: "deb", weak: 2 }, atk(16), atk(6, 3)] },
  { id: "shardgolem", name: "Осколочный голем", hp: 82, pattern: [{ k: "blk", n: 18 }, atk(20), { k: "buff", str: 2 }, atk(12, 2)] },
  { id: "elite3b", name: "Палач-ветеран", hp: 148, pattern: [atk(18), atk(10, 2), { k: "deb", vuln: 2 }, { k: "buff", str: 3 }, atk(24)] },
  { id: "snowbear", name: "Снежный медведь", hp: 96, pattern: [atk(16), { k: "blk", n: 14 }, atk(10, 2), atk(22)] },
  { id: "frostimp", name: "Ледяной бес", hp: 44, pattern: [atk(8, 2), { k: "deb", weak: 2, vuln: 1 }, atk(18)] },
  { id: "coalwolf", name: "Угольный волк", hp: 80, pattern: [atk(18), { k: "atkdeb", dmg: 12, weak: 1 }, { k: "blk", n: 14 }, atk(22)] },
  { id: "forgebeetle", name: "Кузнечный жук", hp: 90, pattern: [{ k: "blk", n: 22 }, atk(18), { k: "atkdeb", dmg: 12, poison: 4 }, atk(24)] },
];

const e = (id: string, name: string, tier: Encounter["tier"], act: number, foes: string[]): Encounter => ({ id, name, tier, act, foes });
export const MORE_ENCOUNTERS: Encounter[] = [
  e("a1-bog", "Болотный волк", "normal", 1, ["bogwolf"]),
  e("a1-spore", "Ползун и жук", "normal", 1, ["sporevine", "cliffbeetle"]),
  e("a1-cliff", "Валунный жук", "normal", 1, ["cliffbeetle"]),
  e("a1-elite2", "Матёрый вожак", "elite", 1, ["elite1b"]),
  e("a2-rust", "Ржавый утопленник", "normal", 2, ["rustdrown"]),
  e("a2-tide", "Приливные светляки", "normal", 2, ["tidewisp", "tidewisp"]),
  e("a2-vet", "Костяной ветеран", "normal", 2, ["bonevet"]),
  e("a2-elite2", "Старший утопленник", "elite", 2, ["elite2b"]),
  e("a3-char", "Обугленный страж", "normal", 3, ["charguard"]),
  e("a3-fire", "Два огненных беса", "normal", 3, ["firebes", "firebes"]),
  e("a3-shard", "Осколочный голем", "normal", 3, ["shardgolem"]),
  e("a3-elite2", "Палач-ветеран", "elite", 3, ["elite3b"]),
  e("a4-bear", "Снежный медведь", "normal", 4, ["snowbear"]),
  e("a4-impduo", "Ледяные бесы", "normal", 4, ["frostimp", "frostimp"]),
  e("a5-coal", "Угольный волк", "normal", 5, ["coalwolf"]),
  e("a5-forge", "Кузнечный жук и волк", "normal", 5, ["forgebeetle", "coalwolf"]),
];
