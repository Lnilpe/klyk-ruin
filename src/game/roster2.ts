import type { CardDef, Encounter, FoeDef, Intent, Op } from "./types";
import type { ClassDef } from "./data";

type K = CardDef["classId"];
const c = (
  id: string, name: string, type: CardDef["type"], cost: number, classId: K, rarity: CardDef["rarity"], target: CardDef["target"],
  desc: string, upDesc: string, ops: Op[], upOps: Op[], upCost?: number,
): CardDef => ({ id, name, type, cost, classId, rarity, target, desc, upDesc, ops, upOps, ...(upCost != null ? { upCost } : {}) });
const dmg = (n: number, to: "enemy" | "all" | "random" = "enemy", hits?: number): Op => ({ t: "dmg", n, to, ...(hits ? { hits } : {}) });
const block = (n: number): Op => ({ t: "block", n });
const heal = (n: number): Op => ({ t: "heal", n });
const draw = (n: number): Op => ({ t: "draw", n });
const reps = (id: string, n: number) => Array.from({ length: n }, () => id);

export const HERO2_CLASSES: ClassDef[] = [
  { id: "monk", name: "Монах", title: "Тао", blurb: "Быстрые руки и ловкость. Много мелких ударов и блока.", hp: 72, unlock: 400,
    starter: [...reps("k_strike", 4), ...reps("k_defend", 4), "k_palm", "k_flow"] },
  { id: "necro", name: "Некромант", title: "Морвен", blurb: "Яд, гниль и сделки со смертью. Платит здоровьем за силу.", hp: 58, unlock: 520,
    starter: [...reps("n_strike", 4), ...reps("n_defend", 4), "n_curse", "n_drain"] },
];

export const HERO2_CARDS: CardDef[] = [
  // Монах
  c("k_strike", "Удар ладони", "attack", 1, "monk", "basic", "enemy", "Нанесите 6 урона.", "Нанесите 9 урона.", [dmg(6)], [dmg(9)]),
  c("k_defend", "Глухая оборона", "skill", 1, "monk", "basic", "none", "Получите 5 блока.", "Получите 8 блока.", [block(5)], [block(8)]),
  c("k_palm", "Открытая ладонь", "attack", 1, "monk", "common", "enemy", "Нанесите 4 урона дважды и получите 2 блока.", "Нанесите 5 урона дважды и получите 3 блока.", [dmg(4, "enemy", 2), block(2)], [dmg(5, "enemy", 2), block(3)]),
  c("k_flow", "Поток", "skill", 0, "monk", "common", "none", "Получите 3 блока и возьмите 1 карту.", "Получите 5 блока и возьмите 1 карту.", [block(3), draw(1)], [block(5), draw(1)]),
  c("k_breath", "Дыхание", "skill", 1, "monk", "common", "none", "Получите 6 блока и возьмите 1 карту.", "Получите 8 блока и возьмите 1 карту.", [block(6), draw(1)], [block(8), draw(1)]),
  c("k_inner", "Внутренний покой", "skill", 1, "monk", "common", "none", "Восстановите 3 здоровья и получите 6 блока.", "Восстановите 5 здоровья и получите 8 блока.", [heal(3), block(6)], [heal(5), block(8)]),
  c("k_whirl", "Вихрь ударов", "attack", 2, "monk", "uncommon", "none", "Нанесите 6 урона всем врагам дважды.", "Нанесите 8 урона всем врагам дважды.", [dmg(6, "all", 2)], [dmg(8, "all", 2)]),
  c("k_focus", "Фокус", "skill", 1, "monk", "uncommon", "none", "Получите 2 ловкости.", "Получите 3 ловкости.", [{ t: "dex", n: 2 }], [{ t: "dex", n: 3 }]),
  c("k_iron", "Железная кожа", "skill", 2, "monk", "uncommon", "none", "Получите 18 блока.", "Получите 24 блока.", [block(18)], [block(24)]),
  c("k_dragon", "Удар дракона", "attack", 2, "monk", "uncommon", "enemy", "Нанесите 14 урона и наложите 1 уязвимость.", "Нанесите 18 урона и наложите 2 уязвимости.", [dmg(14), { t: "vuln", n: 1, to: "enemy" }], [dmg(18), { t: "vuln", n: 2, to: "enemy" }]),
  c("k_zen", "Просветление", "power", 2, "monk", "rare", "none", "Получите 1 силы и 2 ловкости.", "Получите 1 силы и 2 ловкости.", [{ t: "str", n: 1, who: "self" }, { t: "dex", n: 2 }], [{ t: "str", n: 1, who: "self" }, { t: "dex", n: 2 }], 1),
  c("k_thousand", "Тысяча ударов", "attack", 2, "monk", "rare", "enemy", "Нанесите 3 урона шесть раз.", "Нанесите 4 урона шесть раз.", [dmg(3, "enemy", 6)], [dmg(4, "enemy", 6)]),
  // Некромант
  c("n_strike", "Костяной шип", "attack", 1, "necro", "basic", "enemy", "Нанесите 6 урона.", "Нанесите 9 урона.", [dmg(6)], [dmg(9)]),
  c("n_defend", "Костяной щит", "skill", 1, "necro", "basic", "none", "Получите 5 блока.", "Получите 8 блока.", [block(5)], [block(8)]),
  c("n_curse", "Проклятие", "skill", 1, "necro", "common", "enemy", "Наложите 5 отравления и 1 слабость.", "Наложите 7 отравления и 1 слабость.", [{ t: "poison", n: 5, to: "enemy" }, { t: "weak", n: 1, to: "enemy" }], [{ t: "poison", n: 7, to: "enemy" }, { t: "weak", n: 1, to: "enemy" }]),
  c("n_drain", "Иссушение", "attack", 1, "necro", "common", "enemy", "Нанесите 4 урона, наложите 2 отравления, восстановите 2 здоровья.", "Нанесите 6 урона, наложите 3 отравления, восстановите 3 здоровья.", [dmg(4), { t: "poison", n: 2, to: "enemy" }, heal(2)], [dmg(6), { t: "poison", n: 3, to: "enemy" }, heal(3)]),
  c("n_bonewall", "Стена костей", "skill", 1, "necro", "common", "none", "Получите 8 блока и наложите 2 отравления всем.", "Получите 11 блока и наложите 3 отравления всем.", [block(8), { t: "poison", n: 2, to: "all" }], [block(11), { t: "poison", n: 3, to: "all" }]),
  c("n_dash", "Рывок мертвеца", "attack", 1, "necro", "common", "enemy", "Нанесите 9 урона. Потеряйте 2 здоровья.", "Нанесите 13 урона. Потеряйте 2 здоровья.", [dmg(9), { t: "loseHp", n: 2 }], [dmg(13), { t: "loseHp", n: 2 }]),
  c("n_plague", "Чума", "skill", 2, "necro", "uncommon", "none", "Наложите 6 отравления всем врагам.", "Наложите 9 отравления всем врагам.", [{ t: "poison", n: 6, to: "all" }], [{ t: "poison", n: 9, to: "all" }]),
  c("n_pact", "Тёмная сделка", "skill", 0, "necro", "uncommon", "none", "Потеряйте 3 здоровья. Получите 2 энергии.", "Потеряйте 2 здоровья. Получите 2 энергии.", [{ t: "loseHp", n: 3 }, { t: "energy", n: 2 }], [{ t: "loseHp", n: 2 }, { t: "energy", n: 2 }]),
  c("n_harvest", "Жатва", "attack", 1, "necro", "uncommon", "enemy", "Нанесите 6 урона, ещё 7, если враг отравлен.", "Нанесите 8 урона, ещё 9, если враг отравлен.", [{ t: "dmgIfPoison", n: 6, bonus: 7 }], [{ t: "dmgIfPoison", n: 8, bonus: 9 }]),
  c("n_rot", "Гниение", "skill", 1, "necro", "rare", "enemy", "Удвойте отравление, если его нет — наложите 3.", "Удвойте отравление, если его нет — наложите 4.", [{ t: "doublePoison", floor: 3 }], [{ t: "doublePoison", floor: 4 }]),
  c("n_lich", "Могильный холод", "power", 1, "necro", "rare", "none", "Получите 2 силы. Потеряйте 4 здоровья.", "Получите 3 силы. Потеряйте 4 здоровья.", [{ t: "str", n: 2, who: "self" }, { t: "loseHp", n: 4 }], [{ t: "str", n: 3, who: "self" }, { t: "loseHp", n: 4 }]),
  c("n_wave", "Волна смерти", "attack", 2, "necro", "rare", "none", "Нанесите 10 урона всем врагам и наложите 3 отравления всем.", "Нанесите 14 урона всем врагам и наложите 4 отравления всем.", [dmg(10, "all"), { t: "poison", n: 3, to: "all" }], [dmg(14, "all"), { t: "poison", n: 4, to: "all" }]),
];

const atk = (d: number, hits?: number): Intent => ({ k: "atk", dmg: d, ...(hits ? { hits } : {}) });
export const MORE2_FOES: FoeDef[] = [
  { id: "thornwolf", name: "Терновый волк", hp: 38, pattern: [atk(9), { k: "atkdeb", dmg: 7, vuln: 1 }, atk(11), { k: "blk", n: 8 }] },
  { id: "hollowvine", name: "Дуплистый ползун", hp: 32, pattern: [{ k: "atkdeb", dmg: 6, poison: 2 }, { k: "blk", n: 9 }, atk(11)] },
  { id: "glowbug", name: "Светлячок-кусака", hp: 20, pattern: [atk(5), atk(6), { k: "buff", str: 1 }] },
  { id: "bilge", name: "Трюмный утопленник", hp: 54, pattern: [atk(12), { k: "blk", n: 12 }, atk(9, 2), { k: "deb", weak: 1, vuln: 1 }] },
  { id: "ooze", name: "Слизь-пловец", hp: 60, pattern: [{ k: "atkdeb", dmg: 8, poison: 3 }, { k: "blk", n: 12 }, atk(14)] },
  { id: "ghosthand", name: "Призрачный служка", hp: 40, pattern: [atk(10), { k: "deb", weak: 2, vuln: 1 }, atk(13)] },
  { id: "ashpriest", name: "Пепельный жрец", hp: 56, pattern: [{ k: "buff", str: 2, blk: 8 }, atk(15), { k: "atkdeb", dmg: 10, weak: 2 }, atk(18)] },
  { id: "cinderimp", name: "Тлеющий бес", hp: 38, pattern: [atk(6, 3), { k: "deb", vuln: 2 }, atk(15)] },
  { id: "obsidian", name: "Обсидиановый страж", hp: 92, pattern: [{ k: "blk", n: 22 }, atk(19), { k: "atkblk", dmg: 11, blk: 12 }, atk(23)] },
  { id: "icedrown", name: "Ледяной утопленник", hp: 70, pattern: [atk(15), { k: "deb", weak: 2 }, atk(11, 2), { k: "blk", n: 14 }] },
  { id: "frostarcher", name: "Иней-стрелок", hp: 56, pattern: [atk(17), atk(8, 2), { k: "deb", vuln: 2 }, atk(20)] },
  { id: "elite4b", name: "Ледяной палач", hp: 170, pattern: [atk(20), atk(11, 2), { k: "buff", str: 2, blk: 16 }, { k: "deb", weak: 2, vuln: 2 }, atk(28)] },
  { id: "bloodarcher", name: "Кровавый стрелок", hp: 70, pattern: [atk(20), atk(9, 2), { k: "deb", weak: 2 }, atk(24)] },
  { id: "magmaslime", name: "Магмовый слизень", hp: 104, pattern: [{ k: "atkdeb", dmg: 12, poison: 4 }, { k: "blk", n: 20 }, atk(22), { k: "buff", str: 2 }] },
  { id: "elite5b", name: "Капитан копей", hp: 210, pattern: [atk(26), atk(14, 2), { k: "buff", str: 3, blk: 18 }, { k: "deb", weak: 2, vuln: 2 }, atk(32)] },
];

const e = (id: string, name: string, tier: Encounter["tier"], act: number, foes: string[]): Encounter => ({ id, name, tier, act, foes });
export const MORE2_ENCOUNTERS: Encounter[] = [
  e("a1-thorn", "Терновый волк", "normal", 1, ["thornwolf"]),
  e("a1-hollow", "Ползун и светлячки", "normal", 1, ["hollowvine", "glowbug", "glowbug"]),
  e("a2-bilge", "Трюмный утопленник", "normal", 2, ["bilge"]),
  e("a2-ooze", "Слизь и служка", "normal", 2, ["ooze", "ghosthand"]),
  e("a3-ashpriest", "Пепельный жрец", "normal", 3, ["ashpriest"]),
  e("a3-cinder", "Тлеющие бесы", "normal", 3, ["cinderimp", "cinderimp"]),
  e("a3-obsidian", "Обсидиановый страж", "normal", 3, ["obsidian"]),
  e("a4-icedrown", "Ледяной утопленник", "normal", 4, ["icedrown"]),
  e("a4-archer", "Иней-стрелок и бес", "normal", 4, ["frostarcher", "frostimp"]),
  e("a4-elite2", "Ледяной палач", "elite", 4, ["elite4b"]),
  e("a5-archer", "Кровавый стрелок", "normal", 5, ["bloodarcher"]),
  e("a5-magma", "Магмовый слизень", "normal", 5, ["magmaslime"]),
  e("a5-elite2", "Капитан копей", "elite", 5, ["elite5b"]),
];
