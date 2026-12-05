import { ACT67_ENCOUNTERS, ACT67_FOES } from "./roster3";
import { HERO2_CARDS, HERO2_CLASSES, MORE2_ENCOUNTERS, MORE2_FOES } from "./roster2";
import { HERO_CARDS, HERO_CLASSES, MORE_ENCOUNTERS, MORE_FOES } from "./heroes";
import { EXTRA_ACTS, EXTRA_ENCOUNTERS, EXTRA_FOES, TROPHIES } from "./extra";
import type {
  CardDef,
  ClassId,
  Encounter,
  FoeDef,
  Intent,
  Rarity,
} from "./types";

const dmg = (
  n: number,
  to: "enemy" | "all" | "random" = "enemy",
  hits?: number,
): CardDef["ops"][number] => ({ t: "dmg", n, to, ...(hits ? { hits } : {}) });

export const CARDS: CardDef[] = [
  card("g_strike", "Удар клыка", "attack", 1, "guard", "basic", "enemy", "Нанесите 6 урона.", "Нанесите 9 урона.", [dmg(6)], [dmg(9)]),
  card("g_defend", "Стойка", "skill", 1, "guard", "basic", "none", "Получите 5 блока.", "Получите 8 блока.", [{ t: "block", n: 5 }], [{ t: "block", n: 8 }]),
  card("g_bash", "Удар щитом", "attack", 1, "guard", "common", "enemy", "Нанесите 4 урона. Получите 4 блока.", "Нанесите 6 урона. Получите 7 блока.", [dmg(4), { t: "block", n: 4 }], [dmg(6), { t: "block", n: 7 }]),
  card("g_oath", "Клятва", "skill", 1, "guard", "uncommon", "none", "Получите 9 блока. Сожгите.", "Получите 13 блока. Сожгите.", [{ t: "block", n: 9 }, { t: "exhaust" }], [{ t: "block", n: 13 }, { t: "exhaust" }]),
  card("g_rush", "Таран", "attack", 2, "guard", "common", "enemy", "Нанесите 13 урона.", "Нанесите 17 урона.", [dmg(13)], [dmg(17)]),
  card("g_wall", "Железная стена", "skill", 2, "guard", "common", "none", "Получите 13 блока.", "Получите 18 блока.", [{ t: "block", n: 13 }], [{ t: "block", n: 18 }]),
  card("g_taunt", "Провокация", "skill", 1, "guard", "uncommon", "enemy", "Наложите 2 уязвимости. Получите 4 блока.", "Наложите 3 уязвимости. Получите 7 блока.", [{ t: "vuln", n: 2, to: "enemy" }, { t: "block", n: 4 }], [{ t: "vuln", n: 3, to: "enemy" }, { t: "block", n: 7 }]),
  card("g_bastion", "Бастион", "power", 2, "guard", "rare", "none", "Получите 2 ловкости.", "Получите 3 ловкости.", [{ t: "dex", n: 2 }], [{ t: "dex", n: 3 }]),
  card("g_crush", "Сокрушение", "attack", 1, "guard", "uncommon", "enemy", "Нанесите 7 урона. Если у вас есть блок — ещё 6.", "Нанесите 9 урона. Если есть блок — ещё 8.", [{ t: "dmgIfBlock", n: 7, bonus: 6 }], [{ t: "dmgIfBlock", n: 9, bonus: 8 }]),
  card("g_ram", "Раскол строя", "attack", 1, "guard", "common", "none", "Нанесите 6 урона всем врагам.", "Нанесите 9 урона всем врагам.", [dmg(6, "all")], [dmg(9, "all")]),
  card("g_wind", "Второй ветер", "skill", 1, "guard", "uncommon", "none", "Получите 6 блока. Возьмите 1 карту.", "Получите 8 блока. Возьмите 2 карты.", [{ t: "block", n: 6 }, { t: "draw", n: 1 }], [{ t: "block", n: 8 }, { t: "draw", n: 2 }]),
  card("g_counter", "Контратака", "attack", 1, "guard", "common", "enemy", "Нанесите 5 урона дважды.", "Нанесите 7 урона дважды.", [dmg(5, "enemy", 2)], [dmg(7, "enemy", 2)]),

  card("b_strike", "Разрез", "attack", 1, "blade", "basic", "enemy", "Нанесите 6 урона.", "Нанесите 9 урона.", [dmg(6)], [dmg(9)]),
  card("b_defend", "Уклон", "skill", 1, "blade", "basic", "none", "Получите 5 блока.", "Получите 8 блока.", [{ t: "block", n: 5 }], [{ t: "block", n: 8 }]),
  card("b_twin", "Двойной разрез", "attack", 1, "blade", "common", "enemy", "Нанесите 4 урона дважды.", "Нанесите 5 урона дважды.", [dmg(4, "enemy", 2)], [dmg(5, "enemy", 2)]),
  card("b_lunge", "Выпад", "attack", 1, "blade", "common", "enemy", "Нанесите 9 урона.", "Нанесите 13 урона.", [dmg(9)], [dmg(13)]),
  card("b_whirl", "Вихрь", "attack", 2, "blade", "uncommon", "enemy", "Нанесите 4 урона трижды.", "Нанесите 5 урона трижды.", [dmg(4, "enemy", 3)], [dmg(5, "enemy", 3)]),
  card("b_bleed", "Кровопуск", "attack", 1, "blade", "common", "enemy", "Нанесите 7 урона. Наложите 1 уязвимость.", "Нанесите 10 урона. Наложите 2 уязвимости.", [dmg(7), { t: "vuln", n: 1, to: "enemy" }], [dmg(10), { t: "vuln", n: 2, to: "enemy" }]),
  card("b_execute", "Казнь", "attack", 2, "blade", "rare", "enemy", "Нанесите 12 урона. 20, если у врага не больше половины здоровья.", "Нанесите 14 урона. 26, если у врага не больше половины здоровья.", [{ t: "execute", low: 12, high: 20, pct: 0.5 }], [{ t: "execute", low: 14, high: 26, pct: 0.5 }]),
  card("b_rage", "Ярость", "attack", 1, "blade", "uncommon", "enemy", "Нанесите 6 урона. Получите 1 силы.", "Нанесите 8 урона. Получите 2 силы.", [dmg(6), { t: "str", n: 1, who: "self" }], [dmg(8), { t: "str", n: 2, who: "self" }]),
  card("b_cleave", "Рассечение", "attack", 1, "blade", "common", "none", "Нанесите 7 урона всем врагам.", "Нанесите 10 урона всем врагам.", [dmg(7, "all")], [dmg(10, "all")]),
  card("b_dodge", "Скольжение", "skill", 1, "blade", "common", "none", "Получите 8 блока. Возьмите 1 карту.", "Получите 11 блока. Возьмите 1 карту.", [{ t: "block", n: 8 }, { t: "draw", n: 1 }], [{ t: "block", n: 11 }, { t: "draw", n: 1 }]),
  card("b_trance", "Боевой транс", "power", 1, "blade", "rare", "none", "Получите 2 силы.", "Получите 3 силы.", [{ t: "str", n: 2, who: "self" }], [{ t: "str", n: 3, who: "self" }]),
  card("b_edge", "Кромка", "attack", 0, "blade", "uncommon", "enemy", "Нанесите 4 урона. Сожгите.", "Нанесите 8 урона. Сожгите.", [dmg(4), { t: "exhaust" }], [dmg(8), { t: "exhaust" }]),

  card("s_strike", "Укол", "attack", 1, "shadow", "basic", "enemy", "Нанесите 5 урона.", "Нанесите 8 урона.", [dmg(5)], [dmg(8)]),
  card("s_defend", "Плащ", "skill", 1, "shadow", "basic", "none", "Получите 5 блока.", "Получите 8 блока.", [{ t: "block", n: 5 }], [{ t: "block", n: 8 }]),
  card("s_dagger", "Отравленный кинжал", "attack", 1, "shadow", "common", "enemy", "Нанесите 3 урона. Наложите 4 отравления.", "Нанесите 4 урона. Наложите 6 отравления.", [dmg(3), { t: "poison", n: 4, to: "enemy" }], [dmg(4), { t: "poison", n: 6, to: "enemy" }]),
  card("s_smoke", "Дымовая завеса", "skill", 1, "shadow", "common", "enemy", "Получите 7 блока. Наложите 1 слабость.", "Получите 10 блока. Наложите 2 слабости.", [{ t: "block", n: 7 }, { t: "weak", n: 1, to: "enemy" }], [{ t: "block", n: 10 }, { t: "weak", n: 2, to: "enemy" }]),
  card("s_cloud", "Чумное облако", "skill", 2, "shadow", "uncommon", "enemy", "Наложите 7 отравления.", "Наложите 10 отравления.", [{ t: "poison", n: 7, to: "enemy" }], [{ t: "poison", n: 10, to: "enemy" }]),
  card("s_back", "Удар в спину", "attack", 1, "shadow", "uncommon", "enemy", "Нанесите 6 урона. Ещё 7, если враг отравлен.", "Нанесите 8 урона. Ещё 9, если враг отравлен.", [{ t: "dmgIfPoison", n: 6, bonus: 7 }], [{ t: "dmgIfPoison", n: 8, bonus: 9 }]),
  card("s_hemo", "Гемотоксин", "skill", 1, "shadow", "common", "enemy", "Наложите 3 отравления. Возьмите 1 карту.", "Наложите 5 отравления. Возьмите 1 карту.", [{ t: "poison", n: 3, to: "enemy" }, { t: "draw", n: 1 }], [{ t: "poison", n: 5, to: "enemy" }, { t: "draw", n: 1 }]),
  card("s_fade", "Исчезновение", "skill", 1, "shadow", "uncommon", "none", "Получите 12 блока. Сожгите.", "Получите 16 блока. Сожгите.", [{ t: "block", n: 12 }, { t: "exhaust" }], [{ t: "block", n: 16 }, { t: "exhaust" }]),
  card("s_stealth", "Скрытность", "power", 2, "shadow", "rare", "none", "Получите 1 силы и 1 ловкость.", "Получите 2 силы и 1 ловкость.", [{ t: "str", n: 1, who: "self" }, { t: "dex", n: 1 }], [{ t: "str", n: 2, who: "self" }, { t: "dex", n: 1 }]),
  card("s_double", "Двойной яд", "skill", 1, "shadow", "rare", "enemy", "Удвойте отравление. Если его нет — наложите 2.", "Удвойте отравление. Если его нет — наложите 4.", [{ t: "doublePoison", floor: 2 }], [{ t: "doublePoison", floor: 4 }]),
  card("s_step", "Теневой шаг", "skill", 1, "shadow", "common", "none", "Возьмите 2 карты. Получите 4 блока.", "Возьмите 3 карты. Получите 6 блока.", [{ t: "draw", n: 2 }, { t: "block", n: 4 }], [{ t: "draw", n: 3 }, { t: "block", n: 6 }]),
  card("s_night", "Клык ночи", "attack", 2, "shadow", "uncommon", "enemy", "Нанесите 5 урона. Наложите 4 отравления.", "Нанесите 7 урона. Наложите 6 отравления.", [dmg(5), { t: "poison", n: 4, to: "enemy" }], [dmg(7), { t: "poison", n: 6, to: "enemy" }]),

  card("m_spark", "Искра", "attack", 1, "mage", "basic", "enemy", "Нанесите 6 урона.", "Нанесите 9 урона.", [dmg(6)], [dmg(9)]),
  card("m_ward", "Барьер", "skill", 1, "mage", "basic", "none", "Получите 5 блока.", "Получите 8 блока.", [{ t: "block", n: 5 }], [{ t: "block", n: 8 }]),
  card("m_orb", "Огненный шар", "attack", 2, "mage", "common", "enemy", "Нанесите 12 урона.", "Нанесите 16 урона.", [dmg(12)], [dmg(16)]),
  card("m_channel", "Канал", "skill", 1, "mage", "common", "none", "Получите 1 энергию. Возьмите 1 карту.", "Получите 2 энергии. Возьмите 1 карту.", [{ t: "energy", n: 1 }, { t: "draw", n: 1 }], [{ t: "energy", n: 2 }, { t: "draw", n: 1 }]),
  card("m_chain", "Цепная молния", "attack", 1, "mage", "uncommon", "none", "Нанесите 6 урона всем. Ещё 4 случайному врагу.", "Нанесите 8 урона всем. Ещё 6 случайному врагу.", [dmg(6, "all"), dmg(4, "random")], [dmg(8, "all"), dmg(6, "random")]),
  card("m_flash", "Вспышка", "attack", 1, "mage", "common", "enemy", "Нанесите 5 урона дважды.", "Нанесите 7 урона дважды.", [dmg(5, "enemy", 2)], [dmg(7, "enemy", 2)]),
  card("m_med", "Медитация", "skill", 1, "mage", "common", "none", "Возьмите 2 карты.", "Возьмите 3 карты.", [{ t: "draw", n: 2 }], [{ t: "draw", n: 3 }]),
  card("m_rune", "Руна мощи", "power", 1, "mage", "rare", "none", "Получите 2 силы.", "Получите 3 силы.", [{ t: "str", n: 2, who: "self" }], [{ t: "str", n: 3, who: "self" }]),
  card("m_burn", "Испепеление", "attack", 3, "mage", "rare", "enemy", "Нанесите 22 урона.", "Стоит 2. Нанесите 26 урона.", [dmg(22)], [dmg(26)], 2),
  card("m_over", "Перегрузка", "attack", 0, "mage", "uncommon", "enemy", "Нанесите 9 урона. Потеряйте 2 здоровья.", "Нанесите 13 урона. Потеряйте 1 здоровье.", [dmg(9), { t: "loseHp", n: 2 }], [dmg(13), { t: "loseHp", n: 1 }]),
  card("m_shield", "Магический щит", "skill", 2, "mage", "common", "none", "Получите 14 блока.", "Получите 19 блока.", [{ t: "block", n: 14 }], [{ t: "block", n: 19 }]),
  card("m_storm", "Искра бури", "attack", 1, "mage", "uncommon", "none", "Нанесите 4 урона всем дважды.", "Нанесите 6 урона всем дважды.", [dmg(4, "all", 2)], [dmg(6, "all", 2)]),

  card("c_insight", "Прозрение", "skill", 1, "any", "uncommon", "none", "Возьмите 2 карты.", "Возьмите 3 карты.", [{ t: "draw", n: 2 }], [{ t: "draw", n: 3 }]),
  card("c_flex", "Гибкость", "skill", 1, "any", "common", "none", "Получите 6 блока. Возьмите 1 карту.", "Получите 9 блока. Возьмите 1 карту.", [{ t: "block", n: 6 }, { t: "draw", n: 1 }], [{ t: "block", n: 9 }, { t: "draw", n: 1 }]),
  card("c_panic", "Паника", "attack", 0, "any", "rare", "enemy", "Нанесите 8 урона. Сожгите.", "Нанесите 12 урона. Сожгите.", [dmg(8), { t: "exhaust" }], [dmg(12), { t: "exhaust" }]),
  card("c_breath", "Глубокий вдох", "skill", 1, "any", "uncommon", "none", "Восстановите 5 здоровья. Получите 5 блока.", "Восстановите 8 здоровья. Получите 7 блока.", [{ t: "heal", n: 5 }, { t: "block", n: 5 }], [{ t: "heal", n: 8 }, { t: "block", n: 7 }]),
  card("c_precise", "Точный удар", "attack", 1, "any", "common", "enemy", "Нанесите 9 урона.", "Нанесите 12 урона.", [dmg(9)], [dmg(12)]),

  card("x_doubt", "Сомнение", "curse", 0, "any", "common", "none", "Нельзя разыграть. Занимает место в руке.", "Нельзя разыграть. Занимает место в руке.", [], []),
];

function card(
  id: string,
  name: string,
  type: CardDef["type"],
  cost: number,
  classId: CardDef["classId"],
  rarity: Rarity,
  target: CardDef["target"],
  desc: string,
  upDesc: string,
  ops: CardDef["ops"],
  upOps: CardDef["ops"],
  upCost?: number,
): CardDef {
  return { id, name, type, cost, classId, rarity, target, desc, upDesc, ops, upOps, ...(upCost != null ? { upCost } : {}) };
}

CARDS.push(...HERO_CARDS, ...HERO2_CARDS);
export const CARD: Record<string, CardDef> = Object.fromEntries(CARDS.map((c) => [c.id, c]));

export const TYPE_LABEL: Record<CardDef["type"], string> = {
  attack: "Атака",
  skill: "Навык",
  power: "Способность",
  curse: "Проклятие",
};

export const RARITY_LABEL: Record<Rarity, string> = {
  basic: "Базовая",
  common: "Обычная",
  uncommon: "Необычная",
  rare: "Редкая",
};

export type ClassDef = {
  id: ClassId;
  name: string;
  title: string;
  blurb: string;
  hp: number;
  unlock: number;
  starter: string[];
};

const reps = (id: string, n: number) => Array.from({ length: n }, () => id);

export const CLASSES: ClassDef[] = [
  {
    id: "guard",
    name: "Страж",
    title: "Араш",
    blurb: "Щит и клык. Держит удар и возвращает его.",
    hp: 78,
    unlock: 0,
    starter: [...reps("g_strike", 4), ...reps("g_defend", 4), "g_bash", "g_oath"],
  },
  {
    id: "blade",
    name: "Клинок",
    title: "Рея",
    blurb: "Серия ударов. Мало брони, много крови.",
    hp: 66,
    unlock: 90,
    starter: [...reps("b_strike", 4), ...reps("b_defend", 4), "b_twin", "b_lunge"],
  },
  {
    id: "shadow",
    name: "Тень",
    title: "Нил",
    blurb: "Яд и дым. Враг умирает между ходами.",
    hp: 62,
    unlock: 160,
    starter: [...reps("s_strike", 4), ...reps("s_defend", 4), "s_dagger", "s_smoke"],
  },
  {
    id: "mage",
    name: "Чародей",
    title: "Соль",
    blurb: "Искры, руны и лишняя энергия.",
    hp: 60,
    unlock: 240,
    starter: [...reps("m_spark", 4), ...reps("m_ward", 4), "m_orb", "m_channel"],
  },
];

CLASSES.push(...HERO_CLASSES, ...HERO2_CLASSES);
export const CLASS: Record<ClassId, ClassDef> = Object.fromEntries(CLASSES.map((c) => [c.id, c])) as Record<ClassId, ClassDef>;

export const RANK_COST = {
  vit: [45, 80, 120],
  purse: [40, 70, 100],
  temper: [65, 110],
  edge: [140],
} as const;

export const RANK_BLURB = {
  vit: "+8 к максимуму здоровья за ранг",
  purse: "+18 стартового золота похода за ранг",
  temper: "+5 блока в начале каждого боя за ранг",
  edge: "На первом ходу боя берёте на 1 карту больше",
} as const;

export const MASTERY_COST: Record<Rarity, number> = {
  basic: 36,
  common: 58,
  uncommon: 84,
  rare: 130,
};

export type RelicDef = { id: string; name: string; desc: string; price: number };
export const RELICS: RelicDef[] = [
  { id: "moss", name: "Моховое сердце", desc: "После победы в бою восстановите 4 здоровья.", price: 160 },
  { id: "fang", name: "Зазубренный клык", desc: "В начале боя получите 1 силу.", price: 175 },
  { id: "seal", name: "Каменная печатка", desc: "В начале боя получите 6 блока.", price: 150 },
  { id: "pouch", name: "Мешок контрабандиста", desc: "В награде за бой на 1 карту больше.", price: 155 },
  { id: "tooth", name: "Золотой зуб", desc: "+10 золота за каждый выигранный бой.", price: 165 },
  { id: "gland", name: "Ядовитая железа", desc: "В начале боя отравите случайного врага на 3.", price: 170 },
  { id: "chalice", name: "Чаша странника", desc: "Зелье жизни лечит на 10 больше.", price: 140 },
  { id: "spike", name: "Обсидиановый шип", desc: "Каждый навык наносит 3 урона случайному врагу.", price: 168 },
  { id: "ring", name: "Кольцо первого такта", desc: "На первом ходу +1 энергия.", price: 185 },
  { id: "diary", name: "Потрёпанный дневник", desc: "На первом ходу возьмите на 1 карту больше.", price: 150 },
  { id: "pact", name: "Кровяной пакт", desc: "В каждом бою +1 сила. При получении −8 максимума здоровья.", price: 120 },
  { id: "pilgrim", name: "Щит пилигрима", desc: "При получении +10 к максимуму здоровья.", price: 145 },
  { id: "horn", name: "Рог берсерка", desc: "В начале боя получите 1 силу.", price: 165 },
  { id: "boot", name: "Железный сапог", desc: "В начале боя получите 1 ловкость.", price: 150 },
  { id: "shard", name: "Зеркальный осколок", desc: "Враги начинают бой с 1 уязвимостью.", price: 170 },
  { id: "fangtooth", name: "Змеиный зуб", desc: "Враги начинают бой с 2 отравления.", price: 170 },
  { id: "bell", name: "Ржавый колокол", desc: "Враги начинают бой с 1 слабостью.", price: 160 },
  { id: "tinder", name: "Огниво", desc: "В начале боя нанесите 6 урона всем врагам.", price: 165 },
  { id: "bloodcup", name: "Кровавый кубок", desc: "После победы в бою восстановите 6 здоровья.", price: 160 },
  { id: "pendulum", name: "Янтарный маятник", desc: "В конце хода получите 3 блока за каждую неиспользованную энергию.", price: 175 },
  { id: "moon", name: "Лунный камень", desc: "Каждый ход берите на 1 карту больше.", price: 195 },
  { id: "heartd", name: "Сердце дракона", desc: "При получении +14 к максимуму здоровья.", price: 150 },
  { id: "coin", name: "Счастливая монета", desc: "При получении +40 золота.", price: 120 },
  { id: "compass", name: "Серебряный компас", desc: "+8 золота за каждый выигранный бой.", price: 155 },
  { id: "emberheart", name: "Уголь феникса", desc: "После боя, если здоровья не больше половины, восстановите 8.", price: 160 },
  { id: "pelt", name: "Шкура вожака", desc: "В начале каждого хода получайте 3 блока.", price: 175 },
];
export const RELIC: Record<string, RelicDef> = Object.fromEntries([...RELICS, ...TROPHIES].map((r) => [r.id, r]));

export type PotionDef = {
  id: string;
  name: string;
  desc: string;
  combatOnly: boolean;
  needsTarget: boolean;
};
export const POTIONS: PotionDef[] = [
  { id: "dexp", name: "Зелье ловкости", desc: "+2 ловкости до конца боя.", combatOnly: true, needsTarget: false },
  { id: "sage", name: "Зелье мудрости", desc: "Возьмите 3 карты.", combatOnly: true, needsTarget: false },
  { id: "fog", name: "Туманный флакон", desc: "Наложите 2 слабости и 2 уязвимости всем врагам.", combatOnly: true, needsTarget: false },
  { id: "ice", name: "Ледяная склянка", desc: "8 урона всем врагам и 1 слабость всем.", combatOnly: true, needsTarget: false },
  { id: "acid", name: "Склянка кислоты", desc: "Наложите 9 отравления выбранному врагу.", combatOnly: true, needsTarget: true },
  { id: "bolt", name: "Громовая склянка", desc: "Нанесите 18 урона выбранному врагу.", combatOnly: true, needsTarget: true },
  { id: "tonic", name: "Тоник бодрости", desc: "Восстановите 12 здоровья. В бою ещё 8 блока.", combatOnly: false, needsTarget: false },
  { id: "cleanse", name: "Зелье очищения", desc: "Снимите слабость, уязвимость и яд с себя, получите 6 блока.", combatOnly: true, needsTarget: false },
  { id: "luck", name: "Зелье удачи", desc: "Получите 30 золота.", combatOnly: false, needsTarget: false },
  { id: "coal", name: "Угольное зелье", desc: "+3 силы, но вы теряете 6 здоровья.", combatOnly: true, needsTarget: false },
  { id: "heal", name: "Зелье жизни", desc: "Восстановите 22 здоровья.", combatOnly: false, needsTarget: false },
  { id: "rage", name: "Зелье ярости", desc: "+2 силы до конца боя.", combatOnly: true, needsTarget: false },
  { id: "stone", name: "Зелье камня", desc: "Получите 14 блока.", combatOnly: true, needsTarget: false },
  { id: "fire", name: "Огненное зелье", desc: "Нанесите 12 урона всем врагам.", combatOnly: true, needsTarget: false },
  { id: "venom", name: "Флакон яда", desc: "Наложите 6 отравления.", combatOnly: true, needsTarget: true },
  { id: "spark", name: "Зелье искры", desc: "Получите 2 энергии.", combatOnly: true, needsTarget: false },
];
export const POTION: Record<string, PotionDef> = Object.fromEntries(POTIONS.map((p) => [p.id, p]));

export const ACTS = [
  { id: 1, name: "Заросшие руины", blurb: "Мох, клыки и тёплый туман между колонн." },
  { id: 2, name: "Затопленные катакомбы", blurb: "Чёрная вода и те, кого она не отпустила." },
  { id: 3, name: "Обсидиановая цитадель", blurb: "Стекло, пепел и корона, которая смотрит в ответ." },
  ...EXTRA_ACTS,
] as const;

const atk = (dmg: number, hits?: number): Intent => ({ k: "atk", dmg, ...(hits ? { hits } : {}) });

export const FOES: FoeDef[] = [
  { id: "wolf", name: "Моховой волк", hp: 34, pattern: [atk(9), atk(7), { k: "blk", n: 8 }, atk(11)] },
  { id: "vine", name: "Лианный ползун", hp: 30, pattern: [{ k: "atkdeb", dmg: 7, weak: 1 }, { k: "blk", n: 10 }, atk(10), { k: "deb", poison: 3 }] },
  { id: "beetle", name: "Каменный жук", hp: 42, pattern: [{ k: "blk", n: 12 }, atk(8), { k: "atkblk", dmg: 6, blk: 8 }, atk(13)] },
  { id: "wisp", name: "Светляк-страж", hp: 16, pattern: [atk(5), atk(6), { k: "buff", str: 1 }] },
  { id: "elite1", name: "Древний зверь", hp: 88, pattern: [atk(14), atk(8, 2), { k: "buff", str: 2, blk: 10 }, atk(18)] },
  { id: "boss1", name: "Клыкастый титан", hp: 158, pattern: [atk(11, 2), { k: "blk", n: 14 }, atk(18), { k: "deb", vuln: 2 }, atk(9, 2), { k: "buff", str: 2 }] },
  { id: "drown", name: "Утопленник", hp: 46, pattern: [atk(12), { k: "deb", weak: 2 }, atk(15), { k: "blk", n: 10 }] },
  { id: "slime", name: "Слизь склепа", hp: 52, pattern: [{ k: "atkdeb", dmg: 8, poison: 3 }, { k: "blk", n: 14 }, atk(11), { k: "deb", poison: 4 }, atk(14)] },
  { id: "archer", name: "Костяной лучник", hp: 40, pattern: [atk(14), atk(7, 2), { k: "deb", vuln: 2 }, atk(16)] },
  { id: "thrall", name: "Утонувший служка", hp: 26, pattern: [atk(8), { k: "deb", weak: 1 }, atk(10)] },
  { id: "elite2", name: "Капитан утопших", hp: 112, pattern: [atk(16), { k: "atkblk", dmg: 12, blk: 12 }, { k: "buff", str: 2 }, atk(10, 2), { k: "deb", weak: 2, vuln: 1 }] },
  { id: "boss2", name: "Левиафан склепа", hp: 204, pattern: [atk(16), { k: "blk", n: 20 }, { k: "atkdeb", dmg: 12, poison: 4 }, atk(9, 2), { k: "buff", str: 3 }, atk(22)] },
  { id: "ash", name: "Пепельный страж", hp: 58, pattern: [{ k: "atkblk", dmg: 12, blk: 10 }, atk(16), { k: "blk", n: 16 }, atk(18)] },
  { id: "imp", name: "Искровой бес", hp: 42, pattern: [atk(8, 2), { k: "deb", weak: 2 }, atk(18), atk(6, 3)] },
  { id: "golem", name: "Рунический голем", hp: 74, pattern: [{ k: "blk", n: 18 }, atk(20), { k: "buff", str: 2 }, atk(12, 2)] },
  { id: "elite3", name: "Палач цитадели", hp: 132, pattern: [atk(20), atk(11, 2), { k: "deb", vuln: 2 }, { k: "buff", str: 3 }, atk(24)] },
  { id: "boss3", name: "Корона Бездны", hp: 248, pattern: [atk(13, 2), { k: "blk", n: 18 }, { k: "deb", weak: 2, vuln: 1 }, atk(22), { k: "buff", str: 2, blk: 12 }, atk(11, 3)] },
  { id: "mimic", name: "Сундук с зубами", hp: 54, pattern: [atk(13), { k: "blk", n: 12 }, atk(8, 2), { k: "deb", weak: 1 }] },
];
FOES.push(...EXTRA_FOES, ...MORE_FOES, ...MORE2_FOES, ...ACT67_FOES);
export const FOE: Record<string, FoeDef> = Object.fromEntries(FOES.map((f) => [f.id, f]));

export const ENCOUNTERS: Encounter[] = [
  { id: "a1-wolf", name: "Моховой волк", tier: "normal", act: 1, foes: ["wolf"] },
  { id: "a1-vine", name: "Лианный ползун", tier: "normal", act: 1, foes: ["vine"] },
  { id: "a1-beetle", name: "Каменный жук", tier: "normal", act: 1, foes: ["beetle"] },
  { id: "a1-wisps", name: "Пара светляков", tier: "normal", act: 1, foes: ["wisp", "wisp"] },
  { id: "a1-pack", name: "Волк и ползун", tier: "normal", act: 1, foes: ["wolf", "vine"] },
  { id: "a1-elite", name: "Древний зверь", tier: "elite", act: 1, foes: ["elite1"] },
  { id: "a1-boss", name: "Клыкастый титан", tier: "boss", act: 1, foes: ["boss1"] },
  { id: "a2-drown", name: "Утопленник", tier: "normal", act: 2, foes: ["drown"] },
  { id: "a2-slime", name: "Слизь склепа", tier: "normal", act: 2, foes: ["slime"] },
  { id: "a2-archer", name: "Костяной лучник", tier: "normal", act: 2, foes: ["archer"] },
  { id: "a2-duo", name: "Служки прилива", tier: "normal", act: 2, foes: ["thrall", "thrall"] },
  { id: "a2-mix", name: "Лучник и слизь", tier: "normal", act: 2, foes: ["archer", "slime"] },
  { id: "a2-elite", name: "Капитан утопших", tier: "elite", act: 2, foes: ["elite2"] },
  { id: "a2-boss", name: "Левиафан склепа", tier: "boss", act: 2, foes: ["boss2"] },
  { id: "a3-ash", name: "Пепельный страж", tier: "normal", act: 3, foes: ["ash"] },
  { id: "a3-imp", name: "Искровой бес", tier: "normal", act: 3, foes: ["imp"] },
  { id: "a3-golem", name: "Рунический голем", tier: "normal", act: 3, foes: ["golem"] },
  { id: "a3-imps", name: "Два беса", tier: "normal", act: 3, foes: ["imp", "imp"] },
  { id: "a3-mix", name: "Страж и бес", tier: "normal", act: 3, foes: ["ash", "imp"] },
  { id: "a3-elite", name: "Палач цитадели", tier: "elite", act: 3, foes: ["elite3"] },
  { id: "a3-boss", name: "Корона Бездны", tier: "boss", act: 3, foes: ["boss3"] },
  { id: "mimic", name: "Сундук с зубами", tier: "mimic", act: 0, foes: ["mimic"] },
];
ENCOUNTERS.push(...EXTRA_ENCOUNTERS, ...MORE_ENCOUNTERS, ...MORE2_ENCOUNTERS, ...ACT67_ENCOUNTERS);
export const ENCOUNTER: Record<string, Encounter> = Object.fromEntries(ENCOUNTERS.map((e) => [e.id, e]));

export type EventDef = {
  id: string;
  title: string;
  text: string;
  choices: { label: string; detail: string }[];
};

export const EVENTS: EventDef[] = [
  {
    id: "altar",
    title: "Забытый алтарь",
    text: "Камень тёплый, будто под ним ещё бьётся сердце. Он просит крови — и обещает редкую карту.",
    choices: [
      { label: "Положить кровь", detail: "−8 здоровья. Редкая карта вашего класса в колоду." },
      { label: "Отойти", detail: "Ничего не меняется." },
    ],
  },
  {
    id: "chest",
    title: "Сундук с зубами",
    text: "Крышка дышит. Из щели торчит золото и что-то, похожее на клык.",
    choices: [
      { label: "Открыть силой", detail: "Бой с сундуком. Победа — случайный артефакт." },
      { label: "Заплатить 35", detail: "Тихо забрать артефакт, если хватает золота." },
      { label: "Пройти мимо", detail: "Ничего не меняется." },
    ],
  },
  {
    id: "wounded",
    title: "Раненый следопыт",
    text: "Человек у колонны держит пустой флакон и смотрит на ваш пояс.",
    choices: [
      { label: "Отдать зелье", detail: "Теряете одно зелье. +45 золота." },
      { label: "Ограбить", detail: "Необычная карта. −6 здоровья." },
      { label: "Кивнуть и уйти", detail: "Ничего не меняется." },
    ],
  },
  {
    id: "idol",
    title: "Треснувший идол",
    text: "Лицо идола сложено из чужих зубов. Оно ждёт, что вы дотронетесь.",
    choices: [
      { label: "Коснуться", detail: "Либо артефакт, либо −12 здоровья." },
      { label: "Разбить", detail: "+25 золота. Идол молчит навсегда." },
      { label: "Не трогать", detail: "Ничего не меняется." },
    ],
  },
  {
    id: "smith",
    title: "Бродячий кузнец",
    text: "Кузнец без имени греет клещи на холодном огне. «Одну вещь. Потом я уйду».",
    choices: [
      { label: "Улучшить карту", detail: "Одна карта в колоде становится сильнее." },
      { label: "Выбросить карту", detail: "Удалите карту, если в колоде больше пяти." },
      { label: "Отказаться", detail: "Ничего не меняется." },
    ],
  },
  {
    id: "spring",
    title: "Проклятый родник",
    text: "Вода светлая и неправильно тихая. На поверхности плавает чужое сомнение.",
    choices: [
      { label: "Испить до дна", detail: "Здоровье полное. В колоду попадает Сомнение." },
      { label: "Сделать глоток", detail: "Восстановите 12 здоровья." },
      { label: "Не пить", detail: "Ничего не меняется." },
    ],
  },
  {
    id: "wisps",
    title: "Стая светлячков",
    text: "Огоньки складываются в фигуру карты, потом в ладонь.",
    choices: [
      { label: "Поймать огонёк", detail: "Бесцветная карта в колоду." },
      { label: "Идти за светом", detail: "Восстановите 8 здоровья и получите 20 золота." },
      { label: "Потушить шаг", detail: "Ничего не меняется." },
    ],
  },
  {
    id: "mirror",
    title: "Зеркало руин",
    text: "В стекле ваша колода стоит в ряд, и одна карта моргает дважды.",
    choices: [
      { label: "Дублировать карту", detail: "Копия выбранной карты попадает в колоду." },
      { label: "Разбить стекло", detail: "+18 золота." },
      { label: "Отвернуться", detail: "Ничего не меняется." },
    ],
  },
  {
    id: "deserters",
    title: "Лагерь дезертиров",
    text: "Пустые миски, чужие карты и записка: «меняемся или берём сами».",
    choices: [
      { label: "Обменять карту", detail: "Отдайте карту — получите необычную своего класса." },
      { label: "Украсть припасы", detail: "+30 золота. В колоду попадает Сомнение." },
      { label: "Уйти тихо", detail: "Ничего не меняется." },
    ],
  },
];
export const EVENT: Record<string, EventDef> = Object.fromEntries(EVENTS.map((e) => [e.id, e]));

export const PRICE: Record<Rarity, number> = {
  basic: 40,
  common: 50,
  uncommon: 74,
  rare: 118,
};
